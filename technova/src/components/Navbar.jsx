import { Search, ShoppingCart, Menu } from 'lucide-react'
import './Navbar.css'

const LINKS = ['Home', 'Products', 'Features', 'Reviews', 'About']

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="nav-brand" href="#home">
          <span className="nav-logo">
            <svg viewBox="0 0 40 40" fill="none">
              <path
                d="M20 3 34 10v12c0 8-6.5 13.2-14 15C12.5 35.2 6 30 6 22V10L20 3Z"
                stroke="url(#lg)"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M14 16.5 20 13l6 3.5v7L20 27l-6-3.5v-7Z"
                stroke="url(#lg)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <defs>
                <linearGradient id="lg" x1="6" y1="3" x2="34" y2="37">
                  <stop stopColor="#4da3ff" />
                  <stop offset="1" stopColor="#1f5fd0" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          TECHNOVA
        </a>

        <nav className="nav-links">
          {LINKS.map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`} className={i === 0 ? 'active' : ''}>
              {l}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button aria-label="Search">
            <Search size={19} strokeWidth={2} />
          </button>
          <button aria-label="Cart" className="nav-cart">
            <ShoppingCart size={19} strokeWidth={2} />
            <span className="nav-cart-badge">2</span>
          </button>
          <button aria-label="Menu" className="nav-menu">
            <Menu size={21} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  )
}
