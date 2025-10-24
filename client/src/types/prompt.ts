// Prompt 相关类型定义

export type PromptCategory = 'text' | 'image' | 'video' | 'multimodal';

export interface Prompt {
  id: string;
  title: string;
  content: string;
  description?: string;
  category: PromptCategory;
  tags: string[];
  author: string;
  createdAt: number;
  updatedAt: number;
  likes: number;
  views: number;

  // 模型参数
  modelParams?: {
    model?: string;
    temperature?: number;
    topP?: number;
    maxTokens?: number;
  };

  // 测试数据
  testData?: string;
  resultExample?: string;

  // 是否为用户自己创建的
  isOwn?: boolean;
}

export interface PromptFilter {
  category?: PromptCategory;
  tags?: string[];
  search?: string;
  sortBy?: 'latest' | 'popular' | 'likes';
}

export interface CreatePromptData {
  title: string;
  content: string;
  description?: string;
  category: PromptCategory;
  tags: string[];
  modelParams?: Prompt['modelParams'];
  testData?: string;
  resultExample?: string;
}
