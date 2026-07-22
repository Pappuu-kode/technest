'use client'

import { useEffect, useState, useCallback } from 'react'
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from 'framer-motion'
import { ChevronLeft, ChevronRight, ShoppingBag, Star } from 'lucide-react'
import ParticleField from './ParticleField'
import { resolveIcon } from './icons'
import { formatPrice, type HeroProductData } from '@/lib/types'
import './Hero.css'

const AUTOPLAY_MS = 5000

/** wrap any integer into [0, n) */
const mod = (i: number, n: number) => ((i % n) + n) % n

/**
 * One product travelling the orbit. Its angle is derived from the shared
 * spring `rotation`; sin/cos periodicity means the outgoing product keeps
 * travelling around the BACK of the ellipse to reach the far side — a true
 * 3D-carousel path with no wrap jump ever.
 */
function OrbitItem({
  product,
  index,
  count,
  rotation,
  radiusX,
  radiusY,
  onClickSide,
  isFront,
}: {
  product: HeroProductData
  index: number
  count: number
  rotation: MotionValue<number>
  radiusX: number
  radiusY: number
  onClickSide: (index: number) => void
  isFront: boolean
}) {
  const step = (Math.PI * 2) / count
  const angle = useTransform(rotation, (r) => index * step - r * step)
  const depth = useTransform(angle, (a) => Math.cos(a)) // 1 front · -1 back

  const x = useTransform(angle, (a) => Math.sin(a) * radiusX)
  const y = useTransform(depth, (d) => (1 - d) * -radiusY) // sides/back drift up slightly
  const scale = useTransform(depth, (d) => 0.4 + ((d + 1) / 2) * 0.6)
  const opacity = useTransform(depth, (d) => 0.3 + ((d + 1) / 2) * 0.7)
  const blurPx = useTransform(depth, (d) => ((1 - d) / 2) * 16)
  const filter = useMotionTemplate`blur(${blurPx}px)`
  const zIndex = useTransform(depth, (d) => Math.round(d * 10) + 10)

  // side bubble ring + product glow fade with depth
  const ringOpacity = useTransform(depth, (d) => Math.min(1, (1 - d) * 1.1))
  const glowOpacity = useTransform(depth, (d) => Math.max(0, (d - 0.55) / 0.45))

  return (
    <motion.div
      className="orbit-item"
      style={{ x, y, scale, opacity, filter, zIndex }}
      onClick={() => !isFront && onClickSide(index)}
      role={isFront ? undefined : 'button'}
      aria-label={isFront ? undefined : `Show ${product.name}`}
    >
      {/* faint circular bubble around side products */}
      <motion.span className="orbit-bubble" style={{ opacity: ringOpacity }} />
      {/* blue rim-light glow behind the featured product */}
      <motion.span className="orbit-glow" style={{ opacity: glowOpacity }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={product.imageAlt}
        className="orbit-img"
        draggable="false"
      />
    </motion.div>
  )
}

export default function Hero({
  products,
  onBuyNow,
}: {
  products: HeroProductData[]
  onBuyNow?: (productId: string) => void
}) {
  const count = products.length

  // ever-increasing slot index — the spring that drives the whole orbit
  const [target, setTarget] = useState(0)
  const rotation = useSpring(0, { stiffness: 42, damping: 15, mass: 1.1 })
  useEffect(() => {
    rotation.set(target)
  }, [target, rotation])

  const frontIndex = mod(Math.round(target), count)
  const product = products[frontIndex]

  const next = useCallback(() => setTarget((t) => t + 1), [])
  const prev = useCallback(() => setTarget((t) => t - 1), [])

  // jump the shortest way to a clicked side product
  const goTo = useCallback(
    (index: number) =>
      setTarget((t) => {
        const diff = mod(index - Math.round(t), count)
        return t + (diff > count / 2 ? diff - count : diff)
      }),
    [count],
  )

  // ---- autoplay, paused on hover ----
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || count < 2) return
    const id = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, next, count])

  // ---- responsive orbit radius ----
  const [radiusX, setRadiusX] = useState(480)
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setRadiusX(Math.min(w * 0.38, 520))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  if (count === 0) return null
  const stars = Math.round(product.rating)

  return (
    <section
      className="hero"
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ParticleField />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-stage">
        {/* big glowing ring behind the featured product */}
        <div className="hero-ring" aria-hidden="true">
          <span className="hero-ring-arc" />
          <span className="hero-ring-halo" />
        </div>
        <div className="hero-featured-pill">FEATURED</div>

        {/* orbiting products */}
        <div className="orbit">
          {products.map((p, i) => (
            <OrbitItem
              key={p.id}
              product={p}
              index={i}
              count={count}
              rotation={rotation}
              radiusX={radiusX}
              radiusY={26}
              isFront={frontIndex === i}
              onClickSide={goTo}
            />
          ))}
        </div>

        {/* nav arrows */}
        {count > 1 && (
          <>
            <button className="hero-arrow hero-arrow-l" onClick={prev} aria-label="Previous product">
              <ChevronLeft size={22} />
            </button>
            <button className="hero-arrow hero-arrow-r" onClick={next} aria-label="Next product">
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>

      {/* product info — crossfades in sync with the orbit */}
      <div className="hero-info">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="hero-info-inner"
          >
            <h1 className="hero-name">{product.name}</h1>
            <p className="hero-category">{product.shortDescription}</p>
            <div className="hero-rating" aria-label={`Rated ${product.rating} out of 5`}>
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={19}
                  className={i < stars ? 'star filled' : 'star'}
                  strokeWidth={1.5}
                />
              ))}
              <span className="hero-rating-num">
                ({product.rating.toFixed(1)}) · {product.reviewCount.toLocaleString()} reviews
              </span>
            </div>
            <div className="hero-price">
              <span className="hero-price-now">{formatPrice(product.price)}</span>
              {product.compareAtPrice != null && (
                <span className="hero-price-old">{formatPrice(product.compareAtPrice)}</span>
              )}
            </div>
            <motion.button
              className="hero-buy"
              whileHover={{ scale: 1.045 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              onClick={() => onBuyNow?.(product.id)}
              disabled={product.stockQuantity < 1}
            >
              {product.stockQuantity < 1 ? 'Out of Stock' : 'Buy Now'}
              <ShoppingBag size={19} strokeWidth={2.2} />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* feature strip */}
      <div className="hero-features" id="features">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            className="hero-features-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {product.features.map((f) => {
              const Icon = resolveIcon(f.icon)
              return (
                <div className="hero-feature" key={f.title}>
                  <span className="hero-feature-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <strong>{f.title}</strong>
                    <span>{f.sub}</span>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
