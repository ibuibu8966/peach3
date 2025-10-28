import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getNewsById, getAllNews } from '@/lib/news'

type Props = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const news = getNewsById(id)

  if (!news) {
    return {
      title: 'お知らせが見つかりません | 合同会社ピーチ',
    }
  }

  return {
    title: `${news.title} | お知らせ | 合同会社ピーチ`,
    description: news.excerpt,
  }
}

export async function generateStaticParams() {
  const allNews = getAllNews()
  return allNews.map((news) => ({
    id: news.id,
  }))
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params
  const news = getNewsById(id)

  if (!news) {
    notFound()
  }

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
      {/* パンくずリスト */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-peach-400 transition-colors">
                  ホーム
                </Link>
              </li>
              <li className="text-gray-400">/</li>
              <li>
                <Link href="/news" className="text-gray-600 hover:text-peach-400 transition-colors">
                  お知らせ
                </Link>
              </li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-900">{news.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* 記事本文 */}
      <article className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* 記事ヘッダー */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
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
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{news.title}</h1>
          </div>

          {/* 記事コンテンツ */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {news.content}
            </div>
          </div>

          {/* 一覧に戻る */}
          <div className="mt-12 text-center">
            <Link
              href="/news"
              className="inline-block bg-peach-400 text-white px-8 py-3 rounded-lg font-medium hover:bg-peach-500 transition-colors"
            >
              ← お知らせ一覧に戻る
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
