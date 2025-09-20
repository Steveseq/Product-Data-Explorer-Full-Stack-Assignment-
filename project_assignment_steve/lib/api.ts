import axios from 'axios'

// Use relative path for Netlify Functions in production
const isBrowser = typeof window !== 'undefined'
const API_BASE = isBrowser ? '' : 'http://localhost:8888'

export const api = axios.create({
  baseURL: API_BASE,
})

// Navigation API
export const getNavigation = () => api.get('/api/navigation')
export const scrapeNavigation = () => api.post('/api/scrape', {
  url: 'https://www.worldofbooks.com/',
  type: 'navigation'
})

// Categories API
export const getCategories = (navigationSlug: string) => 
  api.get(`/api/categories?navigation=${navigationSlug}`)

// Products API
export const getProducts = (categorySlug: string, page = 1, limit = 20) =>
  api.get(`/api/products?category=${categorySlug}&page=${page}&limit=${limit}`)

export const getProduct = (productId: string) =>
  api.get(`/api/products/${productId}`)