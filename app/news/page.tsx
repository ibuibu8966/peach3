import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllNews } from '@/lib/news'

export const metadata: Metadata = {
  title: 'お知らせ | 合同会社ピーチ',
  description: '合同会社ピーチからのお知らせ、プレスリリース、サービス情報を掲載しています。',
}

export default function NewsPage() {
  const allNews = getAllNews()

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'お知らせ':
        return 'bg-peach-100 text-peach-700'
      case 'プレスリリース':
        return 'bg-blue-100 text-blue-700'
      case 'サービス情報':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <>
      {/* ページヘッダー */}
      <section className="bg-gradient-to-br from-peach-100 via-peach-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center">お知らせ</h1>
          <p className="text-center text-gray-700 mt-4">
            合同会社ピーチからの最新情報をお届けします
          </p>
        </div>
      </section>

      {/* お知らせ一覧 */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          {allNews.length === 0 ? (
            <div className="text-center text-gray-600 py-12">
              <p>現在、お知らせはありません。</p>
            </div>
          ) : (
            <div className="space-y-6">
              {allNews.map((news) => (
                <Link
                  key={news.id}
                  href={`/news/${news.id}`}
                  className="block bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-3">
                    <time className="text-sm text-gray-500">
                      {new Date(news.date).toLocaleDateString('ja-JP', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                      })}
                    </time>
                    <span
                      className={`inline-block text-xs px-3 py-1 rounded-full ${getCategoryColor(
                        news.category
                      )}`}
                    >
                      {news.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-peach-400 transition-colors">
                    {news.title}
                  </h2>
                  <p className="text-gray-700">{news.excerpt}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
