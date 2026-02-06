const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold mb-4">一站式会议助手</h3>
            <p className="text-gray-300 mb-4">
              基于AI技术的会议策划平台，让会议准备变得简单高效。快速生成海报、演讲稿、议程、伴手礼等全链路内容。
            </p>
            <p className="text-sm text-gray-400">
              © 2024 一站式会议助手. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">关于我们</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">使用指南</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">常见问题</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">联系我们</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold mb-4">支持</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">帮助中心</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">API文档</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">隐私政策</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">服务条款</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
