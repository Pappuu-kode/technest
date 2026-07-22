import HomeView from './HomeView'
import { getHeroProducts, getFeaturedProducts, TRUST } from '@/lib/data'

export default async function HomePage() {
  const [heroProducts, featuredProducts] = await Promise.all([
    getHeroProducts(),
    getFeaturedProducts(),
  ])

  return (
    <HomeView
      heroProducts={heroProducts}
      featuredProducts={featuredProducts}
      trust={TRUST}
      cartCount={0}
    />
  )
}
