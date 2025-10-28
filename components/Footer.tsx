import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 会社情報 */}
          <div>
            <h3 className="text-peach-300 text-lg font-bold mb-4">合同会社ピーチ</h3>
            <p className="text-sm mb-2">〒290-0255</p>
            <p className="text-sm mb-2">千葉県市原市荻作530番地4</p>
            <p className="text-sm mb-2">TEL: お問い合わせフォームよりご連絡ください</p>
            <p className="text-sm">Email: peach.2023.7.19@gmail.com</p>
          </div>

          {/* リンク */}
          <div>
            <h3 className="text-peach-300 text-lg font-bold mb-4">リンク</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-peach-300 transition-colors">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-peach-300 transition-colors">
                  事業内容
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-peach-300 transition-colors">
                  お知らせ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-peach-300 transition-colors">
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </div>

          {/* 法的情報 */}
          <div>
            <h3 className="text-peach-300 text-lg font-bold mb-4">法的情報</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-peach-300 transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="/legal" className="hover:text-peach-300 transition-colors">
                  特定商取引法に基づく表記
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} 合同会社ピーチ All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
