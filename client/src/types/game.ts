// 游戏核心类型定义

export type LevelType =
  | 'format_control'
  | 'language_constraint'
  | 'info_extraction'
  | 'logic_reasoning'
  | 'creative_thinking'
  | 'role_play'
  | 'context_understanding'
  | 'sentiment_analysis'
  | 'creative_generation';

export type SkillType = 'format_control' | 'semantic_understanding' | 'creative' | 'structured_output';

export interface ValidationResult {
  success: boolean;
  score: number;
  hint?: string;
  feedback?: string;
}

export interface Hint {
  cost: number;
  text: string;
  unlocked?: boolean;
}

export interface Reward {
  type: 'skill_point' | 'badge' | 'exp';
  id?: string;
  amount: number;
}

export interface LevelConfig {
  id: string;
  title: string;
  chapter: number;
  order: number;
  type: LevelType;
  difficulty: 1 | 2 | 3 | 4 | 5;
  story: string;
  objectiveText: string;
  hints: Hint[];
  rewards: Reward[];
  unlockCondition?: {
    requiredLevels?: string[];
    requiredSkillLevel?: { skill: SkillType; level: number };
  };
}

export interface Message {
  id: string;
  role: 'system' | 'user' | 'assistant' | 'echo';
  content: string;
  timestamp: number;
}

export interface GameResponse {
  validation: ValidationResult;
  llmResponse: string;
  tokensUsed: number;
  message?: string;
}

export interface UserProgress {
  userId: string;
  level: number;
  exp: number;
  completedLevels: string[];
  currentLevel: string | null;
  skills: Record<SkillType, number>;
  achievements: string[];
  statistics: {
    totalPrompts: number;
    successfulPrompts: number;
    totalTokensUsed: number;
    avgTokensPerPrompt: number;
    playTime: number; // 秒
  };
  unlockedHints: Record<string, boolean>;
}

export interface LevelAttempt {
  levelId: string;
  prompt: string;
  response: string;
  validation: ValidationResult;
  tokensUsed: number;
  timestamp: number;
}
