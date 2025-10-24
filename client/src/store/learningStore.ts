import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { LearningProgress, TestSession, UserAnswer } from '../types/learning';

interface LearningState {
  progress: LearningProgress;
  currentSession: TestSession | null;

  // 进度管理
  markModuleCompleted: (moduleId: string) => void;
  markSectionCompleted: (sectionId: string) => void;
  markExampleCompleted: (exampleId: string) => void;

  // 测试会话
  startTest: () => void;
  submitAnswer: (answer: UserAnswer) => void;
  completeTest: () => void;
  getTestScore: () => number;

  // 学习时长
  addStudyTime: (minutes: number) => void;
  setLastAccessedModule: (moduleId: string) => void;

  reset: () => void;
}

const initialProgress: LearningProgress = {
  completedModules: [],
  completedSections: [],
  completedExamples: [],
  testSessions: [],
  totalStudyTime: 0,
};

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      progress: initialProgress,
      currentSession: null,

      markModuleCompleted: (moduleId) => {
        set((state) => ({
          progress: {
            ...state.progress,
            completedModules: [
              ...new Set([...state.progress.completedModules, moduleId]),
            ],
          },
        }));
      },

      markSectionCompleted: (sectionId) => {
        set((state) => ({
          progress: {
            ...state.progress,
            completedSections: [
              ...new Set([...state.progress.completedSections, sectionId]),
            ],
          },
        }));
      },

      markExampleCompleted: (exampleId) => {
        set((state) => ({
          progress: {
            ...state.progress,
            completedExamples: [
              ...new Set([...state.progress.completedExamples, exampleId]),
            ],
          },
        }));
      },

      startTest: () => {
        const session: TestSession = {
          id: `test_${Date.now()}`,
          startTime: Date.now(),
          answers: [],
          totalScore: 0,
          status: 'in-progress',
        };
        set({ currentSession: session });
      },

      submitAnswer: (answer) => {
        const session = get().currentSession;
        if (!session) return;

        set({
          currentSession: {
            ...session,
            answers: [...session.answers, answer],
          },
        });
      },

      completeTest: () => {
        const session = get().currentSession;
        if (!session) return;

        const totalScore = session.answers.reduce(
          (sum, answer) => sum + answer.result.score,
          0
        );

        const completedSession: TestSession = {
          ...session,
          endTime: Date.now(),
          totalScore,
          status: 'completed',
        };

        set((state) => ({
          currentSession: null,
          progress: {
            ...state.progress,
            testSessions: [...state.progress.testSessions, completedSession],
          },
        }));
      },

      getTestScore: () => {
        const session = get().currentSession;
        if (!session) return 0;
        return session.answers.reduce(
          (sum, answer) => sum + answer.result.score,
          0
        );
      },

      addStudyTime: (minutes) => {
        set((state) => ({
          progress: {
            ...state.progress,
            totalStudyTime: state.progress.totalStudyTime + minutes,
          },
        }));
      },

      setLastAccessedModule: (moduleId) => {
        set((state) => ({
          progress: {
            ...state.progress,
            lastAccessedModule: moduleId,
          },
        }));
      },

      reset: () => {
        set({
          progress: initialProgress,
          currentSession: null,
        });
      },
    }),
    {
      name: 'promptlearning-storage',
    }
  )
);
