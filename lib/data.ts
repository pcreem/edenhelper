// Data types
export interface Story {
  id: string
  title: string
  county: string
  serviceType: string
  description: string
  fullStory: string
  location: {
    lat: number
    lng: number
  }
  impact: {
    beneficiaries: number
    duration: string
    outcomes: string[]
  }
  image?: string
}

export interface County {
  name: string
  stories: number
  beneficiaries: number
  services: string[]
}

// Sample data - replace with actual API calls
export const stories: Story[] = [
  {
    id: '1',
    title: '台北市身心障礙者職業重建服務',
    county: '台北市',
    serviceType: '職業重建',
    description: '協助身心障礙者找到合適的工作機會，實現經濟獨立。',
    fullStory: '這個服務項目自2023年啟動，已經成功協助150位身心障礙者找到理想工作。我們提供個別化職業評估、技能訓練、就業媒合等全方位服務。透過與企業的合作，我們建立了友善的職場環境，讓每一位服務對象都能發揮所長。',
    location: {
      lat: 25.0330,
      lng: 121.5654
    },
    impact: {
      beneficiaries: 150,
      duration: '12個月',
      outcomes: ['就業率提升40%', '生活品質改善', '社會融入增加']
    },
    image: '/images/story-1.jpg'
  },
  {
    id: '2',
    title: '新北市老人日照中心',
    county: '新北市',
    serviceType: '老人照護',
    description: '為年長者提供日間照護服務，減輕家庭照護負擔。',
    fullStory: '位於板橋的日照中心自2022年成立，提供60位長者日間照護服務。中心設有復健室、閱讀區、庭院花園等舒適空間，並聘請專業護理師、社工師、照服員提供全方位照護。透過多元化的活動安排，讓長者保持身心健康，延緩老化。',
    location: {
      lat: 25.0113,
      lng: 121.5221
    },
    impact: {
      beneficiaries: 60,
      duration: '24個月',
      outcomes: ['家屬負擔減輕', '長者健康改善', '社交活動增加']
    },
    image: '/images/story-2.jpg'
  },
  {
    id: '3',
    title: '桃園市身心障礙者日間照護',
    county: '桃園市',
    serviceType: '日間照護',
    description: '提供身心障礙者日間照護與技能訓練服務。',
    fullStory: '中壢日照中心為25位身心障礙者提供日間照護服務，協助他們學習生活自理、技能訓練、社交互動等能力。透過個人化服務計畫，幫助每位服務對象發揮最大潛能，促進社會參與。',
    location: {
      lat: 24.9936,
      lng: 121.3014
    },
    impact: {
      beneficiaries: 25,
      duration: '18個月',
      outcomes: ['生活自理能力提升', '社交技巧改善', '家庭支持增強']
    },
    image: '/images/story-3.jpg'
  },
  {
    id: '4',
    title: '台中市身心障礙者就業服務',
    county: '台中市',
    serviceType: '職業重建',
    description: '協助身心障礙者提升職場技能，順利就業。',
    fullStory: '台中就業服務站與20家企業合作，提供職業探索、技能培訓、工作媒合等服務。透過密集的職業訓練，幫助80位身心障礙者順利進入職場，實現經濟獨立。',
    location: {
      lat: 24.1477,
      lng: 120.6736
    },
    impact: {
      beneficiaries: 80,
      duration: '15個月',
      outcomes: ['就業成功率85%', '薪資水平提升', '職場適應良好']
    },
    image: '/images/story-4.jpg'
  },
  {
    id: '5',
    title: '高雄市老人日照中心',
    county: '高雄市',
    serviceType: '老人照護',
    description: '為年長者提供日照服務，維護身心健康。',
    fullStory: '高雄前鎮日照中心服務40位長者，提供日間照護、復健服務、營養餐食等服務。中心設施完善，環境優美，是長者們第二個溫暖的家。',
    location: {
      lat: 22.6273,
      lng: 120.3014
    },
    impact: {
      beneficiaries: 40,
      duration: '30個月',
      outcomes: ['健康狀況穩定', '認知功能維持', '生活品質提升']
    },
    image: '/images/story-5.jpg'
  },
  {
    id: '6',
    title: '台南市身心障礙者社區居住',
    county: '台南市',
    serviceType: '社區居住',
    description: '協助身心障礙者在社區中獨立生活。',
    fullStory: '台南社區居住計畫協助15位身心障礙者在社區中獨立生活，提供24小時支持服務，包括生活自理訓練、社區融合活動、健康照護等，讓他們能在熟悉的社區環境中過著有尊嚴的生活。',
    location: {
      lat: 22.9908,
      lng: 120.2053
    },
    impact: {
      beneficiaries: 15,
      duration: '36個月',
      outcomes: ['獨立生活能力提升', '社區參與增加', '生活滿意度高']
    },
    image: '/images/story-6.jpg'
  }
]

export const counties: County[] = [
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

// Helper functions
export function getStoryById(id: string): Story | undefined {
  return stories.find(story => story.id === id)
}

export function getStoriesByCounty(county: string): Story[] {
  return stories.filter(story => story.county === county)
}

export function getCountyStats(countyName: string): County | undefined {
  return counties.find(county => county.name === countyName)
}