import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '会社概要 | 合同会社ピーチ',
  description: '合同会社ピーチの会社概要、代表挨拶、企業情報をご紹介します。',
}

export default function About() {
  return (
    <>
      {/* ページヘッダー */}
      <section className="bg-gradient-to-br from-peach-100 via-peach-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center">会社概要</h1>
        </div>
      </section>

      {/* 代表挨拶 */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">代表挨拶</h2>
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <p className="text-gray-700 leading-relaxed mb-6">
              この度は、合同会社ピーチのウェブサイトをご覧いただき、誠にありがとうございます。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              当社は、物販事業、オンラインサロン、MVNO事業という3つの柱を軸に、
              お客様の豊かな生活と事業の発展をサポートすることを使命としています。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              物販事業では、中古道具や金券類の買取・販売を通じて、
              価値ある商品を適正な価格でお客様にお届けしています。
              また、オンラインサロンでは、物販の副業に興味のある方々に実践的なノウハウを提供し、
              多くの方々の収入アップをサポートしています。
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              さらに、BUPPAN MOBILEでは、「仕入れの相棒」として、
              物販事業者様に最適化した格安SIMサービスを展開しています。
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              今後も、お客様のニーズに寄り添いながら、
              より良いサービスを提供できるよう、社員一同努力してまいります。
              何卒、よろしくお願い申し上げます。
            </p>
            <div className="text-right">
              <p className="text-gray-900 font-bold text-lg">合同会社ピーチ</p>
              <p className="text-gray-900 font-bold text-lg">代表社員 宮崎 忍</p>
            </div>
          </div>
        </div>
      </section>

      {/* 会社情報 */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">会社情報</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <tbody>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left w-1/3">会社名</th>
                  <td className="p-4">合同会社ピーチ</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">会社法人等番号</th>
                  <td className="p-4">0400-03-023000</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">所在地</th>
                  <td className="p-4">
                    〒290-0255<br />
                    千葉県市原市荻作530番地4
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">設立</th>
                  <td className="p-4">2023年7月19日（令和5年7月19日）</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">資本金</th>
                  <td className="p-4">50万円</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">代表社員</th>
                  <td className="p-4">宮崎 忍</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">公告方法</th>
                  <td className="p-4">官報に掲載してする</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left">メールアドレス</th>
                  <td className="p-4">peach.2023.7.19@gmail.com</td>
                </tr>
                <tr>
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">事業内容</th>
                  <td className="p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>中古道具・物品の買取販売</li>
                      <li>金券類の買取販売</li>
                      <li>ネット通販</li>
                      <li>不動産売買・賃貸・管理</li>
                      <li>物販副業サポート（オンラインサロン運営）</li>
                      <li>MVNO事業（BUPPAN MOBILE）</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 沿革 */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">沿革</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-32 flex-shrink-0">
                <span className="inline-block bg-peach-400 text-white px-4 py-2 rounded font-bold">
                  2023.07
                </span>
              </div>
              <div className="flex-1">
                <p className="text-gray-900 font-medium">合同会社ピーチ設立</p>
                <p className="text-gray-600 text-sm mt-1">
                  千葉県市原市にて物販事業を中心に事業を開始
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
