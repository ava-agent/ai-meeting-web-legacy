import { Link, useNavigate } from 'react-router-dom'
import { CalendarIcon, UserIcon } from '@heroicons/react/24/outline'

const Header = () => {
  const navigate = useNavigate()
  const isLoggedIn = false // TODO: 从状态管理获取登录状态

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <CalendarIcon className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">会议助手</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              首页
            </Link>
            <Link to="/templates" className="text-gray-700 hover:text-primary-600 transition-colors">
              模板库
            </Link>
            <Link to="/planner" className="text-gray-700 hover:text-primary-600 transition-colors">
              会议策划
            </Link>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <UserIcon className="h-5 w-5 text-gray-500" />
                <span className="text-sm text-gray-700">用户名</span>
                <button className="btn-secondary text-sm">登出</button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={() => navigate('/login')}
                  className="btn-secondary text-sm"
                >
                  登录
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="btn-primary text-sm"
                >
                  注册
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
