import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Prompt, CreatePromptData, PromptFilter } from '../types/prompt';

interface PromptState {
  prompts: Prompt[];
  filter: PromptFilter;
  selectedPrompt: Prompt | null;

  // Actions
  setPrompts: (prompts: Prompt[]) => void;
  addPrompt: (promptData: CreatePromptData) => void;
  updatePrompt: (id: string, updates: Partial<Prompt>) => void;
  deletePrompt: (id: string) => void;
  setFilter: (filter: Partial<PromptFilter>) => void;
  clearFilter: () => void;
  selectPrompt: (prompt: Prompt | null) => void;
  likePrompt: (id: string) => void;
  incrementViews: (id: string) => void;
  getFilteredPrompts: () => Prompt[];
}

// 模拟初始数据
const initialPrompts: Prompt[] = [
  {
    id: '1',
    title: '代码生成助手',
    content: '你是一个专业的代码生成助手。请根据用户的需求生成高质量、可运行的代码。\n\n要求：\n1. 代码要有详细注释\n2. 遵循最佳实践\n3. 考虑边界情况\n4. 提供使用示例',
    description: '帮助用户快速生成各种编程语言的代码',
    category: 'text',
    tags: ['代码', '编程', '开发'],
    author: 'system',
    createdAt: Date.now() - 86400000 * 7,
    updatedAt: Date.now() - 86400000 * 7,
    likes: 128,
    views: 1543,
    modelParams: {
      temperature: 0.3,
      maxTokens: 2048,
    },
    testData: '请用 Python 写一个斐波那契数列函数',
    resultExample: 'def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)',
  },
  {
    id: '2',
    title: '创意文案生成器',
    content: '你是一位富有创意的文案撰稿人。请为用户创作吸引人的营销文案。\n\n风格要求：\n- 简洁有力\n- 情感共鸣\n- 突出卖点\n- 引发行动',
    description: '创作各类营销文案和广告语',
    category: 'text',
    tags: ['文案', '营销', '创意'],
    author: 'system',
    createdAt: Date.now() - 86400000 * 5,
    updatedAt: Date.now() - 86400000 * 5,
    likes: 96,
    views: 876,
    modelParams: {
      temperature: 0.8,
      maxTokens: 1024,
    },
  },
  {
    id: '3',
    title: '数据分析专家',
    content: '你是一位数据分析专家。请帮助用户分析数据、发现洞察、提供建议。\n\n分析步骤：\n1. 理解数据背景\n2. 识别关键指标\n3. 发现趋势和异常\n4. 提供可操作的建议',
    description: '专业的数据分析和洞察提取',
    category: 'text',
    tags: ['数据分析', '统计', '洞察'],
    author: 'system',
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 86400000 * 3,
    likes: 75,
    views: 654,
  },
  {
    id: '4',
    title: 'JSON 数据提取',
    content: '请从以下文本中提取信息，并以 JSON 格式输出。\n\n输出格式要求：\n- 使用合适的字段名\n- 保持数据类型正确\n- 4空格缩进\n- 不要添加额外说明',
    description: '从非结构化文本中提取结构化数据',
    category: 'text',
    tags: ['JSON', '数据提取', '结构化'],
    author: 'system',
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2,
    likes: 112,
    views: 982,
    modelParams: {
      temperature: 0.1,
      maxTokens: 1024,
    },
  },
  {
    id: '5',
    title: '图像生成提示词',
    content: 'A highly detailed, photorealistic image of {subject}, {style}, {lighting}, {mood}, {camera angle}, 8k resolution, trending on artstation',
    description: 'Midjourney/DALL-E 风格的图像生成提示词模板',
    category: 'image',
    tags: ['图像生成', 'Midjourney', 'DALL-E'],
    author: 'system',
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
    likes: 203,
    views: 2134,
  },
];

export const usePromptStore = create<PromptState>()(
  persist(
    (set, get) => ({
      prompts: initialPrompts,
      filter: {},
      selectedPrompt: null,

      setPrompts: (prompts) => set({ prompts }),

      addPrompt: (promptData) => {
        const newPrompt: Prompt = {
          ...promptData,
          id: `prompt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          author: 'user',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          likes: 0,
          views: 0,
          isOwn: true,
        };

        set((state) => ({
          prompts: [newPrompt, ...state.prompts],
        }));
      },

      updatePrompt: (id, updates) => {
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id
              ? { ...p, ...updates, updatedAt: Date.now() }
              : p
          ),
        }));
      },

      deletePrompt: (id) => {
        set((state) => ({
          prompts: state.prompts.filter((p) => p.id !== id),
          selectedPrompt: state.selectedPrompt?.id === id ? null : state.selectedPrompt,
        }));
      },

      setFilter: (filter) => {
        set((state) => ({
          filter: { ...state.filter, ...filter },
        }));
      },

      clearFilter: () => {
        set({ filter: {} });
      },

      selectPrompt: (prompt) => {
        set({ selectedPrompt: prompt });
      },

      likePrompt: (id) => {
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id ? { ...p, likes: p.likes + 1 } : p
          ),
        }));
      },

      incrementViews: (id) => {
        set((state) => ({
          prompts: state.prompts.map((p) =>
            p.id === id ? { ...p, views: p.views + 1 } : p
          ),
        }));
      },

      getFilteredPrompts: () => {
        const { prompts, filter } = get();
        let filtered = [...prompts];

        // 按分类过滤
        if (filter.category) {
          filtered = filtered.filter((p) => p.category === filter.category);
        }

        // 按标签过滤
        if (filter.tags && filter.tags.length > 0) {
          filtered = filtered.filter((p) =>
            filter.tags!.some((tag) => p.tags.includes(tag))
          );
        }

        // 按搜索词过滤
        if (filter.search) {
          const searchLower = filter.search.toLowerCase();
          filtered = filtered.filter(
            (p) =>
              p.title.toLowerCase().includes(searchLower) ||
              p.content.toLowerCase().includes(searchLower) ||
              p.description?.toLowerCase().includes(searchLower) ||
              p.tags.some((tag) => tag.toLowerCase().includes(searchLower))
          );
        }

        // 排序
        switch (filter.sortBy) {
          case 'latest':
            filtered.sort((a, b) => b.createdAt - a.createdAt);
            break;
          case 'popular':
            filtered.sort((a, b) => b.views - a.views);
            break;
          case 'likes':
            filtered.sort((a, b) => b.likes - a.likes);
            break;
          default:
            filtered.sort((a, b) => b.createdAt - a.createdAt);
        }

        return filtered;
      },
    }),
    {
      name: 'promptspace-prompts',
      partialize: (state) => ({
        prompts: state.prompts,
      }),
    }
  )
);
