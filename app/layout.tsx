import type { Metadata } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
})

export const metadata: Metadata = {
  title: '合同会社ピーチ | 物販・オンラインサロン・MVNO',
  description: '合同会社ピーチは、物販事業、オンラインサロン、BUPPAN MOBILEを提供する総合サービス企業です。',
  keywords: ['合同会社ピーチ', '物販', 'オンラインサロン', 'MVNO', 'BUPPAN MOBILE', '格安SIM'],
  openGraph: {
    title: '合同会社ピーチ | 物販・オンラインサロン・MVNO',
    description: '合同会社ピーチは、物販事業、オンラインサロン、BUPPAN MOBILEを提供する総合サービス企業です。',
    type: 'website',
    locale: 'ja_JP',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <body className="font-sans bg-white text-gray-800">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
