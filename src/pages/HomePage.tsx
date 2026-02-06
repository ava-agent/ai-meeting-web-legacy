import { useNavigate } from 'react-router-dom'
import { SparklesIcon, DocumentTextIcon, PhotoIcon, CalendarIcon, GiftIcon, UserGroupIcon, CheckCircleIcon, StarIcon } from '@heroicons/react/24/outline'
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid'

const HomePage = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: SparklesIcon,
      title: 'AI智能生成',
      description: '基于先进AI技术，一键生成专业级会议内容',
      color: 'text-purple-600'
    },
    {
      icon: DocumentTextIcon,
      title: '全链路策划',
      description: '从会议主题到执行细节，全程AI辅助策划',
      color: 'text-blue-600'
    },
    {
      icon: PhotoIcon,
      title: '创意海报设计',
      description: '自动生成精美会议海报，支持多种风格定制',
      color: 'text-green-600'
    },
    {
      icon: CalendarIcon,
      title: '智能议程安排',
      description: 'AI优化会议流程，确保时间安排合理高效',
      color: 'text-orange-600'
    },
    {
      icon: GiftIcon,
      title: '伴手礼推荐',
      description: '智能推荐适合的会议伴手礼，提升参会体验',
      color: 'text-pink-600'
    },
    {
      icon: UserGroupIcon,
      title: '团队协作',
      description: '支持多人实时协作编辑，高效团队配合',
      color: 'text-indigo-600'
    }
  ]

  const testimonials = [
    {
      name: '李经理',
      company: '科技有限公司',
      content: '使用这个工具后，我们的年会策划时间从一个月缩短到一周，效果还更好！',
      rating: 5
    },
    {
      name: '王总监',
      company: '教育集团',
      content: 'AI生成的演讲稿非常专业，帮我们节省了大量时间和精力。',
      rating: 5
    },
    {
      name: '张老师',
      company: '大学',
      content: '毕业典礼的策划变得如此简单，学生们都很满意。',
      rating: 5
    }
  ]

  const stats = [
    { number: '10,000+', label: '成功会议' },
    { number: '50,000+', label: '活跃用户' },
    { number: '95%', label: '用户满意度' },
    { number: '80%', label: '时间节省' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <SparklesIcon className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium">AI驱动的会议策划专家</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              让会议策划变得
              <br />
              <span className="text-yellow-300">简单而高效</span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed">
              基于AI技术的会议助手，一站式解决您的会议策划需求。
              从海报设计到演讲稿撰写，从议程安排到伴手礼准备，让专业会议策划触手可及。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={() => navigate('/register')}
                className="bg-white text-primary-600 hover:bg-gray-50 font-bold text-lg px-10 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-white/25"
              >
                🚀 免费开始使用
              </button>
              <button
                onClick={() => navigate('/templates')}
                className="btn-outline text-lg px-10 py-4"
              >
                📋 浏览模板
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 mr-2 text-green-400" />
                <span>无需下载，立即使用</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 mr-2 text-green-400" />
                <span>7天免费试用</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 mr-2 text-green-400" />
                <span>专业AI支持</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding gradient-bg">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              强大的AI功能，专业的会议策划
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              从创意构思到实际执行，我们的AI助手全程为您提供专业支持，让会议策划变得前所未有的简单
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card card-hover text-center group">
                <div className="flex justify-center mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`h-12 w-12 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              用户好评如潮
            </h2>
            <p className="text-xl text-gray-600">
              数千用户已选择我们，会议策划从未如此简单
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card card-hover">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarSolidIcon key={i} className="h-5 w-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto text-center container-padding">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            准备开始您的下一次会议了吗？
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            加入数千名成功使用会议助手的专业人士，让AI帮您创造完美的会议体验
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="bg-white text-primary-600 hover:bg-gray-50 font-bold text-lg px-12 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-white/25"
            >
              🎯 立即注册，免费体验
            </button>
            <button
              onClick={() => navigate('/planner')}
              className="btn-outline text-lg px-12 py-4"
            >
              ✨ 快速体验
            </button>
          </div>

          <p className="text-blue-200 mt-6 text-sm">
            无需信用卡，注册即享7天免费试用
          </p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
