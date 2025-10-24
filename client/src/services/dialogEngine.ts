import type { GameResponse } from '../types/game';
import { getValidator } from '../utils/validators';
import { useSettingsStore } from '../store/settingsStore';

/**
 * 对话引擎 - 集成真实的 GLM API，支持流式输出
 */
class DialogEngine {
  private apiUrl: string = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

  /**
   * 处理用户提示词（流式输出版本）
   * @param levelId 当前关卡ID
   * @param userPrompt 用户输入的提示词
   * @param onStream 流式数据回调函数
   * @returns 游戏响应
   */
  async processPrompt(
    levelId: string,
    userPrompt: string,
    onStream?: (chunk: string) => void
  ): Promise<GameResponse> {
    // 获取该关卡的验证器
    const validator = getValidator(levelId);
    if (!validator) {
      throw new Error(`No validator found for level ${levelId}`);
    }

    // 从 settings store 获取配置
    const settings = useSettingsStore.getState().settings;

    if (!settings.apiKey) {
      throw new Error('API Key not configured');
    }

    // 调用真实 API
    const result = await this.callGLMAPI(userPrompt, settings, onStream);

    // 验证输出
    const validation = validator(userPrompt, result.content);

    return {
      validation,
      llmResponse: result.content,
      tokensUsed: result.tokensUsed,
      message: this.getResponseMessage(validation),
    };
  }

  /**
   * 调用 GLM API（流式输出）
   */
  private async callGLMAPI(
    userPrompt: string,
    settings: {
      apiKey: string;
      model: string;
      temperature: number;
      topP: number;
      maxTokens: number;
    },
    onStream?: (chunk: string) => void
  ): Promise<{ content: string; tokensUsed: number }> {
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${settings.apiKey}`,
      },
      body: JSON.stringify({
        model: settings.model,
        messages: [
          {
            role: 'system',
            content: '你是一个AI助手Echo。'
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        stream: true, // 启用流式输出
        temperature: settings.temperature,
        top_p: settings.topP,
        max_tokens: settings.maxTokens,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API request failed: ${response.status} ${response.statusText}\n${errorText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('Failed to get response reader');
    }

    const decoder = new TextDecoder();
    let fullContent = '';
    let totalTokens = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter(line => line.trim() !== '');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);

          if (data === '[DONE]') {
            continue;
          }

          try {
            const parsed = JSON.parse(data);

            // 提取流式内容
            const delta = parsed.choices?.[0]?.delta;
            if (delta?.content) {
              fullContent += delta.content;
              // 调用流式回调
              if (onStream) {
                onStream(delta.content);
              }
            }

            // 提取 token 使用量（只在最后一次返回）
            if (parsed.usage?.total_tokens) {
              totalTokens = parsed.usage.total_tokens;
            }
          } catch (e) {
            console.warn('Failed to parse SSE data:', data, e);
          }
        }
      }
    }

    return {
      content: fullContent,
      tokensUsed: totalTokens || Math.ceil((userPrompt.length + fullContent.length) / 4)
    };
  }

  /**
   * 根据验证结果生成反馈消息
   */
  private getResponseMessage(validation: any): string {
    if (validation.success) {
      const messages = [
        '太棒了！Echo完全理解了你的指令。',
        '完美执行！你的提示词非常精确。',
        '出色的工作！这正是我们需要的。',
      ];
      return messages[Math.floor(Math.random() * messages.length)];
    }

    if (validation.score > 70) {
      return '很接近了！稍加调整就能完美。';
    }

    if (validation.score > 40) {
      return '不错的尝试，但还需要改进。';
    }

    return '让我们再试一次。记住，提示词的精确性很重要。';
  }
}

export const dialogEngine = new DialogEngine();
