interface CountyStat {
  name: string
  stories: number
  beneficiaries: number
  services: string[]
}

const countyStats: CountyStat[] = [
  {
    name: '台北市',
    stories: 8,
    beneficiaries: 1250,
    services: ['職業重建', '日間照護', '社區居住']
  },
  {
    name: '新北市',
    stories: 12,
    beneficiaries: 1890,
    services: ['老人照護', '職業重建', '日間照護', '社區居住']
  },
  {
    name: '桃園市',
    stories: 6,
    beneficiaries: 780,
    services: ['職業重建', '日間照護']
  },
  {
    name: '台中市',
    stories: 10,
    beneficiaries: 1450,
    services: ['職業重建', '老人照護', '日間照護', '社區居住']
  },
  {
    name: '台南市',
    stories: 7,
    beneficiaries: 920,
    services: ['職業重建', '社區居住', '日間照護']
  },
  {
    name: '高雄市',
    stories: 9,
    beneficiaries: 1340,
    services: ['老人照護', '職業重建', '日間照護', '社區居住']
  }
]

export default function CountyStats() {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        各縣市服務統計
      </h2>
      
      <div className="space-y-3">
        {countyStats.map((county) => (
          <div key={county.name} className="bg-white rounded-lg border p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{county.name}</h3>
              <span className="bg-eden-green text-white px-2 py-1 rounded text-sm">
                {county.stories} 故事
              </span>
            </div>
            
            <div className="text-sm text-gray-600 mb-3">
              <div className="flex justify-between">
                <span>服務人次:</span>
                <span className="font-medium">{county.beneficiaries.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="text-xs text-gray-500 mb-1">主要服務:</div>
              <div className="flex flex-wrap gap-1">
                {county.services.map((service) => (
                  <span 
                    key={service}
                    className="bg-eden-orange bg-opacity-10 text-eden-orange px-2 py-1 rounded text-xs"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-eden-green bg-opacity-10 rounded-lg">
        <h3 className="font-semibold text-eden-green mb-2">全台總計</h3>
        <div className="text-sm space-y-1">
          <div className="flex justify-between">
            <span className="text-gray-600">故事總數:</span>
            <span className="font-medium">52</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">服務人次:</span>
            <span className="font-medium">7,630</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">服務縣市:</span>
            <span className="font-medium">22</span>
          </div>
        </div>
      </div>
    </div>
  )
}