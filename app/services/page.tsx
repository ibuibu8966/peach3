import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '事業内容 | 合同会社ピーチ',
  description: '合同会社ピーチの事業内容をご紹介します。物販事業、オンラインサロン、BUPPAN MOBILEの3つのサービスを展開しています。',
}

export default function Services() {
  return (
    <>
      {/* ページヘッダー */}
      <section className="bg-gradient-to-br from-peach-100 via-peach-50 to-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center">事業内容</h1>
          <p className="text-center text-gray-700 mt-4 text-lg">
            合同会社ピーチの3つの事業をご紹介します
          </p>
        </div>
      </section>

      {/* 物販事業 */}
      <section id="buppan" className="py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-peach-400 text-6xl">🛒</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">物販事業</h2>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">買取・仕入れ・販売の一貫サービス</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                当社の物販事業は、中古道具や金券類の買取から仕入れ、販売までを一貫して行っています。
                お客様から大切な品物をお預かりし、適正な価格で査定・買取を行い、
                必要とされる方々へ適切な価格でお届けしています。
              </p>

              <h4 className="text-xl font-bold text-gray-900 mb-3 mt-8">取扱商品</h4>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>中古道具・物品（家具、家電、雑貨など）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>金券類（商品券、ギフトカードなど）</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>ネット通販対応（全国から買取・販売可能）</span>
                </li>
              </ul>

              <h4 className="text-xl font-bold text-gray-900 mb-3 mt-8">私たちの強み</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-peach-50 rounded-lg p-6">
                  <h5 className="font-bold text-gray-900 mb-2">適正価格</h5>
                  <p className="text-sm text-gray-700">市場価格を常に調査し、適正な価格での買取・販売を実現</p>
                </div>
                <div className="bg-peach-50 rounded-lg p-6">
                  <h5 className="font-bold text-gray-900 mb-2">迅速対応</h5>
                  <p className="text-sm text-gray-700">査定から入金まで、スピーディーな対応を心がけています</p>
                </div>
                <div className="bg-peach-50 rounded-lg p-6">
                  <h5 className="font-bold text-gray-900 mb-2">信頼性</h5>
                  <p className="text-sm text-gray-700">丁寧な対応と透明性のある取引で信頼を大切にしています</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* オンラインサロン */}
      <section id="salon" className="py-16 md:py-24 bg-gray-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-peach-400 text-6xl">👥</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">オンラインサロン</h2>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">物販の副業サポート</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                物販を副業として始めたい方、すでに取り組んでいる方を対象に、
                実践的なノウハウを提供するオンラインサロンを運営しています。
                初心者から経験者まで、それぞれのレベルに合わせたサポートを行っています。
              </p>

              <h4 className="text-xl font-bold text-gray-900 mb-3 mt-8">サロンの特徴</h4>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="border-l-4 border-peach-400 pl-4">
                  <h5 className="font-bold text-gray-900 mb-2">実践的なノウハウ</h5>
                  <p className="text-gray-700">現役物販事業者による実体験に基づいた具体的なノウハウを提供</p>
                </div>
                <div className="border-l-4 border-peach-400 pl-4">
                  <h5 className="font-bold text-gray-900 mb-2">継続的なサポート</h5>
                  <p className="text-gray-700">質問対応やアドバイスなど、継続的なサポート体制を完備</p>
                </div>
                <div className="border-l-4 border-peach-400 pl-4">
                  <h5 className="font-bold text-gray-900 mb-2">コミュニティ</h5>
                  <p className="text-gray-700">同じ目標を持つメンバー同士で情報交換や交流が可能</p>
                </div>
                <div className="border-l-4 border-peach-400 pl-4">
                  <h5 className="font-bold text-gray-900 mb-2">最新情報の提供</h5>
                  <p className="text-gray-700">市場動向や最新のトレンド情報を定期的に配信</p>
                </div>
              </div>

              <div className="bg-peach-50 rounded-lg p-6">
                <h5 className="font-bold text-gray-900 mb-2">こんな方におすすめ</h5>
                <ul className="space-y-2 text-gray-700">
                  <li>• 物販の副業を始めたいが、何から手をつければいいか分からない方</li>
                  <li>• すでに物販を始めているが、なかなか利益が出ない方</li>
                  <li>• より効率的な仕入れ・販売方法を学びたい方</li>
                  <li>• 同じ目標を持つ仲間と繋がりたい方</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MVNO - BUPPAN MOBILE */}
      <section id="mvno" className="py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="text-peach-400 text-6xl">📱</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">BUPPAN MOBILE</h2>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <div className="bg-gradient-to-r from-peach-400 to-peach-500 text-white rounded-lg p-6 mb-8">
                <p className="text-xl font-bold text-center">
                  仕入れの相棒。音声込みで使うぶんだけに最適化
                </p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">
                BUPPAN MOBILEは、物販事業者の方々のために最適化された格安SIMサービスです。
                仕入れ先への電話連絡や現場での通信など、物販業務に必要な機能を備えながら、
                コストを抑えた料金プランを提供しています。
              </p>

              <h4 className="text-xl font-bold text-gray-900 mb-4">料金プラン</h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="border-2 border-peach-200 rounded-lg p-6 hover:border-peach-400 transition-colors">
                  <h5 className="text-2xl font-bold text-peach-400 mb-2">1GB</h5>
                  <p className="text-3xl font-bold text-gray-900 mb-2">¥880<span className="text-lg text-gray-600">/月</span></p>
                  <p className="text-sm text-gray-600">基本プラン</p>
                </div>
                <div className="border-2 border-peach-400 rounded-lg p-6 bg-peach-50">
                  <div className="bg-peach-400 text-white text-xs px-2 py-1 rounded inline-block mb-2">人気</div>
                  <h5 className="text-2xl font-bold text-peach-400 mb-2">3GB</h5>
                  <p className="text-3xl font-bold text-gray-900 mb-2">¥1,380<span className="text-lg text-gray-600">/月</span></p>
                  <p className="text-sm text-gray-600">3日500MB速度制御</p>
                </div>
                <div className="border-2 border-peach-200 rounded-lg p-6 hover:border-peach-400 transition-colors">
                  <h5 className="text-2xl font-bold text-peach-400 mb-2">7.5GB</h5>
                  <p className="text-3xl font-bold text-gray-900 mb-2">¥2,080<span className="text-lg text-gray-600">/月</span></p>
                  <p className="text-sm text-gray-600">3日1GB速度制御</p>
                </div>
                <div className="border-2 border-peach-200 rounded-lg p-6 hover:border-peach-400 transition-colors">
                  <h5 className="text-2xl font-bold text-peach-400 mb-2">10GB</h5>
                  <p className="text-3xl font-bold text-gray-900 mb-2">¥2,680<span className="text-lg text-gray-600">/月</span></p>
                  <p className="text-sm text-gray-600">3日1.5GB速度制御</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <p className="text-sm text-gray-700 mb-2">全プラン共通</p>
                <p className="text-lg font-bold text-gray-900">音声通話 + SMS 込み</p>
              </div>

              <h4 className="text-xl font-bold text-gray-900 mb-4">追加オプション</h4>
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-700">データ追加 500MB</span>
                  <span className="font-bold text-gray-900">¥770</span>
                </div>
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-700">データ追加 1GB</span>
                  <span className="font-bold text-gray-900">¥1,320</span>
                </div>
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-700">定額通話 5分</span>
                  <span className="font-bold text-gray-900">¥660/月</span>
                </div>
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-700">定額通話 10分</span>
                  <span className="font-bold text-gray-900">¥880/月</span>
                </div>
                <div className="flex justify-between items-center border-b pb-3">
                  <span className="text-gray-700">完全かけ放題</span>
                  <span className="font-bold text-gray-900">¥2,200/月</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">従量通話</span>
                  <span className="font-bold text-gray-900">¥11/30秒</span>
                </div>
              </div>

              <h4 className="text-xl font-bold text-gray-900 mb-4">初回3ヶ月パック</h4>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-peach-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-2">50回線以上</p>
                  <p className="text-3xl font-bold text-peach-400">¥4,200<span className="text-lg text-gray-700">/回線</span></p>
                </div>
                <div className="bg-peach-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-2">50回線未満</p>
                  <p className="text-3xl font-bold text-peach-400">¥4,600<span className="text-lg text-gray-700">/回線</span></p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-8">※ SIM登録・配送・MNP転出が無料</p>

              <h4 className="text-xl font-bold text-gray-900 mb-4">ネットワーク仕様</h4>
              <ul className="space-y-2 text-gray-700 mb-8">
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>NTTドコモ網系MVNO</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>下り最大375Mbps</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>緊急通報対応</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-peach-400 mt-1">✓</span>
                  <span>テザリング可能</span>
                </li>
              </ul>

              <div className="text-center">
                <a
                  href="https://buppanmobile2.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-peach-400 text-white px-8 py-3 rounded-lg font-medium hover:bg-peach-500 transition-colors"
                >
                  BUPPAN MOBILE サイトへ →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-peach-400 to-peach-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            各サービスについてのお問い合わせ
          </h2>
          <p className="text-lg mb-8 opacity-90">
            サービスの詳細や料金について、お気軽にお問い合わせください。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-peach-400 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            お問い合わせフォームへ
          </Link>
        </div>
      </section>
    </>
  )
}
