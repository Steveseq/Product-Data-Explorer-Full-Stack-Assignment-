export interface Navigation {
  id: number
  title: string
  slug: string
  lastScrapedAt?: string
}

export interface Category {
  id: number
  navigationId: number
  parentId?: number
  title: string
  slug: string
  productCount: number
  lastScrapedAt?: string
  children?: Category[]
}

export interface Product {
  id: number
  sourceId: string
  title: string
  price: number
  currency: string
  imageUrl: string
  sourceUrl: string
  lastScrapedAt?: string
  categoryId: number
}

export interface ProductDetail {
  productId: number
  description: string
  specs: Record<string, string>
  ratingsAvg: number
  reviewsCount: number
  publisher?: string
  publicationDate?: string
  isbn?: string
  product: Product
  reviews: Review[]
}

export interface Review {
  id: number
  productId: number
  author: string
  rating: number
  text: string
  createdAt: string
}

export interface ScrapeJob {
  id: number
  targetUrl: string
  targetType: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  startedAt?: string
  finishedAt?: string
  errorLog?: string
}