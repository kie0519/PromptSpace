# GLM API 集成说明

## 概述

PromptQuest 现已集成智谱 AI 的 GLM API，支持真实的流式对话输出。用户可通过游戏内的配置界面设置 API Key 和调整模型参数。

## 配置步骤

### 1. 获取 API Key

1. 访问 [智谱AI开放平台](https://bigmodel.cn/)
2. 注册/登录账号
3. 进入 [API管理页面](https://bigmodel.cn/usercenter/proj-mgmt/apikeys)
4. 创建新的 API Key

### 2. 在游戏中配置

1. 启动游戏后，点击右上角的 **齿轮图标**（设置按钮）
2. 在弹出的配置面板中输入你的 API Key
3. 选择模型（推荐使用 GLM-4.5-Flash）
4. 调整参数：
   - **Temperature（随机性）**: 0-1，控制输出的随机程度
   - **Top P（核采样）**: 0-1，控制输出的多样性
   - **Max Tokens（最大输出长度）**: 256-4096，控制生成的最大长度
5. 点击"保存配置"

### 3. 开始游戏

配置完成后，即可开始游戏。所有对话将通过智谱 GLM API 实时生成。

## 可用模型

### GLM-4.5 系列

| 模型 | 特点 | 推荐场景 |
|------|------|----------|
| **glm-4.5** | 最强推理能力 | 复杂推理、长文本处理 |
| **glm-4.5-air** | 性能与成本平衡 | 通用对话场景 |
| **glm-4.5-flash** | 超快响应速度 ⚡ | **推荐用于本游戏** |
| **glm-4-plus** | 高性能通用模型 | 复杂任务处理 |

## 参数说明

### Temperature（温度）
- **范围**: 0.0 - 1.0
- **默认值**: 0.6
- **说明**: 控制输出的随机性
  - 低值（接近0）：更确定、更保守的输出
  - 高值（接近1）：更随机、更有创意的输出

### Top P（核采样）
- **范围**: 0.0 - 1.0
- **默认值**: 0.95
- **说明**: 控制采样的范围
  - 低值：输出更集中、更可预测
  - 高值：输出更多样、更灵活

### Max Tokens（最大输出长度）
- **范围**: 256 - 4096
- **默认值**: 2048
- **说明**: 限制 AI 生成的最大长度（tokens）

## 技术实现

### 架构设计

```
用户提交 Prompt
    ↓
配置检查（Settings Store）
    ↓
DialogEngine.processPrompt()
    ↓
调用 GLM API（流式输出）
    ↓
实时显示 AI 响应（逐字显示）
    ↓
Validator 验证输出
    ↓
显示验证结果和反馈
```

### 核心文件

#### 1. `src/store/settingsStore.ts`
- 使用 Zustand + persist 中间件
- 将配置持久化到 LocalStorage
- 提供 `isConfigured()` 方法检查是否已配置

#### 2. `src/components/SettingsModal.tsx`
- 配置面板 UI 组件
- 支持必填模式（未配置时强制配置）
- 表单验证和保存逻辑

#### 3. `src/services/dialogEngine.ts`
- 核心对话引擎
- 实现 Server-Sent Events (SSE) 流式输出解析
- 从 settings store 获取配置
- 调用 GLM API 并处理响应

#### 4. `src/components/GameView.tsx`
- 集成 SettingsModal
- 在提交前检查配置状态
- 显示流式输出内容

### 流式输出实现

```typescript
// GameView.tsx 中的流式处理
const response = await dialogEngine.processPrompt(
  levelId,
  userInput,
  (chunk) => {
    // 每收到一个字符块，实时更新显示
    setStreamingContent(prev => prev + chunk);
  }
);
```

```typescript
// dialogEngine.ts 中的 SSE 解析
const reader = response.body?.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  const chunk = decoder.decode(value, { stream: true });
  const lines = chunk.split('\n').filter(line => line.trim() !== '');

  for (const line of lines) {
    if (line.startsWith('data: ')) {
      const data = line.slice(6);
      if (data === '[DONE]') continue;

      const parsed = JSON.parse(data);
      const delta = parsed.choices?.[0]?.delta;

      if (delta?.content) {
        fullContent += delta.content;
        // 调用流式回调
        if (onStream) {
          onStream(delta.content);
        }
      }
    }
  }
}
```

## 数据持久化

配置数据通过 Zustand persist 中间件自动保存到 LocalStorage：

```typescript
// 存储键名
localStorage['promptquest-settings']

// 存储内容
{
  "state": {
    "settings": {
      "apiKey": "your-api-key",
      "model": "glm-4.5-flash",
      "temperature": 0.6,
      "topP": 0.95,
      "maxTokens": 2048
    }
  },
  "version": 0
}
```

## API 调用示例

### 请求格式

```http
POST https://open.bigmodel.cn/api/paas/v4/chat/completions
Content-Type: application/json
Authorization: Bearer YOUR_API_KEY

{
  "model": "glm-4.5-flash",
  "messages": [
    {
      "role": "system",
      "content": "你是一个AI助手Echo，需要严格按照用户的提示词要求来生成输出..."
    },
    {
      "role": "user",
      "content": "用户的提示词"
    }
  ],
  "stream": true,
  "temperature": 0.6,
  "top_p": 0.95,
  "max_tokens": 2048
}
```

### 流式响应格式

```
data: {"id":"xxx","choices":[{"delta":{"content":"你"}}],...}

data: {"id":"xxx","choices":[{"delta":{"content":"好"}}],...}

data: [DONE]
```

## Token 计费

### 定价参考
- 访问 [智谱AI定价页面](https://bigmodel.cn/pricing) 查看最新定价
- GLM-4.5-Flash 是最经济的模型之一

### Token 统计
- 游戏实时统计每次对话的 token 使用量
- 右上角显示累计使用的 tokens
- 解锁提示需要消耗 tokens（游戏内虚拟货币）

## 安全注意事项

### ⚠️ 重要提醒

1. **API Key 安全**
   - API Key 仅存储在浏览器本地（LocalStorage）
   - 不会上传到任何服务器
   - 使用 `type="password"` 输入框保护

2. **使用限额**
   - 建议在智谱AI控制台设置使用限额
   - 定期检查 API 使用量
   - 避免滥用导致超额费用

3. **生产环境建议**
   - 本实现适用于开发和个人使用
   - 生产环境建议使用服务器端代理
   - 不要在公开网站直接暴露 API Key

## 故障排查

### 问题：无法保存配置

**解决方案**:
1. 检查浏览器是否禁用了 LocalStorage
2. 清除浏览器缓存后重试
3. 确保输入了有效的 API Key

### 问题：API 调用失败

**可能原因**:
- API Key 无效或已过期
- 网络连接问题
- API 配额已用完
- 模型参数设置不当

**解决方案**:
1. 验证 API Key 是否正确
2. 打开浏览器开发者工具查看网络请求
3. 检查控制台错误信息
4. 访问智谱AI控制台检查配额

### 问题：流式输出卡顿

**可能原因**:
- 网络延迟
- Max Tokens 设置过大
- Temperature 设置不当

**解决方案**:
1. 检查网络连接质量
2. 降低 Max Tokens 值（推荐 1024-2048）
3. 适当调整 Temperature（推荐 0.5-0.7）

### 问题：未配置就点击提交

**预期行为**:
- 自动弹出配置面板（必填模式）
- 必须填写 API Key 才能关闭
- 配置完成后可继续游戏

## 开发说明

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

### 修改 System Prompt

编辑 `src/services/dialogEngine.ts`:

```typescript
messages: [
  {
    role: 'system',
    content: '你是一个AI助手Echo...' // 修改这里
  },
  // ...
]
```

### 切换到其他模型

修改默认模型配置 `src/store/settingsStore.ts`:

```typescript
const defaultSettings: APISettings = {
  apiKey: '',
  model: 'glm-4.5-flash', // 修改这里
  temperature: 0.6,
  topP: 0.95,
  maxTokens: 2048,
};
```

## 参考文档

- [智谱AI官方文档](https://bigmodel.cn/dev/api)
- [GLM API 对话补全接口](https://bigmodel.cn/dev/api#chat)
- [模型概览](https://bigmodel.cn/dev/howuse/model)
- [Server-Sent Events 规范](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)

## 更新日志

### 2025-01-XX - 完整 API 集成

- ✅ 集成智谱 GLM API
- ✅ 实现流式输出显示
- ✅ 添加游戏内配置面板
- ✅ 支持多模型选择
- ✅ 参数可调节（Temperature, Top P, Max Tokens）
- ✅ 配置持久化到 LocalStorage
- ✅ 未配置时强制配置提示
- ✅ 移除所有模拟响应代码

---

**享受游戏，探索提示工程的奥秘！** 🚀
