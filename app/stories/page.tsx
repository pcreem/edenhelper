import { Metadata } from 'next'
import dynamic from 'next/dynamic'
import CountyStats from '@/components/CountyStats'

const TaiwanMap = dynamic(() => import('@/components/TaiwanMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center bg-gray-100">
      <p className="text-gray-500">載入地圖中...</p>
    </div>
  ),
})

export const metadata: Metadata = {
  title: 'Interactive Stories Map - Eden Foundation',
  description: 'Explore Eden Foundation\'s service stories across Taiwan through our interactive map. Discover real impact in communities across the island.',
}

export default function StoriesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">
          伊甸服務故事地圖
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          探索伊甸基金會在台灣各地的服務足跡，點擊地圖上的標記來閱讀真實的改變故事。
        </p>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Map Section */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <div className="h-[600px]">
              <TaiwanMap />
            </div>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="lg:col-span-1">
          <CountyStats />
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">如何使用地圖</h2>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <span className="inline-block w-2 h-2 bg-eden-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
            點擊地圖上的標記來查看該地區的服務故事
          </li>
          <li className="flex items-start">
            <span className="inline-block w-2 h-2 bg-eden-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
            使用縮放功能來更仔細地探索特定區域
          </li>
          <li className="flex items-start">
            <span className="inline-block w-2 h-2 bg-eden-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
            右側顯示各縣市的服務統計數據
          </li>
        </ul>
      </div>
    </div>
  )
}