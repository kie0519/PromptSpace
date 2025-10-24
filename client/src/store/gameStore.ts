import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress, Message, LevelAttempt, SkillType } from '../types/game';

interface GameState {
  // 用户进度
  userProgress: UserProgress;

  // 当前关卡状态
  currentLevelId: string | null;
  messages: Message[];
  attempts: LevelAttempt[];

  // UI状态
  isLoading: boolean;
  showHints: boolean;

  // Actions
  setCurrentLevel: (levelId: string) => void;
  clearCurrentLevel: () => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
  addAttempt: (attempt: Omit<LevelAttempt, 'timestamp'>) => void;
  completeLevel: (levelId: string, exp: number, skillPoints: Record<SkillType, number>) => void;
  unlockHint: (levelId: string, hintIndex: number) => void;
  updateStatistics: (tokensUsed: number, success: boolean) => void;
  setLoading: (loading: boolean) => void;
  toggleHints: () => void;
  resetProgress: () => void;
}

const initialUserProgress: UserProgress = {
  userId: 'player_' + Date.now(),
  level: 1,
  exp: 0,
  completedLevels: [],
  currentLevel: null,
  skills: {
    format_control: 0,
    semantic_understanding: 0,
    creative: 0,
    structured_output: 0,
  },
  achievements: [],
  statistics: {
    totalPrompts: 0,
    successfulPrompts: 0,
    totalTokensUsed: 0,
    avgTokensPerPrompt: 0,
    playTime: 0,
  },
  unlockedHints: {},
};

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      // Initial state
      userProgress: initialUserProgress,
      currentLevelId: null,
      messages: [],
      attempts: [],
      isLoading: false,
      showHints: false,

      // Actions
      setCurrentLevel: (levelId) => {
        set({
          currentLevelId: levelId,
          messages: [{
            id: 'system_' + Date.now(),
            role: 'system',
            content: '新关卡已加载。准备好挑战了吗？',
            timestamp: Date.now(),
          }],
          attempts: [],
        });

        set((state) => ({
          userProgress: {
            ...state.userProgress,
            currentLevel: levelId,
          },
        }));
      },

      clearCurrentLevel: () => {
        set({
          currentLevelId: null,
          messages: [],
          attempts: [],
        });

        set((state) => ({
          userProgress: {
            ...state.userProgress,
            currentLevel: null,
          },
        }));
      },

      addMessage: (message) => {
        const newMessage: Message = {
          ...message,
          id: `msg_${Date.now()}_${Math.random()}`,
          timestamp: Date.now(),
        };

        set((state) => ({
          messages: [...state.messages, newMessage],
        }));
      },

      clearMessages: () => {
        set({ messages: [] });
      },

      addAttempt: (attempt) => {
        const newAttempt: LevelAttempt = {
          ...attempt,
          timestamp: Date.now(),
        };

        set((state) => ({
          attempts: [...state.attempts, newAttempt],
        }));
      },

      completeLevel: (levelId, exp, skillPoints) => {
        set((state) => {
          const newCompletedLevels = state.userProgress.completedLevels.includes(levelId)
            ? state.userProgress.completedLevels
            : [...state.userProgress.completedLevels, levelId];

          const newSkills = { ...state.userProgress.skills };
          Object.entries(skillPoints).forEach(([skill, points]) => {
            newSkills[skill as SkillType] += points;
          });

          return {
            userProgress: {
              ...state.userProgress,
              exp: state.userProgress.exp + exp,
              completedLevels: newCompletedLevels,
              skills: newSkills,
            },
          };
        });
      },

      unlockHint: (levelId, hintIndex) => {
        set((state) => ({
          userProgress: {
            ...state.userProgress,
            unlockedHints: {
              ...state.userProgress.unlockedHints,
              [`${levelId}_${hintIndex}`]: true,
            },
          },
        }));
      },

      updateStatistics: (tokensUsed, success) => {
        set((state) => {
          const newTotalPrompts = state.userProgress.statistics.totalPrompts + 1;
          const newSuccessful = success
            ? state.userProgress.statistics.successfulPrompts + 1
            : state.userProgress.statistics.successfulPrompts;
          const newTotalTokens = state.userProgress.statistics.totalTokensUsed + tokensUsed;

          return {
            userProgress: {
              ...state.userProgress,
              statistics: {
                ...state.userProgress.statistics,
                totalPrompts: newTotalPrompts,
                successfulPrompts: newSuccessful,
                totalTokensUsed: newTotalTokens,
                avgTokensPerPrompt: Math.round(newTotalTokens / newTotalPrompts),
              },
            },
          };
        });
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
      },

      toggleHints: () => {
        set((state) => ({ showHints: !state.showHints }));
      },

      resetProgress: () => {
        set({
          userProgress: initialUserProgress,
          currentLevelId: null,
          messages: [],
          attempts: [],
        });
      },
    }),
    {
      name: 'promptquest-storage',
      partialize: (state) => ({
        userProgress: state.userProgress,
      }),
    }
  )
);
