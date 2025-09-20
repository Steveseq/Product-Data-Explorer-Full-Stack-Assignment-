'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { Navigation } from './types'
import { ChevronRight, BookOpen, RefreshCw } from 'lucide-react'
import { getNavigation, scrapeNavigation } from '@/lib/api'

const navigationFetcher = () => getNavigation().then(res => res.data)

export default function Home() {
  const { data: navigation, error, isLoading, mutate } = useSWR<Navigation[]>(
    '/api/navigation', 
    navigationFetcher,
    { revalidateOnFocus: false }
  )

  const handleScrapeNavigation = async () => {
    try {
      await scrapeNavigation()
      mutate()
    } catch (error) {
      console.error('Scraping failed:', error)
      alert('Scraping failed. Please check the console for details.')
    }
  }

  if (error) return <div className="text-center py-8">Failed to load navigation</div>
  
  return (
    <div className="py-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Explore Products</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse through our collection of books and discover your next favorite read.
        </p>
        
        {(!navigation || navigation.length === 0) && (
          <div className="mt-6">
            <button 
              onClick={handleScrapeNavigation}
              className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center mx-auto hover:bg-blue-700 transition-colors"
            >
              <RefreshCw size={16} className="mr-2" />
              Load Navigation Data
            </button>
            <p className="text-sm text-gray-500 mt-2">
              This will scrape data from World of Books
            </p>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {navigation?.map((item) => (
            <Link 
              key={item.id} 
              href={`/navigation/${item.slug}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <BookOpen className="text-blue-600 mr-3" size={24} />
                  <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-gray-600 mt-2">Browse categories</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}