'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Icon, LatLng } from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
const defaultIcon = new Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

interface StoryMarker {
  id: string
  title: string
  county: string
  serviceType: string
  description: string
  location: {
    lat: number
    lng: number
  }
}

const storyMarkers: StoryMarker[] = [
  {
    id: '1',
    title: '台北市身心障礙者職業重建服務',
    county: '台北市',
    serviceType: '職業重建',
    description: '協助身心障礙者找到合適的工作機會，實現經濟獨立。',
    location: { lat: 25.0330, lng: 121.5654 }
  },
  {
    id: '2',
    title: '新北市老人日照中心',
    county: '新北市',
    serviceType: '老人照護',
    description: '為年長者提供日間照護服務，減輕家庭照護負擔。',
    location: { lat: 25.0113, lng: 121.5221 }
  },
  {
    id: '3',
    title: '桃園市身心障礙者日間照護',
    county: '桃園市',
    serviceType: '日間照護',
    description: '提供身心障礙者日間照護與技能訓練服務。',
    location: { lat: 24.9936, lng: 121.3014 }
  },
  {
    id: '4',
    title: '台中市身心障礙者就業服務',
    county: '台中市',
    serviceType: '職業重建',
    description: '協助身心障礙者提升職場技能，順利就業。',
    location: { lat: 24.1477, lng: 120.6736 }
  },
  {
    id: '5',
    title: '高雄市老人日照中心',
    county: '高雄市',
    serviceType: '老人照護',
    description: '為年長者提供日照服務，維護身心健康。',
    location: { lat: 22.6273, lng: 120.3014 }
  },
  {
    id: '6',
    title: '台南市身心障礙者社區居住',
    county: '台南市',
    serviceType: '社區居住',
    description: '協助身心障礙者在社區中獨立生活。',
    location: { lat: 22.9908, lng: 120.2053 }
  }
]

export default function TaiwanMap() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">載入地圖中...</p>
      </div>
    )
  }

  const center: LatLng = new LatLng(23.8, 120.9) // Center of Taiwan

  return (
    <MapContainer
      center={center}
      zoom={7}
      style={{ height: '100%', width: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {storyMarkers.map((marker) => (
        <Marker
          key={marker.id}
          position={[marker.location.lat, marker.location.lng]}
          icon={defaultIcon}
        >
          <Popup>
            <div className="p-2 max-w-sm">
              <h3 className="font-semibold text-gray-900 mb-2">{marker.title}</h3>
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-eden-green text-white px-2 py-1 rounded text-xs">
                  {marker.county}
                </span>
                <span className="bg-eden-orange text-white px-2 py-1 rounded text-xs">
                  {marker.serviceType}
                </span>
              </div>
              <p className="text-gray-700 text-sm mb-3">{marker.description}</p>
              <a
                href={`/stories/${marker.id}`}
                className="bg-eden-green text-white px-3 py-1 rounded text-sm hover:bg-opacity-90 transition-colors inline-block"
              >
                查看詳細故事
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}