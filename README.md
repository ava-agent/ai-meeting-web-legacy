# 一站式会议助手 | AI Meeting Planner

> AI 驱动的会议策划平台 —— 输入会议信息，一键生成议程、演讲稿、海报、伴手礼方案。

> 维护状态：本仓库保留早期 React/Vite UI 原型，AI 服务仍为 Mock，不对应当前生产部署。现行产品仓库为 [ava-agent/meeting-agent](https://github.com/ava-agent/meeting-agent)，线上地址为 [meeting.rxcloud.group](https://meeting.rxcloud.group)。

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

## 快速开始

```bash
npm install
npm run dev        # 启动开发服务器 → http://localhost:3000
```

```bash
npm run build      # TypeScript 类型检查 + 生产构建
npm run preview    # 预览生产构建
npm run lint       # ESLint 检查（零警告）
npm test           # TypeScript no-emit 检查
```

## 功能概览

| 功能 | 说明 |
|------|------|
| **会议策划器** | 4 步向导式流程：基本信息 → 详细配置 → AI 生成 → 预览导出 |
| **AI 内容生成** | 自动生成会议议程、演讲稿、宣传海报设计方案、伴手礼推荐 |
| **模板库** | 企业会议、教育培训、产品发布会、社交活动等分类模板 |
| **用户中心** | 项目管理、使用统计、快速操作入口 |

## 技术架构

```
React 18 + TypeScript ─── Vite 5 (构建) ─── Tailwind CSS 3 (样式)
       │                                            │
  React Router 6                          自定义设计系统
   (客户端路由)                     (primary/secondary/accent 色阶
                                     + 自定义动画 & 阴影)
       │
  services/aiService.ts
   (AI 服务层，当前为 Mock 实现)
```

**页面路由：** `/` 首页 · `/planner` 会议策划 · `/templates` 模板库 · `/dashboard` 控制台 · `/login` 登录 · `/register` 注册

## Roadmap

- [ ] 集成真实 AI API（替换 Mock 服务层）
- [ ] 用户认证系统
- [ ] 数据持久化
- [ ] 支付功能
- [ ] 移动端适配优化
- [ ] 多语言支持（i18n）

## License

MIT
