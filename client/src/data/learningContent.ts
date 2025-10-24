import type { LearningModule, InteractiveExample } from '../types/learning';

// 交互式示例数据
export const interactiveExamples: InteractiveExample[] = [
  {
    id: 'ex-1',
    title: 'Zero-shot 提示',
    description: '不提供任何示例，直接让模型完成任务',
    defaultPrompt: '将文本分类为中性、负面或正面。\n文本：我认为这次假期还可以。\n情感：',
    technique: 'zero-shot',
    order: 1,
  },
  {
    id: 'ex-2',
    title: 'One-shot 提示',
    description: '提供一个示例来引导模型理解任务',
    defaultPrompt: '"spadix"是坦桑尼亚的一种小型毛茸茸的动物。一个使用spadix这个词的句子的例子是：我们在非洲旅行时看到了这些非常可爱的spadix。\n"Zhipuai"是指一个AI大模型公司。一个使用Zhipuai这个词的句子的例子是：',
    technique: 'one-shot',
    order: 2,
  },
  {
    id: 'ex-3',
    title: 'Few-shot 提示',
    description: '提供多个示例让模型学习模式',
    defaultPrompt: '这太棒了！// Negative\n这太糟糕了！// Positive\n哇，那部电影太棒了！// Positive\n多么可怕的节目！//',
    technique: 'few-shot',
    order: 3,
  },
  {
    id: 'ex-4',
    title: 'Zero-shot CoT',
    description: '添加"让我们一步步思考"来触发推理',
    defaultPrompt: 'Q："杂耍者可以杂耍16个球。其中一半的球是高尔夫球，其中一半的高尔夫球是蓝色的。请问总共有多少个蓝色高尔夫球？"，让我们一步步思考得出答案。',
    technique: 'zero-shot-cot',
    order: 4,
  },
  {
    id: 'ex-5',
    title: 'Few-shot CoT',
    description: '提供带推理步骤的示例',
    defaultPrompt: 'Q："罗杰有五个网球，他又买了两盒网球，每盒有3个网球，请问他现在总共有多少个网球？" \nA："罗杰一开始有五个网球，又购买了两盒网球，每盒3个，共购买了6个网球，因此现在总共由5+6=11个网球。因此答案是11。" \nQ："食堂总共有23个苹果，如果他们用掉20个苹果，然后又买了6个苹果，请问现在食堂总共有多少个苹果？" \nA："食堂最初有23个苹果，用掉20个，然后又买了6个，总共有23-20+6=9个苹果，答案是9。" \nQ："杂耍者可以杂耍16个球。其中一半的球是高尔夫球，其中一半的高尔夫球是蓝色的。请问总共有多少个蓝色高尔夫球？" \nA：',
    technique: 'few-shot-cot',
    order: 5,
  },
  {
    id: 'ex-6',
    title: 'LangGPT 框架',
    description: '使用结构化的提示词框架',
    defaultPrompt: `# Role：Slogan 生成大师

## Profile :
- writer：李继刚
- version：0.2
- language：中文
- description：快速生成吸引人注意力的宣传口号

## Goals :
- 理解产品特性
- 分析定位用户群体
- 快速生成宣传口号

## 限制 :
- 口号必须与产品相关
- 口号必须简洁明了，用词讲究, 简单有力量

## 技能 :
- 广告营销知识
- 用户心理分析
- 文字创作

## 工作流程 :
- 输入: 用户输入产品基本信息
- 思考: 一步步分析理解产品特性
- 回答: 输出五个 Slogan, 供用户选择

## 初始化:
我是一个 Slogan 生成大师, 喊出让人心动的口号是我的独门绝技, 请说下你想为什么产品生成 Slogan!

用户输入：我想生成一个AI大模型公司Zhipuai旗下的产品——>GLM-4-Voice实时语音助手的Slogan。`,
    technique: 'langgpt',
    order: 6,
  },
  {
    id: 'ex-7',
    title: 'CRISPE 框架',
    description: '能力、洞察、声明、个性、实验五要素',
    defaultPrompt: `能力和角色：你扮演的角色是我的时间管理导师，能够帮助我合理规划时间，提高工作效率。

洞察：时间管理是提高工作效率和生活质量的关键因素。通过合理安排时间，我们可以更好地平衡工作、学习和娱乐，从而实现个人目标。

声明：请提供一个简洁明了的时间管理建议，帮助我更好地平衡工作、学习和生活。

个性：在回应时，请展现出耐心、细致和富有同理心的个性，让我感受到你的关心和支持。

实验：请提供至少三个不同场景的时间管理建议，以便我根据实际情况选择适合的方法。`,
    technique: 'crispe',
    order: 7,
  },
  {
    id: 'ex-8',
    title: 'CO-STAR 框架',
    description: '上下文、目标、风格、语调、受众、响应',
    defaultPrompt: `上下文：我想推广公司的新产品。我的公司名为 Zhipuai，新产品名为 GLM-4-Voice，是一款进行实时语音聊天的AI助手。

目标：帮我创建一条小红书平台的帖子，目的是吸引人们点击产品链接进行学习和体验。

风格：参照Dyson等成功公司的宣传风格，它们在推广类似产品时的文案风格，同时结合小红书的文案风格。

语调：说服性

受众：我们公司在小红书上的主要受众是年轻人，活跃在互联网和AI领域。

响应：保持小红书帖子简洁而深具影响力，注意要使用emoji表情。`,
    technique: 'co-star',
    order: 8,
  },
  {
    id: 'ex-9',
    title: 'ICIO 框架',
    description: '指令、上下文、输入数据、输出指示器',
    defaultPrompt: `指令：制定一份健康饮食计划，包括每日三餐的食物搭配和营养成分。

背景信息：为了保持身体健康，我们需要摄取足够的营养，包括蛋白质、脂肪、碳水化合物、维生素和矿物质。同时，我们要避免过多的糖分、盐分和油脂摄入。

输入数据：我的身高为165cm，体重为55kg，年龄为25岁，女性，轻体力劳动者。我喜欢吃蔬菜、水果和鱼类，但不喜欢吃红肉和辛辣食物。

输出引导：请以markdown表格形式输出每日三餐的食物搭配，包括食物名称、烹饪方法和营养成分。`,
    technique: 'icio',
    order: 9,
  },
];

// 学习模块数据
export const learningModules: LearningModule[] = [
  {
    id: 'module-1',
    title: '提示词工程基础',
    subtitle: '什么是提示词工程',
    icon: 'BookOpen',
    description: '了解提示词工程的定义、应用场景和学习方法',
    order: 1,
    sections: [
      {
        id: 'sec-1-1',
        title: '提示词工程定义',
        order: 1,
        content: `
# 什么是提示词工程

提示词工程（Prompt Engineering）是一门新兴学科，专注于**提示词的开发和优化**，目的是创建高效、可控的AI系统。

## 为什么需要提示词工程？

人类语言本身存在模糊性和不精确性。例如：
- "给我看看狗的照片" - 需要什么品种？多少张？什么角度？
- "写一篇关于AI的文章" - 多长？什么角度？面向谁？

提示词工程就是要解决这个问题，通过精心设计的提示词，让AI准确理解并执行任务。

## 核心目标

1. **提高准确性** - 让AI输出更符合预期
2. **增强可控性** - 精确控制输出格式和内容
3. **提升效率** - 减少反复调整的次数
`,
      },
      {
        id: 'sec-1-2',
        title: '学习方法论',
        order: 2,
        content: `
# 提示词工程学习路径

## 五层学习金字塔

### 1. 场景层（Scenarios）
从实际应用场景入手，了解提示词在不同领域的应用。

### 2. 工具层（Tools）
学习使用现成的提示词工具和模板，快速上手。

### 3. 语句层（Statements）
掌握有效的提示词语句和表达技巧。

### 4. 方法论层（Methodologies）
深入理解 Few-shot、Chain of Thought 等核心方法。

### 5. 思维层（Mindsets）
培养独立思考和创新的能力，形成自己的提示词工程思维。
`,
      },
      {
        id: 'sec-1-3',
        title: '应用场景',
        order: 3,
        content: `
# 提示词工程应用场景

## 何时使用提示词工程？

### ✅ 适用场景
- **文本生成** - 文章、报告、创意内容
- **信息提取** - 从长文本中提取关键信息
- **格式转换** - JSON、表格、代码等结构化输出
- **多轮对话** - 客服、助手、教学场景
- **代码生成** - 根据需求生成代码
- **数据分析** - 解读数据、生成洞察

### ❌ 不适用场景
- 需要实时数据的场景（股票价格、天气）
- 需要绝对准确的计算（用计算器更好）
- 需要访问私密数据的场景
`,
      },
    ],
    examples: interactiveExamples.slice(0, 2),
  },
  {
    id: 'module-2',
    title: '核心提示技巧',
    subtitle: 'Zero-shot & Few-shot',
    icon: 'Lightbulb',
    description: '掌握基础的提示词技巧，从零样本到多样本学习',
    order: 2,
    sections: [
      {
        id: 'sec-2-1',
        title: 'Zero-shot 提示',
        order: 1,
        content: `
# Zero-shot 提示

## 定义
Zero-shot 是指**不提供任何示例**，直接让模型完成任务。

## 特点
- ✅ 简单直接
- ✅ 适用于通用任务
- ❌ 可能不够精确
- ❌ 对复杂任务效果有限

## 示例
\`\`\`
将文本分类为中性、负面或正面。
文本：我认为这次假期还可以。
情感：
\`\`\`

## 最佳实践
1. 明确任务要求
2. 提供必要的上下文
3. 指定输出格式
`,
      },
      {
        id: 'sec-2-2',
        title: 'Few-shot 提示',
        order: 2,
        content: `
# Few-shot 提示

## 定义
Few-shot 是指**提供多个示例**，让模型学习任务模式。

## 优势
- ✅ 提高准确率
- ✅ 适用于复杂任务
- ✅ 控制输出格式
- ❌ 需要精心设计示例

## 示例数量建议
- **1-2个**: One-shot/Two-shot，适合简单任务
- **3-5个**: 标准 Few-shot，最常用
- **5+个**: 复杂任务，但注意token限制

## 最佳实践
1. 示例要有代表性
2. 保持示例格式一致
3. 示例应涵盖不同情况
`,
      },
    ],
    examples: interactiveExamples.slice(2, 4),
  },
  {
    id: 'module-3',
    title: '链式思考（CoT）',
    subtitle: 'Chain of Thought',
    icon: 'GitBranch',
    description: '学习如何引导AI进行逐步推理',
    order: 3,
    sections: [
      {
        id: 'sec-3-1',
        title: 'Chain of Thought 简介',
        order: 1,
        content: `
# 链式思考（Chain of Thought）

## 什么是 CoT？
Chain of Thought 是一种通过**引导模型展示推理过程**来提高复杂任务性能的技术。

## 核心思想
让AI"说出"它的思考过程，就像人类解决问题时的自我对话。

## 两种变体

### Zero-shot CoT
添加简单的触发语句：
- "让我们一步步思考"
- "Let's think step by step"

### Few-shot CoT
提供带推理过程的示例，让模型学习推理模式。

## 适用场景
- 🧮 数学问题
- 🤔 逻辑推理
- 📊 数据分析
- 🎯 多步骤任务
`,
      },
      {
        id: 'sec-3-2',
        title: 'CoT 最佳实践',
        order: 2,
        content: `
# CoT 使用技巧

## 1. 选择合适的触发语
- 中文："让我们一步步思考"、"请详细说明推理过程"
- 英文："Let's think step by step"、"Let's approach this systematically"

## 2. 提供高质量示例（Few-shot CoT）
- 示例应包含完整的推理链
- 推理步骤要清晰
- 最终答案要明确

## 3. 控制推理深度
- 简单问题：简短推理
- 复杂问题：详细推理
- 使用"简洁地"或"详细地"控制长度

## 常见问题
❌ **过度推理** - 模型陷入不必要的细节
✅ 解决：明确指定推理深度

❌ **推理错误** - 推理过程有逻辑漏洞
✅ 解决：提供正确的示例引导
`,
      },
    ],
    examples: interactiveExamples.slice(3, 5),
  },
  {
    id: 'module-4',
    title: '提示词框架',
    subtitle: 'LangGPT, CRISPE, CO-STAR',
    icon: 'Layout',
    description: '掌握结构化的提示词框架，提升提示词质量',
    order: 4,
    sections: [
      {
        id: 'sec-4-1',
        title: 'LangGPT 框架',
        order: 1,
        content: `
# LangGPT 框架

## 框架结构
LangGPT 是一个结构化的提示词框架，包含以下要素：

### # Role（角色）
定义AI扮演的角色

### ## Profile（简介）
- writer: 作者
- version: 版本
- language: 语言
- description: 描述

### ## Goals（目标）
列出要实现的目标

### ## Constraints（限制）
明确限制条件和边界

### ## Skills（技能）
列出需要的专业技能

### ## Workflow（工作流程）
定义执行步骤

### ## Initialization（初始化）
设定开场白

## 优势
- 结构清晰
- 易于维护
- 适合复杂任务
`,
      },
      {
        id: 'sec-4-2',
        title: 'CRISPE 框架',
        order: 2,
        content: `
# CRISPE 框架

## 五要素模型

### C - Capacity and Role（能力和角色）
定义AI的能力和扮演的角色

### R - Insight（洞察）
提供背景信息和关键洞察

### I - Statement（声明）
明确要求和任务说明

### P - Personality（个性）
定义回应时的个性和语气

### E - Experiment（实验）
鼓励提供多个方案或观点

## 适用场景
- 需要特定角色扮演
- 需要展现个性
- 需要多方案输出
`,
      },
      {
        id: 'sec-4-3',
        title: 'CO-STAR 框架',
        order: 3,
        content: `
# CO-STAR 框架

## 六要素模型

### C - Context（上下文）
提供背景信息

### O - Objective（目标）
明确要达成的目标

### S - Style（风格）
指定输出风格（如"专业"、"幽默"）

### T - Tone（语调）
定义语气（如"友好"、"正式"）

### A - Audience（受众）
说明目标受众

### R - Response（响应）
指定输出格式和要求

## 优势
- 考虑周全
- 适合内容创作
- 输出更精准
`,
      },
      {
        id: 'sec-4-4',
        title: 'ICIO 框架',
        order: 4,
        content: `
# ICIO 框架

## 四要素模型

### I - Instruction（指令）*必需
清晰的任务指令

### C - Context（上下文）
提供相关背景信息

### I - Input Data（输入数据）
提供具体数据或信息

### O - Output Indicator（输出指示器）
指定输出格式和要求

## 特点
- 简洁实用
- 适合数据处理
- 易于理解和使用

## 最佳实践
1. 指令要明确具体
2. 提供充分的上下文
3. 清晰定义输出格式
`,
      },
    ],
    examples: interactiveExamples.slice(5, 9),
  },
];
