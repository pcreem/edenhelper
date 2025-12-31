import { Metadata } from 'next'
import DonationCTA from '@/components/DonationCTA'

export const metadata: Metadata = {
  title: 'About Us - Eden Foundation',
  description: 'Learn about Eden Foundation\'s mission to serve people with disabilities and their families across Taiwan.',
}

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">
          關於伊甸基金會
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          自1982年成立以來，伊甸基金會致力於為身心障礙者及其家庭提供全方位服務，
          實踐「尊嚴、自信、關懷、服務」的理念。
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-bold mb-4 text-eden-green">我們的使命</h2>
          <p className="text-gray-700 leading-relaxed">
            服務身心障礙者及其家庭，增進其生活品質，促進其充分參與社會活動，
            實現「生活無障礙、心靈有尊嚴」的目標，並喚起社會大眾對身心障礙者的關懷與接納。
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-bold mb-4 text-eden-green">我們的願景</h2>
          <p className="text-gray-700 leading-relaxed">
            成為台灣身心障礙服務的標竿，創造一個充滿愛與尊重的社會環境，
            讓每一個人都能發揮潛能，活出生命的價值與意義。
          </p>
        </div>
      </section>

      {/* History Timeline */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">發展歷程</h2>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-20 h-20 bg-eden-green text-white rounded-full flex items-center justify-center font-bold">
                1982
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">基金會成立</h3>
                <p className="text-gray-700">
                  創辦人劉俠女士創立伊甸基金會，開始為身心障礙者提供服務。
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-20 h-20 bg-eden-green text-white rounded-full flex items-center justify-center font-bold">
                1990
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">服務擴展</h3>
                <p className="text-gray-700">
                  開始提供職業訓練與就業服務，協助身心障礙者融入職場。
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-20 h-20 bg-eden-green text-white rounded-full flex items-center justify-center font-bold">
                2000
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">全面服務</h3>
                <p className="text-gray-700">
                  擴展至全台各地，提供居家照護、日間照護等多元服務。
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-20 h-20 bg-eden-green text-white rounded-full flex items-center justify-center font-bold">
                2024
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">持續創新</h3>
                <p className="text-gray-700">
                  運用數位科技提升服務品質，推出互動式服務地圖，
                  讓更多人了解我們的服務足跡。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">核心價值</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-eden-green bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-eden-green">尊</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">尊嚴</h3>
            <p className="text-gray-600">
              尊重每一個人的價值與潛能
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-eden-green bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-eden-green">信</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">信心</h3>
            <p className="text-gray-600">
              相信改變的可能與力量
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-eden-green bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-eden-green">關</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">關懷</h3>
            <p className="text-gray-600">
              給予需要的人溫暖與支持
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-eden-green bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-eden-green">服</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">服務</h3>
            <p className="text-gray-600">
              以實際行動貢獻社會
            </p>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">服務成果</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="text-4xl font-bold text-eden-green mb-2">42年</div>
            <div className="text-gray-600">服務歷程</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="text-4xl font-bold text-eden-green mb-2">22</div>
            <div className="text-gray-600">服務縣市</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="text-4xl font-bold text-eden-green mb-2">150+</div>
            <div className="text-gray-600">服務據點</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-sm border">
            <div className="text-4xl font-bold text-eden-green mb-2">50,000+</div>
            <div className="text-gray-600">服務人次</div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="mb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">聯絡我們</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-xl font-semibold mb-4">總部聯絡資訊</h3>
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>地址：</strong><br />
                  台北市中山區民權東路三段10號9樓
                </p>
                <p>
                  <strong>電話：</strong><br />
                  02-2530-6100
                </p>
                <p>
                  <strong>傳真：</strong><br />
                  02-2530-6200
                </p>
                <p>
                  <strong>Email：</strong><br />
                  contact@eden.org.tw
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-xl font-semibold mb-4">服務時間</h3>
              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>週一至週五：</strong><br />
                  上午 8:00 - 下午 5:00
                </p>
                <p>
                  <strong>週六：</strong><br />
                  上午 8:00 - 下午 12:00
                </p>
                <p>
                  <strong>週日：</strong><br />
                  休息
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <DonationCTA />
    </div>
  )
}