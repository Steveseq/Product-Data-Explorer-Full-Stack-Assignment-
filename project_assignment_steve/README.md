# Product Data Explorer - Netlify Edition

A full-stack product exploration platform that lets users navigate from high-level headings to categories to products, powered by Netlify Functions.

## Features

- Browse navigation categories
- View products by category
- Responsive design
- Mock data scraping (for Netlify compatibility)

## Deployment

1. Fork or download this repository
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `out`
5. Deploy!

## Local Development

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Test Netlify functions locally: `npm run netlify:dev`

## Note on Scraping

This Netlify-compatible version uses mock data instead of actual web scraping to avoid timeout issues on Netlify's free tier. For a production implementation with real scraping, consider using a dedicated backend service.