const fs = require('fs').promises
const path = require('path')

const dataPath = path.join(process.cwd(), 'public', 'data.json')

async function readData() {
  try {
    const data = await fs.readFile(dataPath, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    return { navigation: [], categories: [], products: [] }
  }
}

exports.handler = async (event, context) => {
  try {
    const { navigation } = event.queryStringParameters
    const data = await readData()
    
    if (event.httpMethod === 'GET') {
      // For demo purposes, return mock categories based on navigation slug
      const mockCategories = {
        fiction: [
          { id: 1, navigationId: 1, title: "Science Fiction", slug: "science-fiction", productCount: 42 },
          { id: 2, navigationId: 1, title: "Mystery & Thriller", slug: "mystery-thriller", productCount: 35 },
          { id: 3, navigationId: 1, title: "Romance", slug: "romance", productCount: 28 }
        ],
        nonfiction: [
          { id: 4, navigationId: 2, title: "Biography", slug: "biography", productCount: 22 },
          { id: 5, navigationId: 2, title: "History", slug: "history", productCount: 19 },
          { id: 6, navigationId: 2, title: "Science", slug: "science", productCount: 31 }
        ],
        childrens: [
          { id: 7, navigationId: 3, title: "Picture Books", slug: "picture-books", productCount: 15 },
          { id: 8, navigationId: 3, title: "Chapter Books", slug: "chapter-books", productCount: 23 },
          { id: 9, navigationId: 3, title: "Young Adult", slug: "young-adult", productCount: 18 }
        ]
      }
      
      const categories = mockCategories[navigation] || []
      return {
        statusCode: 200,
        body: JSON.stringify(categories),
      }
    }
    
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    }
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    }
  }
}