import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  StudioPrompt,
  ExecutionResult,
  BatchJob,
  GLMModelConfig,
  GLMModel,
} from '../types/studio';

interface StudioState {
  // 当前编辑的提示词
  currentPrompt: StudioPrompt | null;

  // 保存的提示词列表
  savedPrompts: StudioPrompt[];

  // 执行历史
  executionHistory: ExecutionResult[];

  // 批处理任务
  batchJobs: BatchJob[];

  // 默认模型配置
  defaultModelConfig: GLMModelConfig;

  // Actions
  createPrompt: (title: string, content: string) => void;
  updatePrompt: (updates: Partial<StudioPrompt>) => void;
  savePrompt: () => void;
  loadPrompt: (id: string) => void;
  deletePrompt: (id: string) => void;

  updateModelConfig: (config: Partial<GLMModelConfig>) => void;

  addExecutionResult: (result: ExecutionResult) => void;
  clearExecutionHistory: () => void;

  createBatchJob: (name: string, total: number) => string;
  updateBatchJob: (id: string, updates: Partial<BatchJob>) => void;
  deleteBatchJob: (id: string) => void;

  reset: () => void;
}

// 默认模型配置
const defaultConfig: GLMModelConfig = {
  model: 'glm-4.5' as GLMModel,
  temperature: 0.6,
  topP: 0.95,
  maxTokens: 2048,
  stream: true,
  doSample: true,
  thinking: false,
  responseFormat: 'text',
};

// 从内容中提取占位符
const extractPlaceholders = (content: string) => {
  const regex = /\{\{(\w+)\}\}/g;
  const matches = [...content.matchAll(regex)];
  const uniqueNames = [...new Set(matches.map((m) => m[1]))];
  return uniqueNames.map((name) => ({
    name,
    value: '',
    description: '',
  }));
};

export const useStudioStore = create<StudioState>()(
  persist(
    (set, get) => ({
      currentPrompt: null,
      savedPrompts: [],
      executionHistory: [],
      batchJobs: [],
      defaultModelConfig: defaultConfig,

      createPrompt: (title, content) => {
        const prompt: StudioPrompt = {
          id: `prompt_${Date.now()}`,
          title,
          content,
          description: '',
          placeholders: extractPlaceholders(content),
          modelConfig: { ...defaultConfig },
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set({ currentPrompt: prompt });
      },

      updatePrompt: (updates) => {
        const current = get().currentPrompt;
        if (!current) return;

        const updatedPrompt = {
          ...current,
          ...updates,
          updatedAt: Date.now(),
        };

        // 如果内容更新了，重新提取占位符
        if (updates.content !== undefined) {
          updatedPrompt.placeholders = extractPlaceholders(updates.content);
        }

        set({ currentPrompt: updatedPrompt });
      },

      savePrompt: () => {
        const current = get().currentPrompt;
        if (!current) return;

        const savedPrompts = get().savedPrompts;
        const existingIndex = savedPrompts.findIndex((p) => p.id === current.id);

        if (existingIndex >= 0) {
          // 更新现有提示词
          savedPrompts[existingIndex] = current;
          set({ savedPrompts: [...savedPrompts] });
        } else {
          // 添加新提示词
          set({ savedPrompts: [...savedPrompts, current] });
        }
      },

      loadPrompt: (id) => {
        const prompt = get().savedPrompts.find((p) => p.id === id);
        if (prompt) {
          set({ currentPrompt: { ...prompt } });
        }
      },

      deletePrompt: (id) => {
        set({
          savedPrompts: get().savedPrompts.filter((p) => p.id !== id),
        });

        // 如果删除的是当前提示词，清空当前
        if (get().currentPrompt?.id === id) {
          set({ currentPrompt: null });
        }
      },

      updateModelConfig: (config) => {
        const current = get().currentPrompt;
        if (!current) return;

        set({
          currentPrompt: {
            ...current,
            modelConfig: { ...current.modelConfig, ...config },
            updatedAt: Date.now(),
          },
        });
      },

      addExecutionResult: (result) => {
        const history = get().executionHistory;
        set({
          executionHistory: [result, ...history].slice(0, 50), // 保留最近 50 条
        });
      },

      clearExecutionHistory: () => {
        set({ executionHistory: [] });
      },

      createBatchJob: (name, total) => {
        const job: BatchJob = {
          id: `batch_${Date.now()}`,
          promptId: get().currentPrompt?.id || '',
          name,
          status: 'pending',
          total,
          processed: 0,
          failed: 0,
          results: [],
          createdAt: Date.now(),
        };
        set({ batchJobs: [...get().batchJobs, job] });
        return job.id;
      },

      updateBatchJob: (id, updates) => {
        const jobs = get().batchJobs;
        const index = jobs.findIndex((j) => j.id === id);
        if (index >= 0) {
          jobs[index] = { ...jobs[index], ...updates };
          set({ batchJobs: [...jobs] });
        }
      },

      deleteBatchJob: (id) => {
        set({
          batchJobs: get().batchJobs.filter((j) => j.id !== id),
        });
      },

      reset: () => {
        set({
          currentPrompt: null,
          executionHistory: [],
        });
      },
    }),
    {
      name: 'promptstudio-storage',
      partialize: (state) => ({
        savedPrompts: state.savedPrompts,
        defaultModelConfig: state.defaultModelConfig,
      }),
    }
  )
);
