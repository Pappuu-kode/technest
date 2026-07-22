import { useEffect, useRef, useState, useCallback } from 'react'
import {
  motion,
  AnimatePresence,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Star,
  Headphones,
  BatteryFull,
  Wifi,
  MicOff,
  Gamepad2,
  Zap,
  Radio,
  Grip,
  MousePointer2,
  Gauge,
  Feather,
  Lightbulb,
} from 'lucide-react'
import ParticleField from './ParticleField.jsx'
import './Hero.css'

const PRODUCTS = [
  {
    id: 'headset',
    name: 'Nova Pro X1',
    category: 'Wireless Gaming Headset',
    rating: 4.8,
    reviews: 2431,
    image: '/products/headset.png',
    imgScale: 1,
    features: [
      { icon: Headphones, title: '50mm Drivers', sub: 'Immersive Sound' },
      { icon: BatteryFull, title: '40H Battery', sub: 'Long Playtime' },
      { icon: Wifi, title: 'Low Latency', sub: '2.4GHz Wireless' },
      { icon: MicOff, title: 'Noise Cancelling', sub: 'Clear Comms' },
    ],
  },
  {
    id: 'controller',
    name: 'Pulse Ctrl V2',
    category: 'Pro Wireless Controller',
    rating: 4.7,
    reviews: 1876,
    image: '/products/controller.png',
    imgScale: 0.92,
    features: [
      { icon: Gamepad2, title: 'Hall Triggers', sub: 'Zero Drift' },
      { icon: Zap, title: '1ms Response', sub: 'Instant Input' },
      { icon: BatteryFull, title: '30H Battery', sub: 'Marathon Ready' },
      { icon: Radio, title: 'Tri-Mode', sub: 'BT · 2.4G · USB-C' },
    ],
  },
  {
    id: 'mouse',
    name: 'Strike GX Elite',
    category: 'Precision Gaming Mouse',
    rating: 4.9,
    reviews: 3102,
    image: '/products/mouse.png',
    imgScale: 0.8,
    features: [
      { icon: MousePointer2, title: '26K DPI', sub: 'Optical Sensor' },
      { icon: Feather, title: '58g Weight', sub: 'Ultra Light' },
      { icon: Gauge, title: '8K Polling', sub: 'Zero Lag' },
      { icon: Lightbulb, title: 'RGB Sync', sub: 'Chroma Ready' },
    ],
  },
]

const N = PRODUCTS.length
const STEP = (Math.PI * 2) / N // 120° per slot
const AUTOPLAY_MS = 5000

/** wrap any integer into [0, N) */
const mod = (i, n) => ((i % n) + n) % n

/**
 * One product travelling the orbit. Its angle is derived from the shared
 * spring `rotation`; sin/cos periodicity means the outgoing product keeps
 * travelling around the BACK of the ellipse to reach the far side — a true
 * 3D-carousel path with no wrap jump ever.
 */
function OrbitItem({ product, index, rotation, radiusX, radiusY, onClickSide, frontIndex }) {
  const angle = useTransform(rotation, (r) => index * STEP - r * STEP)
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

  const isFront = frontIndex === index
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
      <img
        src={product.image}
        alt={product.name}
        className="orbit-img"
        style={{ transform: `scale(${product.imgScale})` }}
        draggable="false"
      />
    </motion.div>
  )
}

export default function Hero() {
  // ever-increasing slot index — the spring that drives the whole orbit
  const [target, setTarget] = useState(0)
  const rotation = useSpring(0, { stiffness: 42, damping: 15, mass: 1.1 })
  useEffect(() => {
    rotation.set(target)
  }, [target, rotation])

  const frontIndex = mod(Math.round(target), N)
  const product = PRODUCTS[frontIndex]

  const next = useCallback(() => setTarget((t) => t + 1), [])
  const prev = useCallback(() => setTarget((t) => t - 1), [])

  // jump the shortest way to a clicked side product
  const goTo = useCallback(
    (index) =>
      setTarget((t) => {
        const diff = mod(index - Math.round(t), N)
        return t + (diff === 2 ? -1 : diff)
      }),
    [],
  )

  // ---- autoplay, paused on hover ----
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const id = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, next])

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
          {PRODUCTS.map((p, i) => (
            <OrbitItem
              key={p.id}
              product={p}
              index={i}
              rotation={rotation}
              radiusX={radiusX}
              radiusY={26}
              frontIndex={frontIndex}
              onClickSide={goTo}
            />
          ))}
        </div>

        {/* nav arrows */}
        <button className="hero-arrow hero-arrow-l" onClick={prev} aria-label="Previous product">
          <ChevronLeft size={22} />
        </button>
        <button className="hero-arrow hero-arrow-r" onClick={next} aria-label="Next product">
          <ChevronRight size={22} />
        </button>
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
            <p className="hero-category">{product.category}</p>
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
                ({product.rating}) · {product.reviews.toLocaleString()} reviews
              </span>
            </div>
            <motion.button
              className="hero-buy"
              whileHover={{ scale: 1.045 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            >
              Buy Now
              <ShoppingBag size={19} strokeWidth={2.2} />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* feature strip */}
      <div className="hero-features">
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            className="hero-features-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {product.features.map((f) => (
              <div className="hero-feature" key={f.title}>
                <span className="hero-feature-icon">
                  <f.icon size={19} strokeWidth={1.8} />
                </span>
                <div>
                  <strong>{f.title}</strong>
                  <span>{f.sub}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
