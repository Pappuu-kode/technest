'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, ShoppingCart, Menu } from 'lucide-react'
import './Navbar.css'

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Features', href: '/#features' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'About', href: '/#about' },
]

export default function Navbar({ cartCount = 0 }: { cartCount?: number }) {
  const pathname = usePathname()

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link className="nav-brand" href="/">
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
        </Link>

        <nav className="nav-links">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={
                (l.href === '/' && pathname === '/') ||
                (l.href !== '/' && !l.href.includes('#') && pathname.startsWith(l.href))
                  ? 'active'
                  : ''
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <button aria-label="Search">
            <Search size={19} strokeWidth={2} />
          </button>
          <Link href="/cart" aria-label="Cart" className="nav-cart">
            <ShoppingCart size={19} strokeWidth={2} />
            {cartCount > 0 && <span className="nav-cart-badge">{cartCount}</span>}
          </Link>
          <button aria-label="Menu" className="nav-menu">
            <Menu size={21} strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  )
}
