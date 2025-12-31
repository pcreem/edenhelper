import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home - Eden Foundation Interactive Map',
  description: 'Explore Eden Foundation\'s impact across Taiwan. Discover stories of hope and community transformation through our interactive map.',
}

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            為台灣帶來
            <span className="text-eden-green"> 希望與改變</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            探索伊甸基金會在台灣各地的服務足跡，透過互動地圖發現真實的故事，感受社區轉化的力量。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/stories"
              className="bg-eden-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
            >
              探索故事地圖
            </Link>
            <Link 
              href="/about"
              className="border-2 border-eden-green text-eden-green px-8 py-3 rounded-lg font-semibold hover:bg-eden-green hover:text-white transition-colors"
            >
              了解更多
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
          <div className="text-3xl font-bold text-eden-green mb-2">22</div>
          <div className="text-gray-600">服務縣市</div>
        </div>
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
          <div className="text-3xl font-bold text-eden-green mb-2">150+</div>
          <div className="text-gray-600">服務據點</div>
        </div>
        <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
          <div className="text-3xl font-bold text-eden-green mb-2">50,000+</div>
          <div className="text-gray-600">服務人次</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">服務亮點</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-eden-green bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-eden-green rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-3">身心障礙服務</h3>
            <p className="text-gray-600">
              提供多元化的身心障礙者服務，協助他們融入社會，發揮潛能。
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-eden-green bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-eden-green rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-3">老人照護</h3>
            <p className="text-gray-600">
              關懷長者健康，提供居家照護、日間照護等全方位服務。
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm border">
            <div className="w-12 h-12 bg-eden-green bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-eden-green rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-3">社區發展</h3>
            <p className="text-gray-600">
              深耕社區，培養在地力量，創造更美好的生活環境。
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-eden-orange bg-opacity-10 rounded-2xl p-12">
        <h2 className="text-3xl font-bold mb-4">加入我們的行列</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          您的每一份支持，都是推動社會改變的力量。讓我們一起為台灣創造更多希望。
        </p>
        <Link 
          href="/about"
          className="bg-eden-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors inline-block"
        >
          了解如何參與
        </Link>
      </section>
    </div>
  )
}