const fs = require('fs').promises
const path = require('path')

// Simple file-based storage for Netlify compatibility
const dataPath = path.join(process.cwd(), 'public', 'data.json')

async function readData() {
  try {
    const data = await fs.readFile(dataPath, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    // Return default structure if file doesn't exist
    return { navigation: [], categories: [], products: [] }
  }
}

async function writeData(data) {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2))
}

exports.handler = async (event, context) => {
  try {
    const data = await readData()
    
    if (event.httpMethod === 'GET') {
      return {
        statusCode: 200,
        body: JSON.stringify(data.navigation),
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