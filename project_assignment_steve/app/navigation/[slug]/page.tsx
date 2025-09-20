'use client'

import useSWR from 'swr'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Category } from '@/app/types'
import { ChevronRight, BookOpen, ArrowLeft } from 'lucide-react'
import { getCategories } from '@/lib/api'

export default function NavigationPage() {
  const params = useParams()
  const slug = params.slug as string
  
  const { data: categories, error, isLoading } = useSWR<Category[]>(
    `/api/categories?navigation=${slug}`, 
    () => getCategories(slug).then(res => res.data),
    { revalidateOnFocus: false }
  )

  if (error) return <div className="text-center py-8">Failed to load categories</div>
  
  return (
    <div className="py-8">
      <Link href="/" className="inline-flex items-center text-blue-600 mb-6">
        <ArrowLeft size={16} className="mr-2" />
        Back to Home
      </Link>
      
      <h2 className="text-3xl font-bold text-gray-800 mb-8 capitalize">{slug.replace('-', ' ')} Categories</h2>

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
          {categories?.map((category) => (
            <Link 
              key={category.id} 
              href={`/categories/${category.slug}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <BookOpen className="text-blue-600 mr-3" size={24} />
                  <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
              <p className="text-gray-600 mt-2">{category.productCount} products</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}