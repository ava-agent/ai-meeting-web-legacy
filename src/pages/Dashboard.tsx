import { useNavigate } from 'react-router-dom'
import { PlusIcon, DocumentTextIcon, PhotoIcon, CalendarIcon } from '@heroicons/react/24/outline'

const Dashboard = () => {
  const navigate = useNavigate()

  const quickActions = [
    {
      icon: PlusIcon,
      title: '新建会议',
      description: '开始策划一场新会议',
      action: () => navigate('/planner')
    },
    {
      icon: DocumentTextIcon,
      title: '浏览模板',
      description: '使用预设模板快速开始',
      action: () => navigate('/templates')
    },
    {
      icon: PhotoIcon,
      title: '生成海报',
      description: 'AI生成精美会议海报',
      action: () => navigate('/planner')
    },
    {
      icon: CalendarIcon,
      title: '会议历史',
      description: '查看过往会议记录',
      action: () => {}
    }
  ]

  const recentProjects = [
    { id: 1, name: '2024年公司年会', date: '2024-01-15', status: '已完成' },
    { id: 2, name: '产品发布会', date: '2024-01-10', status: '进行中' },
    { id: 3, name: '团队建设活动', date: '2024-01-08', status: '草稿' }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">欢迎回来！</h1>
        <p className="text-gray-600">让我们一起策划一场精彩的会议</p>
      </div>

      {/* Quick Actions */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">快速操作</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="card hover:shadow-lg transition-shadow duration-200 text-left group"
            >
              <div className="flex items-center mb-3">
                <action.icon className="h-8 w-8 text-primary-600 group-hover:text-primary-700 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {action.title}
              </h3>
              <p className="text-sm text-gray-600">
                {action.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Projects */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">最近项目</h2>
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    会议名称
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    创建日期
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    状态
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {project.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {project.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        project.status === '已完成'
                          ? 'bg-green-100 text-green-800'
                          : project.status === '进行中'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-primary-600 hover:text-primary-900 mr-4">
                        编辑
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Usage Stats */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">使用统计</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">12</div>
            <div className="text-gray-600">已创建会议</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">48</div>
            <div className="text-gray-600">生成内容数</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">156</div>
            <div className="text-gray-600">节省时间(小时)</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
