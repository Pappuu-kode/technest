'use client'

import toast from 'react-hot-toast'
import Navbar from '@/components/storefront/Navbar'
import Hero from '@/components/storefront/Hero'
import FeaturedProducts from '@/components/storefront/FeaturedProducts'
import type { HeroProductData, ProductCardData, ProductFeature } from '@/lib/types'

/**
 * Client shell for the home page. Receives server-fetched data and wires
 * interaction handlers (cart/wishlist/buy-now arrive in later phases).
 */
export default function HomeView({
  heroProducts,
  featuredProducts,
  trust,
  cartCount,
}: {
  heroProducts: HeroProductData[]
  featuredProducts: ProductCardData[]
  trust: ProductFeature[]
  cartCount: number
}) {
  // Placeholder handlers — replaced by real server actions in Phase 5.
  const notYet = () => toast('Coming soon — cart lands in a later phase')

  return (
    <>
      <Navbar cartCount={cartCount} />
      <Hero products={heroProducts} onBuyNow={notYet} />
      <FeaturedProducts
        products={featuredProducts}
        trust={trust}
        onAddToCart={notYet}
        onToggleWishlist={notYet}
        onBuyNow={notYet}
      />
    </>
  )
}
