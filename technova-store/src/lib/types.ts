// View-model types shared by storefront components.
// These are plain serializable shapes passed from server components
// to client components (Prisma Decimal → number happens at the boundary).

export type ProductFeature = {
  icon: string; // lucide icon name key, resolved client-side
  title: string;
  sub: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  categorySlug: string;
  brand: string;
  price: number;
  compareAtPrice: number | null;
  image: string;
  imageAlt: string;
  rating: number;
  reviewCount: number;
  stockQuantity: number;
  isFeatured: boolean;
  isTopSale: boolean;
  isNewArrival: boolean;
  badge: string | null; // computed: "BEST SELLER" | "-15%" | "NEW" | null
};

export type HeroProductData = ProductCardData & {
  features: ProductFeature[];
};

export type CategoryData = {
  id: string;
  name: string;
  slug: string;
  productCount: number;
};

/** Compute the display badge for a product card. */
export function productBadge(p: {
  price: number;
  compareAtPrice: number | null;
  isFeatured: boolean;
  isNewArrival: boolean;
}): string | null {
  if (p.compareAtPrice && p.compareAtPrice > p.price) {
    const pct = Math.round((1 - p.price / p.compareAtPrice) * 100);
    return `-${pct}%`;
  }
  if (p.isFeatured) return "BEST SELLER";
  if (p.isNewArrival) return "NEW";
  return null;
}

export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-US", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}
