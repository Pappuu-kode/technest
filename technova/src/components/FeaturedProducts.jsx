import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  ShoppingBag,
  User,
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headset,
} from 'lucide-react'
import './FeaturedProducts.css'

const PRODUCTS = [
  {
    id: 'controller',
    category: 'Controllers',
    name: 'Nova Elite Controller',
    rating: 4.5,
    price: 79.99,
    oldPrice: 94.99,
    badge: '-15%',
    image: '/products/controller.png',
  },
  {
    id: 'headset',
    category: 'Headsets',
    name: 'Nova Pro X1 Headset',
    rating: 4.8,
    price: 129.99,
    oldPrice: null,
    badge: 'BEST SELLER',
    image: '/products/headset.png',
  },
  {
    id: 'mouse',
    category: 'Mice',
    name: 'Nova Precision Mouse',
    rating: 4.3,
    price: 49.99,
    oldPrice: 54.99,
    badge: '-10%',
    image: '/products/mouse.png',
  },
  {
    id: 'headset2',
    category: 'Headsets',
    name: 'Pulse Air Lite',
    rating: 4.6,
    price: 89.99,
    oldPrice: 109.99,
    badge: '-18%',
    image: '/products/headset.png',
  },
  {
    id: 'controller2',
    category: 'Controllers',
    name: 'Strike Pad Mini',
    rating: 4.4,
    price: 59.99,
    oldPrice: null,
    badge: 'NEW',
    image: '/products/controller.png',
  },
  {
    id: 'mouse2',
    category: 'Mice',
    name: 'Strike GX Wireless',
    rating: 4.9,
    price: 69.99,
    oldPrice: 84.99,
    badge: '-17%',
    image: '/products/mouse.png',
  },
]

const TRUST = [
  { icon: ShieldCheck, title: '1 Year Warranty', sub: 'On all products' },
  { icon: Truck, title: 'Free Shipping', sub: 'For orders over $50' },
  { icon: RotateCcw, title: '30 Days Returns', sub: 'Hassle free returns' },
  { icon: Headset, title: '24/7 Support', sub: "We're here to help" },
]

const N = PRODUCTS.length
const mod = (i, n) => ((i % n) + n) % n

function Rating({ value }) {
  return (
    <div className="fp-rating" aria-label={`Rated ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.min(1, Math.max(0, value - i))
        return (
          <span key={i} className="fp-star-wrap">
            <Star size={16} className="fp-star" strokeWidth={1.5} />
            <span className="fp-star-fill" style={{ width: `${fill * 100}%` }}>
              <Star size={16} className="fp-star filled" strokeWidth={1.5} />
            </span>
          </span>
        )
      })}
      <span className="fp-rating-num">({value})</span>
    </div>
  )
}

function Card({ product, featured }) {
  return (
    <div className={`fp-card${featured ? ' featured' : ''}`}>
      <div className="fp-card-top">
        <span className={`fp-badge${product.badge === 'BEST SELLER' ? ' seller' : ''}`}>
          {product.badge}
        </span>
        <button className="fp-heart" aria-label="Add to wishlist">
          <Heart size={20} strokeWidth={1.8} />
        </button>
      </div>

      <div className="fp-card-img">
        {featured && <span className="fp-card-pedestal" aria-hidden="true" />}
        <img src={product.image} alt={product.name} draggable="false" />
      </div>

      <div className="fp-card-body">
        <span className="fp-category">{product.category}</span>
        <h3 className="fp-name">{product.name}</h3>
        <Rating value={product.rating} />
        <div className="fp-price">
          <span className="fp-price-now">${product.price}</span>
          {product.oldPrice && <span className="fp-price-old">${product.oldPrice}</span>}
        </div>
        <div className="fp-actions">
          <button className="fp-icon-btn" aria-label="Add to cart">
            <ShoppingCart size={19} strokeWidth={1.8} />
          </button>
          <button className="fp-icon-btn" aria-label="Seller profile">
            <User size={19} strokeWidth={1.8} />
          </button>
          <motion.button
            className="fp-buy"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
          >
            Buy Now
            <ShoppingBag size={17} strokeWidth={2.1} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}

const slideVariants = {
  enter: (dir) => ({ x: dir * 90, opacity: 0, scale: 0.94 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir * -90, opacity: 0, scale: 0.94 }),
}

export default function FeaturedProducts() {
  const [[index, dir], setIndex] = useState([0, 1]) // index = center card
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
    if (paused) return
    const id = setInterval(next, 5500)
    return () => clearInterval(id)
  }, [paused, next])

  // visible cards centred on `index`
  const half = Math.floor(perView / 2)
  const visible = Array.from({ length: perView }, (_, k) => {
    const offset = k - half
    return { product: PRODUCTS[mod(index + offset, N)], offset }
  })

  const dots = 3
  const activeDot = mod(index, dots)

  return (
    <section
      className="fp"
      id="products"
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
        <button className="fp-arrow fp-arrow-l" onClick={prev} aria-label="Previous products">
          <ChevronLeft size={22} />
        </button>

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
                <Card product={product} featured={offset === 0} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <button className="fp-arrow fp-arrow-r" onClick={next} aria-label="Next products">
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="fp-dots">
        {Array.from({ length: dots }, (_, i) => (
          <button
            key={i}
            className={`fp-dot${i === activeDot ? ' active' : ''}`}
            onClick={() => setIndex(([cur]) => [cur + (i - mod(cur, dots)), i > activeDot ? 1 : -1])}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="fp-trust">
        {TRUST.map((t) => (
          <div className="fp-trust-item" key={t.title}>
            <span className="fp-trust-icon">
              <t.icon size={22} strokeWidth={1.7} />
            </span>
            <div>
              <strong>{t.title}</strong>
              <span>{t.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
