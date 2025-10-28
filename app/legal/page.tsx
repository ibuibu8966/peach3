import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '特定商取引法に基づく表記 | 合同会社ピーチ',
  description: '合同会社ピーチの特定商取引法に基づく表記です。',
}

export default function LegalPage() {
  return (
    <>
      {/* ページヘッダー */}
      <section className="bg-gradient-to-br from-peach-100 via-peach-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center">
            特定商取引法に基づく表記
          </h1>
        </div>
      </section>

      {/* コンテンツ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <table className="w-full">
              <tbody>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top w-1/3">
                    事業者名
                  </th>
                  <td className="p-4">合同会社ピーチ</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    会社法人等番号
                  </th>
                  <td className="p-4">0400-03-023000</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    代表者
                  </th>
                  <td className="p-4">代表社員 宮崎 忍</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    所在地
                  </th>
                  <td className="p-4">
                    〒290-0255<br />
                    千葉県市原市荻作530番地4
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    電話番号
                  </th>
                  <td className="p-4">お問い合わせフォームよりご連絡ください</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    メールアドレス
                  </th>
                  <td className="p-4">peach.2023.7.19@gmail.com</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    運営統括責任者
                  </th>
                  <td className="p-4">宮崎 忍</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    事業内容
                  </th>
                  <td className="p-4">
                    <ul className="list-disc list-inside space-y-1">
                      <li>中古道具・物品の買取販売</li>
                      <li>金券類の買取販売</li>
                      <li>ネット通販</li>
                      <li>不動産売買・賃貸・管理</li>
                      <li>オンラインサロン運営</li>
                      <li>MVNO事業（BUPPAN MOBILE）</li>
                    </ul>
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    販売価格
                  </th>
                  <td className="p-4">
                    各サービス・商品ページに記載<br />
                    ※価格はすべて税込表示です
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    商品代金以外の必要料金
                  </th>
                  <td className="p-4">
                    送料、振込手数料等が別途必要となる場合があります。<br />
                    詳細は各サービス・商品ページに記載しています。
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    支払方法
                  </th>
                  <td className="p-4">
                    銀行振込、クレジットカード、その他当社指定の方法<br />
                    ※サービスにより異なります
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    支払時期
                  </th>
                  <td className="p-4">各サービス・商品ごとに定める時期</td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    商品の引渡時期
                  </th>
                  <td className="p-4">
                    各サービス・商品ページに記載<br />
                    ※ご注文後、原則として7営業日以内に発送いたします
                  </td>
                </tr>
                <tr className="border-b">
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    返品・交換について
                  </th>
                  <td className="p-4">
                    <p className="mb-2">
                      <strong>【不良品の場合】</strong><br />
                      商品到着後7日以内にご連絡ください。
                      当社負担にて交換または返金対応いたします。
                    </p>
                    <p>
                      <strong>【お客様都合による返品】</strong><br />
                      原則として、お客様都合による返品・交換はお受けできません。<br />
                      ただし、未開封・未使用の商品に限り、商品到着後7日以内にご連絡いただいた場合は
                      返品を承ります（返送料はお客様負担）。
                    </p>
                  </td>
                </tr>
                <tr>
                  <th className="bg-peach-50 text-gray-900 font-bold p-4 text-left align-top">
                    その他
                  </th>
                  <td className="p-4">
                    特別な販売条件や注意事項がある場合は、各サービス・商品ページに記載しています。
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-12 bg-peach-50 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">お問い合わせ</h2>
            <p className="text-gray-700 mb-4">
              商品やサービスに関するご質問、ご不明な点がございましたら、
              お気軽にお問い合わせください。
            </p>
            <p className="text-gray-700">
              メールアドレス: peach.2023.7.19@gmail.com<br />
              または、<a href="/contact" className="text-peach-400 hover:text-peach-500 underline">お問い合わせフォーム</a>よりご連絡ください。
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
