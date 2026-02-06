// AI服务接口和实现

export interface MeetingData {
  title: string
  date: string
  location: string
  description: string
  attendees: string
  budget: string
  type?: string
  duration?: string
}

export interface AIGenerationResult {
  success: boolean
  content: string
  error?: string
}

// 模拟API延迟
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

class AIService {
  private baseURL = process.env.REACT_APP_AI_API_URL || '/api/ai'

  // 生成会议议程
  async generateAgenda(meetingData: MeetingData): Promise<AIGenerationResult> {
    try {
      // 模拟API调用
      await delay(2000)

      const agenda = this.createMockAgenda(meetingData)
      return {
        success: true,
        content: agenda
      }
    } catch (error) {
      return {
        success: false,
        content: '',
        error: '生成议程失败，请重试'
      }
    }
  }

  // 生成演讲稿
  async generateSpeech(meetingData: MeetingData): Promise<AIGenerationResult> {
    try {
      await delay(2500)

      const speech = this.createMockSpeech(meetingData)
      return {
        success: true,
        content: speech
      }
    } catch (error) {
      return {
        success: false,
        content: '',
        error: '生成演讲稿失败，请重试'
      }
    }
  }

  // 生成海报设计
  async generatePoster(meetingData: MeetingData): Promise<AIGenerationResult> {
    try {
      await delay(3000)

      const poster = this.createMockPoster(meetingData)
      return {
        success: true,
        content: poster
      }
    } catch (error) {
      return {
        success: false,
        content: '',
        error: '生成海报失败，请重试'
      }
    }
  }

  // 生成伴手礼建议
  async generateGifts(meetingData: MeetingData): Promise<AIGenerationResult> {
    try {
      await delay(1800)

      const gifts = this.createMockGifts(meetingData)
      return {
        success: true,
        content: gifts
      }
    } catch (error) {
      return {
        success: false,
        content: '',
        error: '生成伴手礼建议失败，请重试'
      }
    }
  }

  // 批量生成所有内容
  async generateAllContent(meetingData: MeetingData): Promise<Record<string, AIGenerationResult>> {
    const results: Record<string, AIGenerationResult> = {}

    const [agenda, speech, poster, gifts] = await Promise.all([
      this.generateAgenda(meetingData),
      this.generateSpeech(meetingData),
      this.generatePoster(meetingData),
      this.generateGifts(meetingData)
    ])

    results.agenda = agenda
    results.speech = speech
    results.poster = poster
    results.gifts = gifts

    return results
  }

  // 私有方法：生成模拟内容
  private createMockAgenda(meetingData: MeetingData): string {
    return `${meetingData.title} - 会议议程

📅 会议时间：${meetingData.date || '待定'}
📍 会议地点：${meetingData.location || '待定'}
👥 参会人数：${meetingData.attendees || '待定'}人
💰 预算范围：${meetingData.budget || '待定'}
⏱️ 会议时长：${meetingData.duration || '4'}小时

📋 详细议程安排：

1. 【开幕环节 - 30分钟】
   - 主持人开场介绍
   - 领导致辞
   - 会议主题宣布

2. 【主题分享 - 60分钟】
   - 核心内容讲解
   - 数据分析展示
   - 案例分享

3. 【互动讨论 - 45分钟】
   - 分组讨论
   - 意见收集
   - 问题解答

4. 【总结展望 - 30分钟】
   - 会议总结
   - 后续行动计划
   - 闭幕致辞

🎯 会议目标：
- 分享最新行业动态
- 促进交流与合作
- 明确发展方向
- 制定行动计划

📝 注意事项：
- 请提前15分钟入场
- 会议期间请保持安静
- 积极参与讨论互动`
  }

  private createMockSpeech(meetingData: MeetingData): string {
    return `${meetingData.title} - 演讲稿

🎤 开场致辞

尊敬的各位来宾，女士们、先生们：

大家好！

非常荣幸能够在这里主持本次"${meetingData.title}"。今天，我们齐聚一堂，共同见证这个重要的时刻。

🌟 会议背景

随着行业的发展和技术的进步，我们面临着新的机遇和挑战。本次会议的召开，正是为了更好地应对这些变化，把握发展机遇。

💡 核心内容

1. 行业发展趋势分析
   - 市场环境变化
   - 技术创新驱动
   - 政策环境影响

2. 最佳实践分享
   - 成功案例剖析
   - 经验教训总结
   - 方法论提炼

3. 未来展望
   - 发展趋势预测
   - 战略规划建议
   - 行动指南

🎯 我们的目标

通过本次会议，我们希望能够：
- 明确发展方向
- 凝聚共识力量
- 促进合作共赢
- 推动创新发展

⏰ 时间安排

会议将持续约${meetingData.duration || '4'}小时，请大家合理安排时间，充分利用这次学习和交流的机会。

最后，预祝本次会议圆满成功！感谢各位的大力支持和参与！

谢谢大家！`
  }

  private createMockPoster(meetingData: MeetingData): string {
    return `🎨 ${meetingData.title} - 海报设计方案

设计风格：现代科技感 + 专业商务风
主色调：蓝色渐变 + 金色点缀
核心元素：
- 会议主题大标题设计
- 时间地点信息清晰展示
- 精美背景图案和装饰
- 二维码扫码了解详情
- 主办方logo和品牌元素

设计亮点：
✅ 视觉层次清晰，信息传达准确
✅ 色彩搭配和谐，美观大方
✅ 现代感强，符合当前审美
✅ 品牌识别度高，专业可靠

海报规格：A3尺寸（竖版）
使用场景：线上宣传、线下张贴
建议用途：微信公众号、官网banner、会议现场

✨ 立即下载高清版本，开启您的会议宣传！`
  }

  private createMockGifts(meetingData: MeetingData): string {
    const attendees = parseInt(meetingData.attendees) || 100
    const budget = meetingData.budget || '中等'

    return `🎁 ${meetingData.title} - 伴手礼推荐方案

基于${attendees}人规模和${budget}预算，为您量身定制：

💼 商务礼品系列（推荐）：
• 高级真皮笔记本 + 签字笔套装 - ¥38/份
• 不锈钢保温杯 + 咖啡礼盒 - ¥45/份
• 多功能充电宝 + 数据线 - ¥52/份

🎨 创意礼品系列：
• 定制帆布托特包 - ¥28/份
• 精美台历 + 书签套装 - ¥18/份
• 香薰蜡烛 + 点香器 - ¥35/份

🛍️ 食品礼品系列：
• 高端茶叶礼盒 - ¥48/份
• 进口巧克力礼盒 - ¥32/份
• 精品坚果礼包 - ¥25/份

📊 预算分析：
• 礼品总成本：¥${(attendees * 35).toLocaleString()}
• 包装设计费：¥${Math.floor(attendees * 3)}
• 物流运输费：¥${Math.floor(attendees * 5)}
• 总预算控制：¥${(attendees * 43).toLocaleString()}

🎯 推荐理由：
1. 实用性强，参会者喜欢
2. 品牌传播效果明显
3. 成本控制合理
4. 包装精美有档次

💡 采购建议：
- 选择正规供应商确保品质
- 提前批量采购获得优惠
- 考虑环保材料符合趋势
- 准备备用礼品以防缺货`
  }
}

// 导出单例实例
export const aiService = new AIService()
export default aiService


