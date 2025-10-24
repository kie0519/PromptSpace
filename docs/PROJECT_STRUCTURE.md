# PromptSpace 项目结构说明

> **提示词工程学习与开发平台 - 模块化架构设计**

---

## 📁 当前项目结构

```
PromptSpace/
├── client/                    # 前端应用（React + Vite）
│   ├── public/
│   │   └── favicon.ico        # 网站图标
│   ├── src/
│   │   ├── components/        # React组件
│   │   │   ├── LevelSelect.tsx
│   │   │   └── GameView.tsx
│   │   ├── data/
│   │   │   └── levels.ts      # PromptQuest 关卡数据（15关）
│   │   ├── utils/
│   │   │   └── validators.ts  # PromptQuest 验证器（15个）
│   │   ├── services/
│   │   │   └── dialogEngine.ts
│   │   ├── store/
│   │   │   └── gameStore.ts   # Zustand 状态管理
│   │   ├── types/
│   │   │   └── game.ts        # TypeScript 类型定义
│   │   ├── App.tsx            # 主应用组件
│   │   ├── main.tsx           # 应用入口
│   │   └── index.css          # 全局样式
│   ├── index.html             # HTML入口（PromptSpace配置）
│   ├── package.json
│   └── vite.config.ts
│
├── docs/                      # 项目文档
│   ├── GAME_REDESIGN.md       # PromptQuest 设计方案
│   ├── LEVEL_DESIGN_V2.md     # 15关详细设计
│   ├── UPGRADE_GUIDE.md       # 升级指南
│   ├── QUICK_START.md         # 快速开始
│   ├── SUMMARY.md             # 项目总结
│   └── README_REDESIGN.md     # 文档导航
│
├── icon.ico                   # 原始图标文件
├── CLAUDE.md                  # Claude Code 开发指南
└── PROJECT_STRUCTURE.md       # 本文档

```

---

## 🎯 当前已完成模块

### 1. PromptQuest - 提示词工程游戏（✅ 已完成）

**位置**: `client/src/`

**功能**:
- 15关提示词工程学习游戏
- 3章递进式难度设计
- 9个成就徽章系统
- 实时验证反馈
- 经验值和技能点系统

**核心文件**:
- `data/levels.ts` - 15关配置
- `utils/validators.ts` - 15个验证器
- `components/LevelSelect.tsx` - 关卡选择界面
- `components/GameView.tsx` - 游戏界面
- `store/gameStore.ts` - 游戏状态管理

---

## 🚀 未来模块规划

### 2. 提示词开发优化模块（待开发）

**建议位置**: `client/src/modules/prompt-optimizer/`

**功能设想**:
- 提示词质量评估
- 自动优化建议
- A/B测试对比
- 性能分析报告

**建议文件结构**:
```
src/modules/prompt-optimizer/
├── components/
│   ├── PromptEditor.tsx
│   ├── OptimizationPanel.tsx
│   └── PerformanceChart.tsx
├── services/
│   ├── optimizer.ts
│   └── analyzer.ts
├── types/
│   └── optimizer.ts
└── index.ts
```

---

### 3. 提示词卡片模块（待开发）

**建议位置**: `client/src/modules/prompt-cards/`

**功能设想**:
- 提示词模板库
- 分类浏览（任务类型、行业领域）
- 收藏和标签系统
- 社区分享功能

**建议文件结构**:
```
src/modules/prompt-cards/
├── components/
│   ├── CardGallery.tsx
│   ├── CardDetail.tsx
│   ├── CardEditor.tsx
│   └── CategoryFilter.tsx
├── data/
│   └── card-templates.ts
├── types/
│   └── card.ts
└── index.ts
```

---

## 🏗️ 模块化开发建议

### 路由结构设计

当前是单页应用（PromptQuest），建议引入路由：

```typescript
// 未来的路由结构
/                        -> 首页（模块导航）
/promptquest            -> PromptQuest 游戏
/optimizer              -> 提示词优化工具
/cards                  -> 提示词卡片库
/playground             -> 提示词测试场
/learn                  -> 学习资源中心
```

**推荐使用**: `react-router-dom`

---

### 共享组件库

**建议位置**: `client/src/shared/`

```
src/shared/
├── components/        # 共享UI组件
│   ├── Button.tsx
│   ├── Modal.tsx
│   ├── Card.tsx
│   └── Layout.tsx
├── hooks/            # 共享Hooks
│   ├── useLocalStorage.ts
│   └── useDebounce.ts
├── utils/            # 工具函数
│   └── common.ts
└── styles/           # 共享样式
    └── theme.ts
```

---

### 状态管理扩展

当前使用 Zustand，建议按模块划分：

```typescript
// src/store/index.ts
import { create } from 'zustand';
import { gameStore } from './gameStore';        // PromptQuest
import { optimizerStore } from './optimizerStore'; // 优化器
import { cardStore } from './cardStore';        // 卡片库

export const useStore = create((set, get) => ({
  ...gameStore(set, get),
  ...optimizerStore(set, get),
  ...cardStore(set, get),
}));
```

---

## 🎨 设计系统

### 当前设计主题

**赛博朋克风格**:
- 主色调：深蓝 `#0A0E27`
- 强调色：霓虹蓝 `#00E5FF`、紫色 `#7B2CBF`、黄色 `#FFD60A`
- 字体：等宽字体 + 未来感标题字体

**Tailwind 配置**: `client/tailwind.config.js`

### 模块颜色方案建议

- **PromptQuest**: 蓝色系（已使用）
- **优化器模块**: 绿色系（#00FF88）
- **卡片库模块**: 紫色系（#C77DFF）
- **测试场模块**: 橙色系（#FF9E00）

---

## 📦 依赖管理

### 当前主要依赖

```json
{
  "react": "^19.0.0",
  "vite": "^7.1.12",
  "tailwindcss": "^3.4.1",
  "zustand": "^4.x",
  "framer-motion": "^11.x",
  "lucide-react": "^0.x"
}
```

### 新模块可能需要的依赖

- **路由**: `react-router-dom`
- **表单**: `react-hook-form`
- **图表**: `recharts` 或 `chart.js`
- **代码编辑器**: `@monaco-editor/react`
- **Markdown**: `react-markdown`
- **拖拽**: `@dnd-kit/core`

---

## 🔧 开发流程

### 添加新模块步骤

1. **创建模块目录**
   ```bash
   mkdir -p client/src/modules/your-module/{components,services,types}
   ```

2. **定义类型**
   ```typescript
   // client/src/modules/your-module/types/index.ts
   export interface YourModuleConfig {
     // 类型定义
   }
   ```

3. **创建组件**
   ```typescript
   // client/src/modules/your-module/components/MainView.tsx
   import type { YourModuleConfig } from '../types';

   export const MainView = () => {
     // 组件逻辑
   };
   ```

4. **集成路由**
   ```typescript
   // client/src/App.tsx
   import { YourModuleView } from './modules/your-module';
   ```

5. **更新导航**
   - 在主页添加模块入口
   - 更新 `LevelSelect.tsx` 或创建统一导航组件

---

## 📝 配置说明

### 网站基本信息

- **网站名称**: PromptSpace
- **网站标题**: PromptSpace - 提示词工程学习平台
- **网站图标**: `client/public/favicon.ico`
- **语言**: 中文（zh-CN）

### 修改位置

- **标题和图标**: `client/index.html`
- **主标题**: `client/src/components/LevelSelect.tsx`
- **主题色**: `client/tailwind.config.js`
- **全局样式**: `client/src/index.css`

---

## 🎮 PromptQuest 模块说明

### 关卡系统

**Chapter 1**: 语言的精确艺术（5关）
- 难度：⭐ - ⭐⭐⭐
- 总EXP：95
- 徽章：2个

**Chapter 2**: 语义的深层理解（5关）
- 难度：⭐⭐ - ⭐⭐⭐
- 总EXP：145
- 徽章：3个

**Chapter 3**: 逻辑的终极推理（5关）
- 难度：⭐⭐⭐ - ⭐⭐⭐⭐⭐
- 总EXP：215
- 徽章：4个

### 技能系统

7大核心技能类型：
- `format_control` - 格式控制
- `language_constraint` - 语言约束
- `creative_thinking` - 创意思维
- `sentiment_analysis` - 情感分析
- `logic_reasoning` - 逻辑推理
- `context_understanding` - 上下文理解
- `info_extraction` - 信息提取

---

## 📚 相关文档

- [PromptQuest 快速开始](./docs/QUICK_START.md)
- [15关详细设计](./docs/LEVEL_DESIGN_V2.md)
- [设计理念说明](./docs/GAME_REDESIGN.md)
- [升级指南](./docs/UPGRADE_GUIDE.md)
- [Claude Code 开发指南](./CLAUDE.md)

---

## 🚦 下一步行动

### 立即可做

1. ✅ 启动 PromptQuest 游戏
   ```bash
   cd client
   npm run dev
   ```

2. ✅ 体验完整15关内容
3. ✅ 查看新的 PromptSpace 品牌

### 后续开发

1. 📋 设计模块导航首页
2. 📋 开发提示词优化器模块
3. 📋 开发提示词卡片库模块
4. 📋 集成路由系统
5. 📋 创建共享组件库

---

**项目状态**: 🟢 PromptQuest模块完成，品牌升级完成
**下一个里程碑**: 开发第二个模块（提示词优化器 或 卡片库）

---

*最后更新：2025-01-24*
