import { useState } from 'react'
import { StarIcon, UserIcon, CalendarIcon } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'

const Templates = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: '全部' },
    { id: 'corporate', name: '企业会议' },
    { id: 'education', name: '教育培训' },
    { id: 'social', name: '社交活动' },
    { id: 'product', name: '产品发布会' }
  ]

  const templates = [
    {
      id: 1,
      title: '公司年会模板',
      category: 'corporate',
      description: '完整的公司年会策划方案，包含开场、主题演讲、颁奖等环节',
      rating: 4.8,
      users: 1250,
      image: '/api/placeholder/300/200',
      tags: ['年会', '企业文化', '颁奖典礼']
    },
    {
      id: 2,
      title: '产品发布会模板',
      category: 'product',
      description: '产品发布会完整策划，包括产品展示、用户见证、技术演讲',
      rating: 4.9,
      users: 890,
      image: '/api/placeholder/300/200',
      tags: ['产品发布', '技术演讲', '用户故事']
    },
    {
      id: 3,
      title: '学术会议模板',
      category: 'education',
      description: '学术会议策划模板，适合研讨会、学术交流等活动',
      rating: 4.7,
      users: 567,
      image: '/api/placeholder/300/200',
      tags: ['学术会议', '研讨会', '论文发表']
    },
    {
      id: 4,
      title: '团队建设活动模板',
      category: 'social',
      description: '团队建设活动策划，增进团队凝聚力的各类活动方案',
      rating: 4.6,
      users: 723,
      image: '/api/placeholder/300/200',
      tags: ['团队建设', '团建活动', '员工活动']
    },
    {
      id: 5,
      title: '婚礼策划模板',
      category: 'social',
      description: '婚礼活动完整策划，从订婚到婚礼的各个环节安排',
      rating: 4.5,
      users: 456,
      image: '/api/placeholder/300/200',
      tags: ['婚礼', '结婚典礼', '庆典活动']
    },
    {
      id: 6,
      title: '培训会议模板',
      category: 'education',
      description: '企业培训会议策划，包含培训内容安排、互动环节设计',
      rating: 4.8,
      users: 934,
      image: '/api/placeholder/300/200',
      tags: ['培训', '企业培训', '技能提升']
    }
  ]

  const filteredTemplates = selectedCategory === 'all'
    ? templates
    : templates.filter(template => template.category === selectedCategory)

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(<StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />)
    }

    if (hasHalfStar) {
      stars.push(<StarIcon key={fullStars} className="h-4 w-4 text-yellow-400" />)
    }

    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<StarIcon key={`empty-${i}`} className="h-4 w-4 text-gray-300" />)
    }

    return stars
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">模板库</h1>
        <p className="text-gray-600">选择合适的模板快速开始您的会议策划</p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="card hover:shadow-lg transition-shadow duration-200">
            {/* Template Image */}
            <div className="h-48 bg-gradient-to-br from-primary-100 to-primary-200 rounded-t-lg flex items-center justify-center">
              <CalendarIcon className="h-16 w-16 text-primary-600" />
            </div>

            {/* Template Info */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {template.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {template.description}
              </p>

              {/* Rating and Users */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(template.rating)}
                  <span className="text-sm text-gray-600 ml-1">
                    {template.rating}
                  </span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <UserIcon className="h-4 w-4 mr-1" />
                  {template.users}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 btn-secondary text-sm">
                  预览
                </button>
                <button className="flex-1 btn-primary text-sm">
                  使用模板
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="btn-secondary">
          加载更多模板
        </button>
      </div>
    </div>
  )
}

export default Templates
