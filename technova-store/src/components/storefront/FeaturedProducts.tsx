'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  ShoppingBag,
  User,
} from 'lucide-react'
import StarRating from '@/components/ui/StarRating'
import { resolveIcon } from './icons'
import { formatPrice, type ProductCardData, type ProductFeature } from '@/lib/types'
import './FeaturedProducts.css'

const mod = (i: number, n: number) => ((i % n) + n) % n

function Card({
  product,
  featured,
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
}: {
  product: ProductCardData
  featured: boolean
  onAddToCart?: (id: string) => void
  onToggleWishlist?: (id: string) => void
  onBuyNow?: (id: string) => void
}) {
  const out = product.stockQuantity < 1
  return (
    <div className={`fp-card${featured ? ' featured' : ''}`}>
      <div className="fp-card-top">
        {product.badge ? (
          <span className={`fp-badge${product.badge === 'BEST SELLER' ? ' seller' : ''}`}>
            {product.badge}
          </span>
        ) : (
          <span />
        )}
        <button
          className="fp-heart"
          aria-label="Add to wishlist"
          onClick={() => onToggleWishlist?.(product.id)}
        >
          <Heart size={20} strokeWidth={1.8} />
        </button>
      </div>

      <Link href={`/products/${product.slug}`} className="fp-card-img">
        {featured && <span className="fp-card-pedestal" aria-hidden="true" />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.imageAlt} draggable="false" />
      </Link>

      <div className="fp-card-body">
        <span className="fp-category">{product.category}</span>
        <Link href={`/products/${product.slug}`}>
          <h3 className="fp-name">{product.name}</h3>
        </Link>
        <StarRating value={product.rating} />
        <div className="fp-price">
          <span className="fp-price-now">{formatPrice(product.price)}</span>
          {product.compareAtPrice != null && (
            <span className="fp-price-old">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
        <div className="fp-actions">
          <button
            className="fp-icon-btn"
            aria-label="Add to cart"
            onClick={() => onAddToCart?.(product.id)}
            disabled={out}
          >
            <ShoppingCart size={19} strokeWidth={1.8} />
          </button>
          <Link className="fp-icon-btn" aria-label="View product" href={`/products/${product.slug}`}>
            <User size={19} strokeWidth={1.8} />
          </Link>
          <motion.button
            className="fp-buy"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            onClick={() => onBuyNow?.(product.id)}
            disabled={out}
          >
            {out ? 'Out of Stock' : 'Buy Now'}
            {!out && <ShoppingBag size={17} strokeWidth={2.1} />}
          </motion.button>
        </div>
      </div>
    </div>
  )
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir * 90, opacity: 0, scale: 0.94 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir * -90, opacity: 0, scale: 0.94 }),
}

export default function FeaturedProducts({
  products,
  trust,
  onAddToCart,
  onToggleWishlist,
  onBuyNow,
}: {
  products: ProductCardData[]
  trust: ProductFeature[]
  onAddToCart?: (id: string) => void
  onToggleWishlist?: (id: string) => void
  onBuyNow?: (id: string) => void
}) {
  const N = products.length
  const [[index, dir], setIndex] = useState<[number, number]>([0, 1]) // index = center card
  const [perView, setPerView] = useState(3)

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setPerView(w < 720 ? 1 : w < 1080 ? 2 : 3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const next = useCallback(() => setIndex(([i]) => [i + 1, 1]), [])
  const prev = useCallback(() => setIndex(([i]) => [i - 1, -1]), [])

  // autoplay, paused on hover
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || N < 2) return
    const id = setInterval(next, 5500)
    return () => clearInterval(id)
  }, [paused, next, N])

  if (N === 0) return null

  // visible cards centred on `index`
  const shown = Math.min(perView, N)
  const half = Math.floor(shown / 2)
  const visible = Array.from({ length: shown }, (_, k) => {
    const offset = k - half
    return { product: products[mod(index + offset, N)], offset }
  })

  const dots = Math.min(3, N)
  const activeDot = mod(index, dots)

  return (
    <section
      className="fp"
      id="featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="fp-head">
        <span className="fp-pill">
          <span className="fp-pill-dot" />
          FEATURED PRODUCTS
        </span>
        <h2 className="fp-title">
          Top Sales <span className="fp-title-accent">of</span> the Week
        </h2>
        <p className="fp-sub">Premium gear. Top performance. Loved by gamers.</p>
      </div>

      <div className="fp-carousel">
        {N > shown && (
          <button className="fp-arrow fp-arrow-l" onClick={prev} aria-label="Previous products">
            <ChevronLeft size={22} />
          </button>
        )}

        <div className="fp-track">
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            {visible.map(({ product, offset }) => (
              <motion.div
                key={product.id}
                className="fp-slot"
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              >
                <Card
                  product={product}
                  featured={offset === 0}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  onBuyNow={onBuyNow}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {N > shown && (
          <button className="fp-arrow fp-arrow-r" onClick={next} aria-label="Next products">
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {N > shown && (
        <div className="fp-dots">
          {Array.from({ length: dots }, (_, i) => (
            <button
              key={i}
              className={`fp-dot${i === activeDot ? ' active' : ''}`}
              onClick={() =>
                setIndex(([cur]) => [cur + (i - mod(cur, dots)), i > activeDot ? 1 : -1])
              }
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}

      <div className="fp-trust">
        {trust.map((t) => {
          const Icon = resolveIcon(t.icon)
          return (
            <div className="fp-trust-item" key={t.title}>
              <span className="fp-trust-icon">
                <Icon size={22} strokeWidth={1.7} />
              </span>
              <div>
                <strong>{t.title}</strong>
                <span>{t.sub}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
