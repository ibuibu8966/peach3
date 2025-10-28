export interface NewsItem {
  id: string
  title: string
  date: string
  category: 'お知らせ' | 'プレスリリース' | 'サービス情報'
  content: string
  excerpt: string
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: '合同会社ピーチを設立しました',
    date: '2023-07-19',
    category: 'お知らせ',
    excerpt: '2023年7月19日、千葉県市原市に合同会社ピーチを設立いたしました。',
    content: `
2023年7月19日、千葉県市原市に合同会社ピーチを設立いたしました。

当社は、物販事業を中心に、オンラインサロンの運営、MVNO事業（BUPPAN MOBILE）を展開してまいります。

お客様に価値あるサービスを提供し、豊かな生活をサポートすることを使命として、社員一同努力してまいります。

今後とも、合同会社ピーチをよろしくお願い申し上げます。
    `
  }
]

export function getAllNews(): NewsItem[] {
  return newsData.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getNewsById(id: string): NewsItem | undefined {
  return newsData.find(item => item.id === id)
}

export function getRecentNews(limit: number = 5): NewsItem[] {
  return getAllNews().slice(0, limit)
}
