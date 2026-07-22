// PHASE 1 TEMPORARY DATA SOURCE
// This module mimics the query layer that Phase 2 replaces with Prisma.
// The shapes returned here are exactly what the DB layer will return, so
// the page/components don't change when the real DB lands.

import {
  productBadge,
  type HeroProductData,
  type ProductCardData,
  type ProductFeature,
} from './types'

type RawProduct = Omit<ProductCardData, 'badge'> & {
  features: ProductFeature[]
}

const raw: RawProduct[] = [
  {
    id: 'p-headset',
    slug: 'nova-pro-x1',
    name: 'Nova Pro X1',
    shortDescription: 'Wireless Gaming Headset',
    category: 'Headsets',
    categorySlug: 'headsets',
    brand: 'TechNova',
    price: 12999,
    compareAtPrice: null,
    image: '/products/headset.png',
    imageAlt: 'Nova Pro X1 wireless gaming headset',
    rating: 4.8,
    reviewCount: 2431,
    stockQuantity: 42,
    isFeatured: true,
    isTopSale: true,
    isNewArrival: false,
    features: [
      { icon: 'headphones', title: '50mm Drivers', sub: 'Immersive Sound' },
      { icon: 'battery', title: '40H Battery', sub: 'Long Playtime' },
      { icon: 'wifi', title: 'Low Latency', sub: '2.4GHz Wireless' },
      { icon: 'mic-off', title: 'Noise Cancelling', sub: 'Clear Comms' },
    ],
  },
  {
    id: 'p-controller',
    slug: 'pulse-ctrl-v2',
    name: 'Pulse Ctrl V2',
    shortDescription: 'Pro Wireless Controller',
    category: 'Controllers',
    categorySlug: 'controllers',
    brand: 'TechNova',
    price: 7999,
    compareAtPrice: 9499,
    image: '/products/controller.png',
    imageAlt: 'Pulse Ctrl V2 pro wireless controller',
    rating: 4.7,
    reviewCount: 1876,
    stockQuantity: 18,
    isFeatured: true,
    isTopSale: true,
    isNewArrival: false,
    features: [
      { icon: 'gamepad', title: 'Hall Triggers', sub: 'Zero Drift' },
      { icon: 'zap', title: '1ms Response', sub: 'Instant Input' },
      { icon: 'battery', title: '30H Battery', sub: 'Marathon Ready' },
      { icon: 'radio', title: 'Tri-Mode', sub: 'BT · 2.4G · USB-C' },
    ],
  },
  {
    id: 'p-mouse',
    slug: 'strike-gx-elite',
    name: 'Strike GX Elite',
    shortDescription: 'Precision Gaming Mouse',
    category: 'Mice',
    categorySlug: 'mice',
    brand: 'TechNova',
    price: 4999,
    compareAtPrice: 5499,
    image: '/products/mouse.png',
    imageAlt: 'Strike GX Elite precision gaming mouse',
    rating: 4.9,
    reviewCount: 3102,
    stockQuantity: 65,
    isFeatured: true,
    isTopSale: true,
    isNewArrival: true,
    features: [
      { icon: 'mouse', title: '26K DPI', sub: 'Optical Sensor' },
      { icon: 'feather', title: '58g Weight', sub: 'Ultra Light' },
      { icon: 'gauge', title: '8K Polling', sub: 'Zero Lag' },
      { icon: 'lightbulb', title: 'RGB Sync', sub: 'Chroma Ready' },
    ],
  },
]

const withBadge = (p: RawProduct): ProductCardData & { features: ProductFeature[] } => ({
  ...p,
  badge: productBadge(p),
})

export async function getHeroProducts(): Promise<HeroProductData[]> {
  return raw.map(withBadge)
}

export async function getFeaturedProducts(): Promise<ProductCardData[]> {
  return raw.filter((p) => p.isFeatured).map(withBadge)
}

export const TRUST: ProductFeature[] = [
  { icon: 'shield', title: '1 Year Warranty', sub: 'On all products' },
  { icon: 'truck', title: 'Free Shipping', sub: 'For orders over ৳5,000' },
  { icon: 'returns', title: '30 Days Returns', sub: 'Hassle free returns' },
  { icon: 'support', title: '24/7 Support', sub: "We're here to help" },
]
