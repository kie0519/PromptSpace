# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

此文件为 Claude Code (claude.ai/code) 在此代码库中工作时提供指导。

## 项目概览

**PromptSpace** 是一个完整的提示词工程学习和开发平台，包含四大核心模块：

1. **PromptQuest（提示词冒险）**: 游戏化学习模块，通过15个精心设计的关卡学习提示词工程技巧
2. **PromptGround（提示词广场）**: 提示词库管理模块，浏览、收藏、分享优质提示词
3. **PromptStudio（开发工作室）**: 专业提示词开发环境，支持编辑、测试、优化和批量处理
4. **PromptLearning（系统学习）**: 结构化的提示词工程学习路径，从基础到高级掌握核心技巧

## 架构设计

### 技术栈
- **前端框架**: React 19 + TypeScript + Vite
- **路由**: React Router DOM v6
- **状态管理**: Zustand with persistence
- **样式**: Tailwind CSS
- **动画**: Framer Motion + GSAP
- **AI 集成**: GLM-4 API (智谱 AI) 支持流式输出
- **图标**: Lucide React

### 项目结构

```
client/src/
├── pages/                    # 页面组件
│   ├── Landing.tsx          # 首页落地页（GSAP 动画）
│   ├── PromptQuest.tsx      # 游戏模块主页
│   ├── PromptGround.tsx     # 提示词广场主页
│   ├── PromptStudio.tsx     # 开发工作室主页
│   └── PromptLearning.tsx   # 系统学习主页
├── components/              # 可复用组件
│   ├── Sidebar.tsx          # 侧边栏导航（可折叠）
│   ├── GameView.tsx         # 游戏界面
│   ├── LevelSelect.tsx      # 关卡选择
│   ├── SettingsModal.tsx    # API 设置
│   ├── PromptCard.tsx       # 提示词卡片
│   ├── PromptDetail.tsx     # 提示词详情（含Studio集成）
│   ├── CreatePromptModal.tsx # 创建提示词
│   └── studio/              # Studio 专用组件
│       ├── PromptEditor.tsx # 提示词编辑器（占位符检测）
│       ├── ModelConfig.tsx  # 模型参数配置
│       ├── TestPanel.tsx    # 测试运行面板
│       ├── BatchPanel.tsx   # 批量处理面板
│       └── HistoryPanel.tsx # 执行历史面板
├── store/                   # Zustand 状态管理
│   ├── gameStore.ts         # 游戏进度
│   ├── promptStore.ts       # 提示词数据
│   ├── studioStore.ts       # Studio 状态
│   ├── learningStore.ts     # Learning 状态
│   └── settingsStore.ts     # API 配置
├── types/                   # TypeScript 类型
│   ├── game.ts              # 游戏相关类型
│   ├── prompt.ts            # 提示词相关类型
│   ├── studio.ts            # Studio 相关类型
│   └── learning.ts          # Learning 相关类型
├── services/                # 业务逻辑
│   ├── dialogEngine.ts      # GLM API 集成（Quest用）
│   └── glmService.ts        # GLM API 服务类（Studio用，新增）
├── hooks/                   # 自定义 Hooks
│   └── useSidebar.ts        # 侧边栏状态管理
├── data/                    # 静态数据
│   ├── levels.ts            # 关卡定义
│   └── learningContent.ts   # 学习内容数据
├── utils/                   # 工具函数
│   └── validators.ts        # 关卡验证器
├── App.tsx                  # 路由配置
└── main.tsx                 # 应用入口
```

### 核心架构模式

#### 1. 多页面路由架构
```typescript
// App.tsx 路由配置
<Routes>
  <Route path="/" element={<Landing />} />        // 首页
  <Route path="/quest" element={<PromptQuest />} /> // 游戏
  <Route path="/ground" element={<PromptGround />} /> // 广场
  <Route path="/studio" element={<PromptStudio />} /> // Studio
</Routes>
```

#### 2. 模块化状态管理
- **gameStore**: 管理 PromptQuest 游戏进度、关卡状态、技能点
- **promptStore**: 管理 PromptGround 提示词库、过滤、搜索
- **studioStore**: 管理 PromptStudio 提示词编辑、执行历史、批处理任务
- **learningStore**: 管理 PromptLearning 学习进度、测试会话、学习时长
- **settingsStore**: 管理全局 API 配置（嵌套在 `settings` 对象中）
- **useSidebarStore**: 管理全局侧边栏折叠状态

#### 3. 组件复用模式
- 模态框组件：PromptDetail、CreatePromptModal、SettingsModal
- 卡片组件：PromptCard (用于提示词展示)
- 游戏组件：GameView、LevelSelect (独立于 PromptQuest)
- Studio 组件：PromptEditor、ModelConfig、TestPanel、BatchPanel、HistoryPanel
- 全局组件：Sidebar（所有模块页面共享）

#### 4. 模块间集成
- **Ground → Studio**: PromptDetail 中的"在 Studio 中打开"按钮使用 sessionStorage 传递数据
- **Sidebar 状态同步**: useSidebarStore 实现全局折叠状态共享，页面通过 `ml-16` 或 `ml-64` 响应

## 开发命令

所有命令需要在 `client/` 目录下执行：

### 运行开发服务器
```bash
cd client
npm run dev
```
开发服务器会在 `http://localhost:5173` 启动

### 构建生产版本
```bash
cd client
npm run build
```
- 先执行 TypeScript 编译检查 (`tsc -b`)
- 然后使用 Vite 构建
- 输出到 `client/dist/`

### 预览生产构建
```bash
cd client
npm run preview
```
在本地预览生产构建结果

### 代码检查
```bash
cd client
npm run lint
```
运行 ESLint 检查代码质量

## 模块详解

### 1. Landing（首页落地页）

**文件**: `pages/Landing.tsx`

**特性**:
- 使用 GSAP 实现炫酷的滚动动画
- 粒子背景效果
- 3D 卡片悬停效果
- 响应式设计

**动画效果**:
- Hero 标题从下向上淡入
- 卡片滚动触发 3D 旋转动画
- 背景粒子浮动动画

**关键代码**:
```typescript
gsap.from('.hero-title', {
  y: 100,
  opacity: 0,
  duration: 1.2,
  ease: 'power4.out',
});
```

### 2. PromptQuest（游戏模块）

**文件**: `pages/PromptQuest.tsx`

**核心功能**:
- 15 个游戏关卡，3 个章节
- 实时 AI 验证
- 技能成长系统
- 进度持久化

**数据流**:
```
用户输入 → dialogEngine → GLM API → 验证器 → 更新进度
```

**关键文件**:
- `data/levels.ts`: 关卡定义和章节信息
- `utils/validators.ts`: 15 个验证器函数
- `services/dialogEngine.ts`: GLM API 集成
- `store/gameStore.ts`: 游戏状态管理

### 3. PromptGround（提示词广场）

**文件**: `pages/PromptGround.tsx`

**核心功能**:
- 提示词浏览和搜索
- 分类过滤（文本/图像/视频/多模态）
- 标签系统
- 创建和管理提示词
- 点赞和查看统计

**组件层次**:
```
PromptGround
├── FilterBar（搜索和过滤）
├── PromptCard（卡片展示）
├── PromptDetail（详情模态框）
└── CreatePromptModal（创建模态框）
```

**数据模型** (`types/prompt.ts`):
```typescript
interface Prompt {
  id: string;
  title: string;
  content: string;
  category: 'text' | 'image' | 'video' | 'multimodal';
  tags: string[];
  likes: number;
  views: number;
  modelParams?: {...};
}
```

**状态管理** (`store/promptStore.ts`):
- 提示词列表
- 过滤和排序
- CRUD 操作
- 本地持久化

### 4. PromptStudio（开发工作室）

**文件**: `pages/PromptStudio.tsx`

**核心功能**:
- 提示词编写（支持 `{{变量名}}` 占位符语法）
- 模型参数配置（12个 GLM 模型）
- 测试运行（流式输出、Thinking 模式）
- 批量处理（CSV/JSON 文件支持）
- 执行历史（最近50条记录）

**布局结构**:
```
PromptStudio (50-50 分屏)
├── 左侧 (50%)
│   └── PromptEditor (编辑器)
└── 右侧 (50%)
    ├── 上方 (30%): ModelConfig
    └── 下方 (70%): 标签页
        ├── TestPanel
        ├── BatchPanel
        └── HistoryPanel
```

**占位符系统**:
- 语法：`{{变量名}}`
- 自动检测：使用正则 `/\{\{(\w+)\}\}/g` 提取
- 自动生成输入表单
- 验证和替换：`GLMService.validatePlaceholders()` 和 `replacePlaceholders()`

**批处理流程**:
1. 上传 CSV/JSON 文件
2. 解析为 `BatchDataItem[]` 数组
3. 并发执行（最多同时3个）
4. 实时更新进度
5. 导出结果为 CSV

**GLM API 集成** (`services/glmService.ts`):
- 支持流式和非流式输出
- Thinking 模式（仅 GLM-4.5+ 模型）
- SSE (Server-Sent Events) 处理
- Token 使用统计（需要转换字段名：`prompt_tokens` → `promptTokens`）

**模型参数**:
- **model**: glm-4.5, glm-4.5-air, glm-4.5-flash, glm-z1-air 等12个模型
- **temperature**: 0.0-1.0 (默认0.6)
- **topP**: 0.0-1.0 (默认0.95)
- **maxTokens**: 128-98304
- **thinking**: true/false (仅 GLM-4.5+)
- **stream**: true/false
- **doSample**: true/false
- **responseFormat**: text/json_object

**快速预设**:
- 精确模式: temp=0.3, topP=0.85
- 平衡模式: temp=0.6, topP=0.95
- 创意模式: temp=0.9, topP=0.95
- 贪婪模式: temp=0.0, topP=1.0, doSample=false

### 5. PromptLearning（系统学习）

**文件**: `pages/PromptLearning.tsx`

**核心功能**:
- 4大学习模块，13个学习章节
- 9个交互式示例（Zero-shot, Few-shot, CoT, 4大框架）
- 实时 API 测试和练习
- 学习进度追踪和时长统计

**学习模块**:
1. **提示词工程基础** - 定义、方法论、应用场景
2. **核心提示技巧** - Zero-shot, Few-shot
3. **链式思考（CoT）** - 推理技巧和最佳实践
4. **提示词框架** - LangGPT, CRISPE, CO-STAR, ICIO

**布局结构**:
```
PromptLearning (50-50 分屏)
├── 左侧 (50%)
│   └── Markdown 内容展示（标签页切换章节）
└── 右侧 (50%)
    ├── 交互式示例选择器
    ├── 提示词编辑器
    ├── 运行按钮
    └── AI 输出显示
```

**学习内容来源**:
- 基于 PE_Learning 项目的教学内容
- 9个预置提示词示例（`data/learningContent.ts`）
- Markdown 格式的理论知识
- 实时 GLM API 集成测试

**进度追踪**:
- 完成的模块/章节/示例
- 累计学习时长（分钟）
- 测试会话记录
- localStorage 持久化

**技术特点**:
- React Markdown 渲染
- 50-50 分屏教学布局
- 实时流式 API 响应
- 自动记录学习进度

## 重要实现细节

### API 集成

#### Quest 模块 (dialogEngine.ts)
- **端点**: `https://open.bigmodel.cn/api/paas/v4/chat/completions`
- **认证**: Bearer token via `Authorization` 头
- **流式输出**: Server-Sent Events (SSE)
- **系统提示词**: "你是一个AI助手Echo。"
- **访问 API Key**: `useSettingsStore().settings.apiKey`

#### Studio 模块 (glmService.ts)
- **端点**: 同上
- **认证**: 通过构造函数传入 apiKey
- **流式和非流式**: 支持两种模式
- **Thinking 模式**: 通过 `thinking_content` delta 获取思考过程
- **Token 字段转换**: API 返回 `prompt_tokens`，需转换为 `promptTokens`
- **访问方式**:
```typescript
const { settings } = useSettingsStore();
const glmService = new GLMService(settings.apiKey);
```

### 提示词数据存储
- **存储键**: `promptspace-prompts`
- **初始数据**: 5 个预置提示词模板
- **持久化**: localStorage（仅存储用户数据）
- **过滤逻辑**: 支持分类、标签、搜索词、排序

### 动画系统
**GSAP 动画** (Landing Page):
- ScrollTrigger 插件用于滚动动画
- 3D 变换和透视效果
- 粒子系统动画

**Framer Motion** (全局):
- 页面过渡动画
- 组件进入/退出动画
- 手势交互

### 样式规范
- 深色主题：`bg-[#0a0a0f]` 主背景
- 渐变色：
  - Quest: `from-cyan-500 to-blue-600`
  - Ground: `from-purple-500 to-pink-600`
  - Studio: `from-orange-500 to-red-600`
- 赛博朋克风格：扫描线效果、霓虹色、玻璃态

## 关键文件

### 页面组件
- `pages/Landing.tsx`: 首页落地页，GSAP 动画
- `pages/PromptQuest.tsx`: 游戏模块入口
- `pages/PromptGround.tsx`: 提示词广场主页
- `pages/PromptStudio.tsx`: 开发工作室主页（50-50分屏布局）

### 业务组件
- `components/Sidebar.tsx`: 全局侧边栏（可折叠）
- `components/PromptCard.tsx`: 提示词卡片（复用性高）
- `components/PromptDetail.tsx`: 提示词详情模态框（含Studio集成按钮）
- `components/CreatePromptModal.tsx`: 创建提示词表单
- `components/GameView.tsx`: 游戏界面
- `components/LevelSelect.tsx`: 关卡选择
- `components/studio/PromptEditor.tsx`: 提示词编辑器（占位符检测）
- `components/studio/ModelConfig.tsx`: 模型参数配置面板
- `components/studio/TestPanel.tsx`: 测试运行面板（流式输出）
- `components/studio/BatchPanel.tsx`: 批量处理面板（CSV/JSON）
- `components/studio/HistoryPanel.tsx`: 执行历史面板（最近50条）

### 状态管理
- `store/gameStore.ts`: 游戏进度
- `store/promptStore.ts`: 提示词库
- `store/studioStore.ts`: Studio状态（提示词编辑、执行历史、批处理）
- `store/settingsStore.ts`: API 配置（注意：API key 在 settings 对象中）
- `hooks/useSidebar.ts`: 侧边栏折叠状态

### 类型定义
- `types/game.ts`: 游戏相关类型
- `types/prompt.ts`: 提示词相关类型
- `types/studio.ts`: Studio相关类型（GLMModel、ExecutionResult、BatchJob等）

### 核心逻辑
- `services/dialogEngine.ts`: GLM API 集成（Quest用）
- `services/glmService.ts`: GLM API 服务类（Studio用，支持流式/非流式）
- `utils/validators.ts`: 15 个关卡验证器
- `data/levels.ts`: 关卡数据定义

## 常见任务

### 添加新的提示词
在 `store/promptStore.ts` 的 `initialPrompts` 数组中添加：
```typescript
{
  id: 'unique_id',
  title: '提示词标题',
  content: '提示词内容',
  category: 'text',
  tags: ['标签1', '标签2'],
  // ...
}
```

### 添加新的游戏关卡
1. 在 `data/levels.ts` 中定义关卡配置
2. 在 `utils/validators.ts` 中创建验证器函数
3. 注册验证器到 `validators` 对象

### 修改首页动画
编辑 `pages/Landing.tsx` 中的 GSAP 配置：
```typescript
gsap.from('.element', {
  // 动画属性
});
```

### 自定义主题色
修改 Tailwind 配置或直接在组件中使用渐变：
```typescript
className="bg-gradient-to-r from-[color1] to-[color2]"
```

### 从 PromptGround 集成新提示词到 Studio
如果需要为其他组件添加"在 Studio 中打开"功能：
1. 添加导航逻辑：
```typescript
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
const handleOpenInStudio = () => {
  sessionStorage.setItem('promptToLoad', JSON.stringify(prompt));
  navigate('/studio');
};
```
2. PromptStudio 会在 `useEffect` 中自动检测并加载 sessionStorage 中的数据

### 访问 GLM API
**Quest 模块**:
```typescript
import { dialogEngine } from '../services/dialogEngine';
const { settings } = useSettingsStore();
// dialogEngine 内部直接访问 settingsStore
```

**Studio 模块**:
```typescript
import { GLMService } from '../services/glmService';
const { settings } = useSettingsStore();
const glmService = new GLMService(settings.apiKey);

// 流式输出
await glmService.executeStream(prompt, config, {
  onThinking: (content) => { /* ... */ },
  onContent: (content) => { /* ... */ },
  onComplete: (fullContent, thinkingContent) => { /* ... */ },
  onError: (error) => { /* ... */ }
});

// 非流式输出
const result = await glmService.execute(prompt, config);
// 记得转换 token 字段：
tokenUsage: {
  promptTokens: result.usage.prompt_tokens,
  completionTokens: result.usage.completion_tokens,
  totalTokens: result.usage.total_tokens,
}
```

## 数据持久化

### localStorage 键值
- `promptquest-storage`: 游戏进度 (gameStore)
- `promptquest-settings`: API 配置 (settingsStore)
- `promptspace-prompts`: 提示词库 (promptStore - 仅持久化用户创建的)
- `promptstudio-storage`: Studio 保存的提示词和默认配置 (studioStore - 部分持久化)
- `promptlearning-storage`: Learning 学习进度和测试记录 (learningStore)

**注意**: studioStore 使用 `partialize` 选项，仅持久化 `savedPrompts` 和 `defaultModelConfig`，不持久化 `currentPrompt`、`executionHistory` 和 `batchJobs`

### 数据结构
所有 Zustand store 都使用 `persist` 中间件自动持久化到 localStorage

### settingsStore API Key 访问
**重要**: API key 嵌套在 `settings` 对象中，访问方式：
```typescript
const { settings } = useSettingsStore();
const apiKey = settings.apiKey;  // ✓ 正确

// 错误写法：
const { apiKey } = useSettingsStore();  // ✗ undefined
```

## 路由配置

### 路由表
| 路径 | 组件 | 说明 |
|------|------|------|
| `/` | Landing | 首页落地页 |
| `/quest` | PromptQuest | 游戏模块 |
| `/ground` | PromptGround | 提示词广场 |
| `/studio` | PromptStudio | 开发工作室 |
| `/learning` | PromptLearning | 系统学习 |

### 导航方式
```typescript
import { useNavigate } from 'react-router-dom';
const navigate = useNavigate();
navigate('/ground'); // 跳转到广场
```

## 注意事项

### 架构约束
- 无后端/服务器组件 - 纯客户端 React 应用
- API 调用从浏览器直接发送到 GLM API
- API key 存储在 localStorage（对生产环境不安全，但对教育平台可接受）
- 提示词数据仅存储在客户端
- 项目使用 Windows 路径（在 Windows 环境下开发）

### 常见陷阱

#### 1. settingsStore API Key 访问
❌ **错误**:
```typescript
const { apiKey } = useSettingsStore(); // undefined!
```

✅ **正确**:
```typescript
const { settings } = useSettingsStore();
const apiKey = settings.apiKey;
```

#### 2. GLM API Token 字段转换
API 返回的字段名与 TypeScript 类型不匹配，需要手动转换：
```typescript
// API 返回: { prompt_tokens, completion_tokens, total_tokens }
// 需要转换为: { promptTokens, completionTokens, totalTokens }
tokenUsage: {
  promptTokens: result.usage.prompt_tokens,
  completionTokens: result.usage.completion_tokens,
  totalTokens: result.usage.total_tokens,
}
```

#### 3. Sidebar 折叠状态同步
所有使用 Sidebar 的页面必须响应折叠状态：
```typescript
const { collapsed } = useSidebarStore();
// 使用条件 className
<div className={`${collapsed ? 'ml-16' : 'ml-64'}`}>
```

#### 4. Studio 占位符语法
- 仅支持字母、数字、下划线：`{{variable_name_123}}`
- 不支持空格、特殊字符：`{{user name}}` ❌
- 自动提取使用正则：`/\{\{(\w+)\}\}/g`

#### 5. 批处理并发控制
批处理使用固定并发数（3），不支持动态调整。如需修改，编辑 `BatchPanel.tsx` 中的 `concurrency` 常量。

#### 6. 模态框组件 Props
`SettingsModal` 需要 `isOpen` 和 `onClose` 两个 props：
```typescript
<SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
```

### 依赖说明
- **React Router DOM**: v6 语法，使用 `useNavigate()` 而非旧的 `useHistory()`
- **GSAP**: 仅用于 Landing 页面的滚动动画
- **Framer Motion**: 用于全局页面过渡和组件动画
- **Zustand**: 所有状态管理，配合 `persist` 中间件使用

## Git 工作流

### 仓库信息
- **远程仓库**: https://github.com/kie0519/PromptSpace.git
- **主分支**: main
- **开发环境**: Windows（注意路径格式）

### 常用 Git 命令
```bash
# 查看状态
git status

# 提交更改
git add .
git commit -m "描述更改"

# 推送到远程
git push origin main

# 拉取最新代码
git pull origin main
```

### 提交规范
- 使用清晰的中文或英文描述更改
- 对于重大功能更新，说明具体模块和功能点
- 避免提交 `node_modules/` 和 `dist/` 目录（已在 .gitignore 中配置）
