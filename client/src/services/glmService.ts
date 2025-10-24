import type { GLMModelConfig } from '../types/studio';

// GLM API 响应类型
interface GLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface GLMChoice {
  index: number;
  message: GLMMessage;
  finish_reason: string;
}

interface GLMUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

interface GLMResponse {
  id: string;
  created: number;
  model: string;
  choices: GLMChoice[];
  usage: GLMUsage;
}

// 流式响应 delta
interface GLMDelta {
  role?: string;
  content?: string;
  thinking_content?: string;
}

interface GLMStreamChoice {
  index: number;
  delta: GLMDelta;
  finish_reason: string | null;
}

interface GLMStreamChunk {
  id: string;
  created: number;
  model: string;
  choices: GLMStreamChoice[];
}

// 执行结果回调
export interface GLMExecutionCallbacks {
  onThinking?: (content: string) => void; // thinking 过程回调
  onContent?: (content: string) => void; // 普通内容回调
  onComplete?: (fullContent: string, thinkingContent?: string) => void;
  onError?: (error: Error) => void;
}

/**
 * GLM API 服务类
 */
export class GLMService {
  private apiKey: string;
  private baseURL: string = 'https://open.bigmodel.cn/api/paas/v4';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * 执行提示词（非流式）
   */
  async execute(
    prompt: string,
    config: GLMModelConfig,
    systemPrompt?: string
  ): Promise<{
    content: string;
    thinkingContent?: string;
    usage: GLMUsage;
  }> {
    const messages: GLMMessage[] = [];

    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });

    const requestBody: any = {
      model: config.model,
      messages,
      temperature: config.temperature,
      top_p: config.topP,
      max_tokens: config.maxTokens,
      do_sample: config.doSample,
      stream: false,
    };

    // thinking 参数仅对 GLM-4.5+ 模型有效
    if (config.thinking && this.supportsThinking(config.model)) {
      requestBody.thinking = config.thinking;
    }

    // response_format 参数
    if (config.responseFormat === 'json_object') {
      requestBody.response_format = { type: 'json_object' };
    }

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const data: GLMResponse = await response.json();
      const choice = data.choices[0];

      return {
        content: choice.message.content,
        usage: data.usage,
      };
    } catch (error) {
      throw error instanceof Error ? error : new Error(String(error));
    }
  }

  /**
   * 执行提示词（流式）
   */
  async executeStream(
    prompt: string,
    config: GLMModelConfig,
    callbacks: GLMExecutionCallbacks,
    systemPrompt?: string
  ): Promise<void> {
    const messages: GLMMessage[] = [];

    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });

    const requestBody: any = {
      model: config.model,
      messages,
      temperature: config.temperature,
      top_p: config.topP,
      max_tokens: config.maxTokens,
      do_sample: config.doSample,
      stream: true,
    };

    // thinking 参数
    if (config.thinking && this.supportsThinking(config.model)) {
      requestBody.thinking = config.thinking;
    }

    // response_format 参数
    if (config.responseFormat === 'json_object') {
      requestBody.response_format = { type: 'json_object' };
    }

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('无法获取响应流');
      }

      const decoder = new TextDecoder();
      let buffer = '';
      let fullContent = '';
      let thinkingContent = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.trim() || line === 'data: [DONE]') continue;

          if (line.startsWith('data: ')) {
            try {
              const jsonStr = line.slice(6);
              const chunk: GLMStreamChunk = JSON.parse(jsonStr);
              const delta = chunk.choices[0]?.delta;

              if (delta?.thinking_content) {
                thinkingContent += delta.thinking_content;
                callbacks.onThinking?.(delta.thinking_content);
              }

              if (delta?.content) {
                fullContent += delta.content;
                callbacks.onContent?.(delta.content);
              }
            } catch (e) {
              console.error('解析 SSE 数据失败:', e);
            }
          }
        }
      }

      callbacks.onComplete?.(
        fullContent,
        thinkingContent || undefined
      );
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      callbacks.onError?.(err);
      throw err;
    }
  }

  /**
   * 检查模型是否支持 thinking 参数
   */
  private supportsThinking(model: string): boolean {
    const thinkingModels = ['glm-4.5', 'glm-4.5-air', 'glm-4.5-flash', 'glm-z1-air'];
    return thinkingModels.some((m) => model.startsWith(m));
  }

  /**
   * 替换提示词中的占位符
   */
  static replacePlaceholders(
    template: string,
    variables: Record<string, string>
  ): string {
    let result = template;
    for (const [key, value] of Object.entries(variables)) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
      result = result.replace(regex, value);
    }
    return result;
  }

  /**
   * 验证占位符是否都已填充
   */
  static validatePlaceholders(
    template: string,
    variables: Record<string, string>
  ): { valid: boolean; missing: string[] } {
    const regex = /\{\{(\w+)\}\}/g;
    const matches = [...template.matchAll(regex)];
    const placeholders = [...new Set(matches.map((m) => m[1]))];

    const missing = placeholders.filter(
      (name) => !variables[name] || variables[name].trim() === ''
    );

    return {
      valid: missing.length === 0,
      missing,
    };
  }
}

/**
 * 创建 GLM 服务实例
 */
export function createGLMService(apiKey: string): GLMService {
  return new GLMService(apiKey);
}
