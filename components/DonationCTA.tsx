export default function DonationCTA() {
  return (
    <section className="bg-gradient-to-r from-eden-green to-eden-orange rounded-2xl p-8 md:p-12 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">支持我們的使命</h2>
      <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
        您的每一份支持都是推動社會改變的力量。加入我們，一起為台灣創造更多希望與尊嚴。
      </p>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white bg-opacity-10 rounded-lg p-6">
          <div className="text-2xl font-bold mb-2">定期捐款</div>
          <p className="text-sm opacity-90">
            每月固定支持，讓服務持續不斷
          </p>
        </div>
        <div className="bg-white bg-opacity-10 rounded-lg p-6">
          <div className="text-2xl font-bold mb-2">物資捐贈</div>
          <p className="text-sm opacity-90">
            捐贈所需物資，支援服務對象生活
          </p>
        </div>
        <div className="bg-white bg-opacity-10 rounded-lg p-6">
          <div className="text-2xl font-bold mb-2">志願服務</div>
          <p className="text-sm opacity-90">
            投入時間與專長，成為改變的推手
          </p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-white text-eden-green px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors">
          立即捐款
        </button>
        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-eden-green transition-colors">
          成為志工
        </button>
        <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-eden-green transition-colors">
          聯絡我們
        </button>
      </div>
    </section>
  )
}