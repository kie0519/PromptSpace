// PromptStudio 类型定义

export type GLMModel =
  | 'glm-4-plus'
  | 'glm-4-0520'
  | 'glm-4'
  | 'glm-4-air'
  | 'glm-4-airx'
  | 'glm-4-long'
  | 'glm-4-flashx'
  | 'glm-4-flash'
  | 'glm-4-alltools'
  | 'glm-4.5'
  | 'glm-4.5-air'
  | 'glm-4.5-flash'
  | 'glm-z1-air';

export type ResponseFormat = 'text' | 'json_object';

// GLM 模型配置
export interface GLMModelConfig {
  model: GLMModel;
  temperature: number; // 0.0-1.0
  topP: number; // 0.0-1.0
  maxTokens: number;
  stream: boolean;
  doSample: boolean;
  thinking?: boolean; // GLM-4.5+ only
  responseFormat: ResponseFormat;
}

// 占位符变量
export interface PlaceholderVariable {
  name: string;
  value: string;
  description?: string;
}

// Studio 提示词（扩展基础 Prompt）
export interface StudioPrompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  placeholders: PlaceholderVariable[]; // 从内容中提取的占位符
  modelConfig: GLMModelConfig;
  createdAt: number;
  updatedAt: number;
}

// 执行结果
export interface ExecutionResult {
  id: string;
  promptId: string;
  input: string; // 用户输入或测试数据
  variables: Record<string, string>; // 占位符的值
  output: string; // AI 输出
  thinkingProcess?: string; // thinking 模式的思考过程
  timestamp: number;
  duration: number; // 执行时长（ms）
  tokenUsage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  error?: string;
}

// 批处理任务
export interface BatchJob {
  id: string;
  promptId: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  total: number;
  processed: number;
  failed: number;
  results: ExecutionResult[];
  createdAt: number;
  completedAt?: number;
}

// 批处理数据项
export interface BatchDataItem {
  index: number;
  variables: Record<string, string>;
}

// 优化建议
export interface OptimizationSuggestion {
  type: 'structure' | 'clarity' | 'specificity' | 'example' | 'parameter';
  title: string;
  description: string;
  before?: string;
  after?: string;
}
