# PromptSpace

<div align="center">

![PromptSpace Logo](https://img.shields.io/badge/PromptSpace-提示词工程平台-blue?style=for-the-badge)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![GLM-4](https://img.shields.io/badge/GLM--4-智谱AI-orange?style=flat-square)](https://open.bigmodel.cn/)

**一个完整的提示词工程学习和开发平台**

[在线演示](#) | [功能特性](#功能特性) | [快速开始](#快速开始) | [文档](#文档)

</div>

---

## 📖 项目简介

**PromptSpace** 是基于智谱 GLM-4 系列大模型打造的一站式提示词工程学习和开发平台。通过四大核心模块，为用户提供从入门到专业的完整学习路径和开发工具链。

### 为什么选择 PromptSpace？

- 🎮 **游戏化学习** - 通过 15 个精心设计的关卡，在赛博朋克世界中掌握提示词技巧
- 📚 **系统化教学** - 4 大学习模块、13 个章节，从零基础到框架方法论
- 🛠️ **专业开发工具** - IDE 级别的提示词开发环境，支持测试、优化、批量处理
- 🌐 **社区资源** - 提示词广场，发现、分享、复用优质提示词
- 🔥 **实时 API 集成** - 直接调用 GLM-4.5 系列模型，真实场景学习

---

## 🎯 四大核心模块

### 1. PromptQuest（提示词冒险）🎮

在赛博朋克风格的游戏世界中学习提示词工程。

**特性**：
- 15 个游戏关卡，3 大章节
- 实时 AI 验证，即时反馈
- 技能成长系统，进度持久化
- 赛博朋克视觉设计

**学习内容**：
- 基础提示技巧
- 角色扮演与上下文控制
- 格式约束与输出控制
- 复杂任务拆解

### 2. PromptGround（提示词广场）📚

社区驱动的提示词资源库。

**特性**：
- 按分类浏览（文本/图像/视频/多模态）
- 标签检索和全文搜索
- 点赞、收藏、分享
- 一键复制或在 Studio 中打开
- 创建和管理个人提示词库

**预置内容**：
- 5 个精选提示词模板
- 涵盖常见应用场景
- 持续更新和扩展

### 3. PromptStudio（开发工作室）🛠️

专业级提示词开发环境。

**特性**：
- 提示词编辑器（支持 `{{变量}}` 占位符）
- 12 个 GLM 模型选择（glm-4.5, glm-4.5-air, glm-4.5-flash...）
- 完整的模型参数配置（Temperature, Top-P, Thinking 模式等）
- 实时测试运行（流式输出）
- 批量处理（CSV/JSON 文件支持）
- 执行历史记录（最近 50 条）

**工作流**：
1. 编写提示词（支持占位符）
2. 配置模型参数
3. 单个测试或批量处理
4. 查看历史和分析结果
5. 保存为提示词模板

### 4. PromptLearning（系统学习）🎓

结构化的提示词工程学习路径。

**学习模块**：
1. **提示词工程基础** - 定义、方法论、应用场景
2. **核心提示技巧** - Zero-shot, Few-shot 技术
3. **链式思考（CoT）** - 推理技巧和最佳实践
4. **提示词框架** - LangGPT, CRISPE, CO-STAR, ICIO

**特性**：
- 13 个学习章节，Markdown 格式内容
- 9 个交互式示例
- 实时 API 测试
- 学习进度追踪（完成率、学习时长）

---

## 🚀 快速开始

### 前置要求

- Node.js 18+
- npm 或 yarn
- 智谱 AI API Key（[获取地址](https://open.bigmodel.cn/)）

### 安装

```bash
# 克隆项目
git clone https://github.com/your-username/PromptSpace.git
cd PromptSpace

# 进入客户端目录
cd client

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:5173` 即可使用。

### 配置 API Key

1. 点击右上角设置图标
2. 输入您的智谱 AI API Key
3. 选择默认模型和参数
4. 保存配置

---

## 🏗️ 技术架构

### 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite
- **路由**: React Router DOM v6
- **状态管理**: Zustand (with persistence)
- **样式**: Tailwind CSS
- **动画**: Framer Motion + GSAP
- **Markdown**: react-markdown
- **AI 集成**: 智谱 GLM-4 系列 API

### 项目结构

```
PromptSpace/
├── client/                    # 前端应用
│   ├── src/
│   │   ├── pages/            # 页面组件
│   │   ├── components/       # 可复用组件
│   │   ├── store/            # Zustand 状态管理
│   │   ├── types/            # TypeScript 类型
│   │   ├── services/         # API 服务
│   │   ├── data/             # 静态数据
│   │   └── utils/            # 工具函数
│   └── package.json
├── PE_Learning/              # 学习内容来源
├── CLAUDE.md                 # 开发指南
└── README.md                 # 项目文档
```

### 核心特性

- **模块化设计** - 四个独立但集成的模块
- **状态持久化** - localStorage 保存用户进度
- **实时 API** - 流式输出，即时反馈
- **响应式设计** - 适配各种屏幕尺寸
- **暗黑主题** - 赛博朋克视觉风格
- **类型安全** - 完整的 TypeScript 类型定义

---

## 📚 功能详解

### 提示词占位符系统

在 Studio 和 Learning 模块中，支持使用 `{{变量名}}` 语法定义占位符：

```
# Role: {{角色名称}}

## Background:
{{背景信息}}

## Task:
根据{{输入数据}}，生成{{输出类型}}
```

系统会自动：
- 检测占位符
- 生成输入表单
- 验证必填项
- 替换变量值

### GLM 模型支持

支持智谱 AI 全系列 GLM-4 模型：

| 模型 | 特点 | 适用场景 |
|------|------|---------|
| glm-4.5 | 最强性能，支持 Thinking | 复杂推理任务 |
| glm-4.5-air | 性能与速度平衡 | 通用场景 |
| glm-4.5-flash | 极速响应 | 实时交互 |
| glm-z1-air | 推理增强 | 数学、逻辑 |
| glm-4-plus | 增强版 | 高质量生成 |
| glm-4 | 经典版本 | 标准任务 |

### 批量处理

支持通过 CSV/JSON 文件批量执行提示词：

**CSV 格式**：
```csv
变量1,变量2,变量3
值1,值2,值3
值4,值5,值6
```

**JSON 格式**：
```json
[
  {"变量1": "值1", "变量2": "值2"},
  {"变量1": "值3", "变量2": "值4"}
]
```

**功能**：
- 并发控制（最多 3 个同时执行）
- 实时进度显示
- 成功/失败统计
- 结果导出为 CSV

---

## 🎨 设计理念

### 视觉设计

- **赛博朋克风格** - 霓虹色、扫描线效果、玻璃态
- **深色主题** - 护眼且专业
- **渐变配色** - 每个模块独特的渐变色
  - Quest: 青色→蓝色
  - Ground: 紫色→粉色
  - Studio: 橙色→红色
  - Learning: 绿色→青色

### 交互设计

- **即时反馈** - 所有操作都有视觉反馈
- **流式输出** - AI 响应实时显示
- **进度追踪** - 清晰的完成状态指示
- **动画过渡** - 流畅的页面切换
- **响应式** - 适配桌面和移动端

---

## 🛣️ Roadmap

### v1.0（当前版本）✅
- [x] 四大核心模块
- [x] GLM-4 系列全面支持
- [x] 基础学习内容
- [x] 提示词管理
- [x] 批量处理功能

### v1.1（计划中）🚧
- [ ] 测试评估系统（15 题挑战）
- [ ] 学习证书系统
- [ ] 提示词版本控制
- [ ] 团队协作功能
- [ ] API 使用统计

### v1.2（规划中）📋
- [ ] 提示词市场（付费/免费）
- [ ] AI 辅助优化建议
- [ ] 多语言支持
- [ ] 移动端 App
- [ ] 插件系统

### 未来展望 🔮
- 企业版本（私有化部署）
- 提示词工程认证体系
- 行业解决方案库
- 开发者生态建设

---

## 📊 使用场景

### 个人学习者
- 从零开始学习提示词工程
- 通过游戏化方式快速入门
- 系统掌握理论和实践

### 开发者
- 开发和测试提示词
- 批量处理数据
- 集成到自己的项目

### 企业团队
- 构建提示词知识库
- 团队协作和分享
- 统一的提示词标准

### 教育机构
- 教学辅助工具
- 学生练习平台
- 评估和认证

---

## 🤝 贡献指南

欢迎贡献代码、提出建议或报告问题！

### 如何贡献

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

### 开发指南

详见 [CLAUDE.md](./CLAUDE.md) 文件。

---

## 📄 开源协议

本项目采用 MIT 协议开源。详见 [LICENSE](./LICENSE) 文件。

---

## 🙏 致谢

- [智谱 AI](https://www.zhipuai.cn/) - 提供强大的 GLM-4 系列大模型
- [React](https://reactjs.org/) - 前端框架
- [Tailwind CSS](https://tailwindcss.com/) - 样式框架
- [GSAP](https://greensock.com/gsap/) - 动画库
- 所有贡献者和使用者

---

## 📧 联系方式

- **项目仓库**: [GitHub](https://github.com/your-username/PromptSpace)
- **问题反馈**: [Issues](https://github.com/your-username/PromptSpace/issues)
- **邮箱**: your-email@example.com

---

<div align="center">

**PromptSpace** - 让 AI 交互更简单、更专业

Made with ❤️ by PromptSpace Team

Powered by 智谱 GLM-4

</div>
