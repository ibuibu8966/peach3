import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <>
      {/* ヒーローセクション */}
      <section className="relative py-24 md:py-40 min-h-[700px] flex items-center">
        <Image
          src="/images/hero.jpg"
          alt="合同会社ピーチ"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-luxury drop-shadow-2xl">
              新しい価値を、<br className="md:hidden" />あなたに
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl text-white/95 mb-12 drop-shadow-lg leading-relaxed tracking-wide">
              合同会社ピーチは、物販事業・オンラインサロン・MVNOサービスを通じて、
              <br className="hidden md:block" />
              皆様の豊かな生活をサポートします。
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/services"
                className="inline-block bg-gradient-to-r from-gold-500 to-gold-600 text-white px-10 py-4 rounded-full font-medium hover:from-gold-600 hover:to-gold-700 transition-all duration-300 shadow-2xl hover:shadow-gold-500/50 tracking-wide"
              >
                事業内容を見る
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-white/10 backdrop-blur-sm text-white border-2 border-white/50 px-10 py-4 rounded-full font-medium hover:bg-white/20 hover:border-white transition-all duration-300 shadow-2xl tracking-wide"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* サービス紹介 */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-luxury">
              事業内容
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* 物販事業 */}
            <div className="relative rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group h-[400px]">
              <Image
                src="/images/buppan.jpg"
                alt="物販事業"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-4">物販事業</h3>
                <p className="mb-6 text-white/90">
                  中古道具や金券類の買取・販売を通じて、お客様に価値ある商品を提供します。買取から仕入れ、販売まで一貫したサービスを展開しています。
                </p>
                <Link
                  href="/services#buppan"
                  className="text-gold-300 font-medium hover:text-gold-200 transition-colors inline-flex items-center gap-2"
                >
                  詳しく見る <span className="text-xl">→</span>
                </Link>
              </div>
            </div>

            {/* オンラインサロン */}
            <div className="relative rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group h-[400px]">
              <Image
                src="/images/salon.jpg"
                alt="オンラインサロン"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-4">オンラインサロン</h3>
                <p className="mb-6 text-white/90">
                  物販の副業をサポートするオンラインサロンを運営。初心者から経験者まで、幅広い層の方々に実践的なノウハウを提供しています。
                </p>
                <Link
                  href="/services#salon"
                  className="text-gold-300 font-medium hover:text-gold-200 transition-colors inline-flex items-center gap-2"
                >
                  詳しく見る <span className="text-xl">→</span>
                </Link>
              </div>
            </div>

            {/* MVNO */}
            <div className="relative rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group h-[400px]">
              <Image
                src="/images/mvno.jpg"
                alt="BUPPAN MOBILE"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-2xl font-bold mb-4">BUPPAN MOBILE</h3>
                <p className="mb-6 text-white/90">
                  「仕入れの相棒」をコンセプトに、音声通話込みで使う分だけに最適化した格安SIMサービスを提供しています。
                </p>
                <Link
                  href="/services#mvno"
                  className="text-gold-300 font-medium hover:text-gold-200 transition-colors inline-flex items-center gap-2"
                >
                  詳しく見る <span className="text-xl">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* お知らせ */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-luxury">お知らせ</h2>
              <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-transparent mt-4"></div>
            </div>
            <Link
              href="/news"
              className="text-gold-600 font-medium hover:text-gold-700 transition-colors inline-flex items-center gap-2"
            >
              すべて見る <span className="text-xl">→</span>
            </Link>
          </div>
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-gray-50 to-white border-l-4 border-gold-500 rounded-lg shadow-md p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="text-sm text-gray-600 font-medium">2023.07.19</span>
                <span className="inline-block bg-gradient-to-r from-gold-100 to-gold-50 text-gold-800 text-xs px-4 py-2 rounded-full font-medium">
                  お知らせ
                </span>
                <Link
                  href="/news/1"
                  className="text-gray-900 hover:text-gold-600 transition-colors font-medium text-lg"
                >
                  合同会社ピーチを設立しました
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-900/20 to-transparent"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-luxury">
            お気軽にお問い合わせください
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mb-8"></div>
          <p className="text-xl mb-12 text-white/90 max-w-2xl mx-auto leading-relaxed">
            サービスに関するご質問やご相談は、お問い合わせフォームからご連絡ください。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-gold-500 to-gold-600 text-white px-12 py-4 rounded-full font-medium hover:from-gold-600 hover:to-gold-700 transition-all duration-300 shadow-2xl hover:shadow-gold-500/50 tracking-wide"
          >
            お問い合わせフォームへ
          </Link>
        </div>
      </section>
    </>
  )
}
