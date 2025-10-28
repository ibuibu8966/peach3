import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'お問い合わせ | 合同会社ピーチ',
  description: '合同会社ピーチへのお問い合わせはこちらから。サービスに関するご質問やご相談を承ります。',
}

export default function ContactPage() {
  return (
    <>
      {/* ページヘッダー */}
      <section className="bg-gradient-to-br from-peach-100 via-peach-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center">
            お問い合わせ
          </h1>
          <p className="text-center text-gray-700 mt-4">
            サービスに関するご質問やご相談は、下記フォームよりお気軽にお問い合わせください
          </p>
        </div>
      </section>

      {/* フォームセクション */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <ContactForm />
        </div>
      </section>

      {/* 会社情報 */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">会社情報</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-gray-900 mb-1">会社名</h3>
                <p className="text-gray-700">合同会社ピーチ</p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">所在地</h3>
                <p className="text-gray-700">
                  〒290-0255<br />
                  千葉県市原市荻作530番地4
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">メールアドレス</h3>
                <p className="text-gray-700">peach.2023.7.19@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
