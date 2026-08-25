import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/about', '/venues', '/celebrations', '/dining', '/gallery', '/contact'],
    },
    sitemap: 'https://paarv.in/sitemap.xml',
  }
}
