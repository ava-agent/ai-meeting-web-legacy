import { useState } from 'react'
import { SparklesIcon, DocumentTextIcon, PhotoIcon, GiftIcon, CheckCircleIcon, ArrowRightIcon, ClockIcon, UsersIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleSolidIcon } from '@heroicons/react/24/solid'
import { aiService, MeetingData, AIGenerationResult } from '../services/aiService'

const MeetingPlanner = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [meetingData, setMeetingData] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    attendees: '',
    budget: '',
    type: '',
    duration: ''
  })

  const [generatedContent, setGeneratedContent] = useState({
    agenda: '',
    speech: '',
    poster: '',
    gifts: ''
  })

  const [isGenerating, setIsGenerating] = useState<Record<string, boolean>>({})

  const steps = [
    { id: 1, title: '基本信息', description: '会议基本信息填写' },
    { id: 2, title: '详细配置', description: '会议类型和详细设置' },
    { id: 3, title: 'AI生成', description: 'AI智能内容生成' },
    { id: 4, title: '预览导出', description: '查看和导出结果' }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setMeetingData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const generateContent = async (type: string) => {
    if (!meetingData.title) return

    setIsGenerating(prev => ({ ...prev, [type]: true }))

    try {
      let result: AIGenerationResult

      switch (type) {
        case 'agenda':
          result = await aiService.generateAgenda(meetingData)
          break
        case 'speech':
          result = await aiService.generateSpeech(meetingData)
          break
        case 'poster':
          result = await aiService.generatePoster(meetingData)
          break
        case 'gifts':
          result = await aiService.generateGifts(meetingData)
          break
        default:
          result = { success: false, content: '', error: '未知的生成类型' }
      }

      if (result.success) {
        setGeneratedContent(prev => ({
          ...prev,
          [type]: result.content
        }))
      } else {
        // 处理错误情况，可以显示错误提示
        console.error(`生成${type}失败:`, result.error)
        // 这里可以添加错误提示UI
      }
    } catch (error) {
      console.error(`生成${type}时发生错误:`, error)
      // 处理网络错误等
    } finally {
      setIsGenerating(prev => ({ ...prev, [type]: false }))
    }
  }

  const contentTypes = [
    {
      key: 'agenda',
      icon: DocumentTextIcon,
      title: '会议议程',
      description: '自动生成详细的会议议程安排',
      color: 'text-blue-600'
    },
    {
      key: 'speech',
      icon: SparklesIcon,
      title: '演讲稿',
      description: 'AI撰写专业演讲稿内容',
      color: 'text-purple-600'
    },
    {
      key: 'poster',
      icon: PhotoIcon,
      title: '宣传海报',
      description: '设计精美的会议海报',
      color: 'text-green-600'
    },
    {
      key: 'gifts',
      icon: GiftIcon,
      title: '伴手礼',
      description: '推荐合适的会议伴手礼',
      color: 'text-pink-600'
    }
  ]

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="card animate-slide-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
              会议基本信息
            </h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                  会议主题 *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  className="input-primary"
                  placeholder="例如：2024年公司年度战略发布会"
                  value={meetingData.title}
                  onChange={handleInputChange}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    会议日期
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    className="input-primary"
                    value={meetingData.date}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    会议地点
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="input-primary"
                    placeholder="例如：北京国际会议中心"
                    value={meetingData.location}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                  会议描述
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  className="input-primary"
                  placeholder="请详细描述会议的目的、主要内容、预期成果等..."
                  value={meetingData.description}
                  onChange={handleInputChange}
                />
              </div>
            </form>
          </div>
        )

      case 2:
        return (
          <div className="card animate-slide-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
              详细配置
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="attendees" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                    <UsersIcon className="h-4 w-4 mr-1" />
                    预计参会人数
                  </label>
                  <input
                    type="number"
                    id="attendees"
                    name="attendees"
                    className="input-primary"
                    placeholder="例如：100"
                    value={meetingData.attendees}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2">
                    会议时长（小时）
                  </label>
                  <input
                    type="number"
                    id="duration"
                    name="duration"
                    className="input-primary"
                    placeholder="例如：4"
                    value={meetingData.duration}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-semibold text-gray-700 mb-2">
                  会议类型
                </label>
                <select
                  id="type"
                  name="type"
                  className="input-primary"
                  value={meetingData.type}
                  onChange={handleInputChange}
                >
                  <option value="">请选择会议类型</option>
                  <option value="company">公司会议</option>
                  <option value="academic">学术会议</option>
                  <option value="product">产品发布会</option>
                  <option value="training">培训会议</option>
                  <option value="social">社交活动</option>
                  <option value="other">其他</option>
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
                  预算范围
                </label>
                <input
                  type="text"
                  id="budget"
                  name="budget"
                  className="input-primary"
                  placeholder="例如：5-10万"
                  value={meetingData.budget}
                  onChange={handleInputChange}
                />
              </div>
            </form>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center">
                <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
                AI智能内容生成
              </h2>
              <p className="text-gray-600">点击下方按钮，让AI为您生成专业的会议内容</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contentTypes.map((type) => (
                <div key={type.key} className="card card-hover">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100`}>
                        <type.icon className={`h-8 w-8 ${type.color}`} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{type.title}</h3>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => generateContent(type.key)}
                      disabled={!meetingData.title || isGenerating[type.key]}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {isGenerating[type.key] ? (
                        <>
                          <div className="loading-spinner mr-2"></div>
                          生成中...
                        </>
                      ) : (
                        <>
                          <SparklesIcon className="h-4 w-4 mr-2" />
                          生成
                        </>
                      )}
                    </button>
                  </div>

                  {generatedContent[type.key as keyof typeof generatedContent] && (
                    <div className="mt-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200">
                      <pre className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {generatedContent[type.key as keyof typeof generatedContent]}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center">
                <span className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
                会议策划完成
              </h2>
              <p className="text-gray-600">查看您的完整会议策划方案</p>
            </div>

            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-6">📋 会议概览</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <span className="font-semibold text-gray-700">会议主题：</span>
                    <span className="text-gray-900">{meetingData.title}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">会议日期：</span>
                    <span className="text-gray-900">{meetingData.date || '待定'}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">会议地点：</span>
                    <span className="text-gray-900">{meetingData.location || '待定'}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="font-semibold text-gray-700">参会人数：</span>
                    <span className="text-gray-900">{meetingData.attendees || '待定'}人</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">会议时长：</span>
                    <span className="text-gray-900">{meetingData.duration || '待定'}小时</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">预算范围：</span>
                    <span className="text-gray-900">{meetingData.budget || '待定'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-bold text-gray-900 mb-4">✅ 已生成内容</h3>
                <div className="space-y-3">
                  {Object.entries(generatedContent).map(([key, content]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-gray-700 capitalize">{key}</span>
                      {content ? (
                        <CheckCircleSolidIcon className="h-5 w-5 text-green-500" />
                      ) : (
                        <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🎯 下一步行动</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center text-gray-700">
                    <CheckCircleSolidIcon className="h-4 w-4 text-green-500 mr-2" />
                    下载会议材料
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CheckCircleSolidIcon className="h-4 w-4 text-green-500 mr-2" />
                    分享给团队成员
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CheckCircleSolidIcon className="h-4 w-4 text-green-500 mr-2" />
                    保存到历史记录
                  </div>
                  <div className="flex items-center text-gray-700">
                    <CheckCircleSolidIcon className="h-4 w-4 text-green-500 mr-2" />
                    开始执行准备
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button className="btn-primary text-lg px-8 py-3 mr-4">
                📥 导出完整方案
              </button>
              <button className="btn-secondary text-lg px-8 py-3">
                🔄 重新生成
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-soft border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">会议策划助手</h1>
              <p className="text-gray-600 mt-1">让AI帮您创造完美的会议体验</p>
            </div>
            <div className="flex items-center space-x-2">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={`flex items-center ${step.id < steps.length ? 'after:content-[""] after:w-8 after:h-0.5 after:bg-gray-300 after:mx-2' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      step.id < currentStep
                        ? 'bg-green-500 text-white'
                        : step.id === currentStep
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {step.id < currentStep ? <CheckCircleSolidIcon className="h-4 w-4" /> : step.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              步骤 {currentStep} / {steps.length}: {steps[currentStep - 1]?.title}
            </span>
            <span className="text-gray-500">
              {Math.round((currentStep / steps.length) * 100)}% 完成
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              上一步
            </button>
            <button
              onClick={nextStep}
              disabled={currentStep === steps.length}
              className="btn-primary flex items-center"
            >
              {currentStep === steps.length ? '完成' : '下一步'}
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Add padding to account for fixed navigation */}
      <div className="h-20"></div>
    </div>
  )
}

export default MeetingPlanner
