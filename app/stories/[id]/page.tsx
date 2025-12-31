import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StoryCard from '@/components/StoryCard'
import StoryPopup from '@/components/StoryPopup'

// This would typically come from a database or API
const getStory = async (id: string) => {
  // Placeholder data - replace with actual API call
  const stories = {
    '1': {
      id: '1',
      title: '台北市身心障礙者職業重建服務',
      county: '台北市',
      serviceType: '職業重建',
      description: '協助身心障礙者找到合適的工作機會，實現經濟獨立。',
      fullStory: '這是一個關於台北市身心障礙者職業重建服務的完整故事...',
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
    '2': {
      id: '2',
      title: '高雄市老人日照中心服務',
      county: '高雄市',
      serviceType: '老人照護',
      description: '為年長者提供日間照護服務，減輕家庭照護負擔。',
      fullStory: '這是一個關於高雄市老人日照中心服務的完整故事...',
      location: {
        lat: 22.6273,
        lng: 120.3014
      },
      impact: {
        beneficiaries: 80,
        duration: '24個月',
        outcomes: ['家屬負擔減輕', '長者健康改善', '社交活動增加']
      },
      image: '/images/story-2.jpg'
    }
  }
  
  return stories[id as keyof typeof stories]
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const story = await getStory(params.id)
  
  if (!story) {
    return {
      title: 'Story Not Found - Eden Foundation',
    }
  }
  
  return {
    title: `${story.title} - Eden Foundation`,
    description: story.description,
    openGraph: {
      title: story.title,
      description: story.description,
      type: 'article',
    },
  }
}

export default async function StoryPage({ params }: { params: { id: string } }) {
  const story = await getStory(params.id)
  
  if (!story) {
    notFound()
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li><a href="/" className="hover:text-eden-green">首頁</a></li>
          <li>/</li>
          <li><a href="/stories" className="hover:text-eden-green">故事地圖</a></li>
          <li>/</li>
          <li className="text-gray-900">{story.title}</li>
        </ol>
      </nav>

      {/* Story Content */}
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <span className="bg-eden-green text-white px-3 py-1 rounded-full text-sm font-medium">
              {story.county}
            </span>
            <span className="bg-eden-orange text-white px-3 py-1 rounded-full text-sm font-medium">
              {story.serviceType}
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{story.title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{story.description}</p>
        </div>

        {/* Story Details */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-2xl font-semibold mb-4">完整故事</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  {story.fullStory}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  這個服務項目已經持續了{story.impact.duration}，總共服務了{story.impact.beneficiaries}人次。
                  我們看到顯著的改善，包括{story.impact.outcomes.join('、')}。
                </p>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-1">
            <div className="space-y-6">
              {/* Impact Stats */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4">服務成效</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-2xl font-bold text-eden-green">{story.impact.beneficiaries}</div>
                    <div className="text-sm text-gray-600">服務人次</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-eden-green">{story.impact.duration}</div>
                    <div className="text-sm text-gray-600">服務期間</div>
                  </div>
                </div>
              </div>

              {/* Outcomes */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4">主要成果</h3>
                <ul className="space-y-2">
                  {story.impact.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-2 h-2 bg-eden-green rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-sm text-gray-700">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location */}
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4">服務地點</h3>
                <p className="text-sm text-gray-600">{story.county}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Map */}
        <div className="text-center">
          <a 
            href="/stories"
            className="inline-flex items-center text-eden-green hover:text-eden-green/80 font-medium"
          >
            ← 返回故事地圖
          </a>
        </div>
      </div>
    </div>
  )
}