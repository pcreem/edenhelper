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

interface StoryPopupProps {
  story: Story
  onClose?: () => void
}

export default function StoryPopup({ story, onClose }: StoryPopupProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="bg-eden-green text-white px-2 py-1 rounded text-sm">
                {story.county}
              </span>
              <span className="bg-eden-orange text-white px-2 py-1 rounded text-sm">
                {story.serviceType}
              </span>
            </div>
            {onClose && (
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {story.title}
          </h2>
          
          {/* Image */}
          {story.image && (
            <div className="mb-6">
              <img 
                src={story.image} 
                alt={story.title}
                className="w-full h-64 object-cover rounded-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          )}
          
          {/* Description */}
          <p className="text-gray-700 leading-relaxed mb-6">
            {story.description}
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-eden-green">{story.beneficiaries}</div>
              <div className="text-sm text-gray-600">服務人次</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-eden-green">{story.duration}</div>
              <div className="text-sm text-gray-600">服務期間</div>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex space-x-3">
            <a 
              href={`/stories/${story.id}`}
              className="flex-1 bg-eden-green text-white text-center py-3 px-4 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
            >
              查看詳細故事
            </a>
            {onClose && (
              <button 
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                關閉
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}