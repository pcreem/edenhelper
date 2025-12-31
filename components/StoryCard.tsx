interface Story {
  id: string
  title: string
  county: string
  serviceType: string
  description: string
  beneficiaries: number
  duration: string
  image?: string
}

interface StoryCardProps {
  story: Story
}

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
      {story.image && (
        <div className="h-48 bg-gray-200 overflow-hidden">
          <img 
            src={story.image} 
            alt={story.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <span className="bg-eden-green text-white px-2 py-1 rounded text-sm font-medium">
            {story.county}
          </span>
          <span className="bg-eden-orange text-white px-2 py-1 rounded text-sm font-medium">
            {story.serviceType}
          </span>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
          {story.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {story.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-500">
            <div className="flex items-center space-x-4">
              <span>服務人次: {story.beneficiaries}</span>
              <span>期間: {story.duration}</span>
            </div>
          </div>
        </div>
        
        <a 
          href={`/stories/${story.id}`}
          className="w-full bg-eden-green text-white text-center py-2 px-4 rounded font-medium hover:bg-opacity-90 transition-colors block"
        >
          查看詳細故事
        </a>
      </div>
    </div>
  )
}