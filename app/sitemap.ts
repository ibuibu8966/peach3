import { MetadataRoute } from 'next'
import { getAllNews } from '@/lib/news'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://peach-company.com' // 本番環境のURLに変更してください

  // 静的ページ
  const staticPages = [
    '',
    '/about',
    '/services',
    '/news',
    '/contact',
    '/privacy',
    '/legal',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }))

  // お知らせページ
  const newsPages = getAllNews().map((news) => ({
    url: `${baseUrl}/news/${news.id}`,
    lastModified: new Date(news.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...newsPages]
}
