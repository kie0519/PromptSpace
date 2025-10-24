// PromptLearning 类型定义

// 课程章节
export interface LessonSection {
  id: string;
  title: string;
  content: string; // Markdown 格式内容
  order: number;
}

// 交互式示例
export interface InteractiveExample {
  id: string;
  title: string;
  description: string;
  defaultPrompt: string;
  technique: PromptTechnique;
  order: number;
}

// 提示词技巧类型
export type PromptTechnique =
  | 'zero-shot'
  | 'one-shot'
  | 'few-shot'
  | 'zero-shot-cot'
  | 'few-shot-cot'
  | 'langgpt'
  | 'crispe'
  | 'co-star'
  | 'icio';

// 课程模块
export interface LearningModule {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  description: string;
  sections: LessonSection[];
  examples: InteractiveExample[];
  order: number;
  completed?: boolean;
}

// 测试题目
export interface TestQuestion {
  id: string;
  number: number; // 题号 1-15
  background: string; // 题目背景
  description: string; // 题目描述
  inputConstraints: string; // 输入要求
  outputConstraints: string; // 输出要求
  dataset?: string; // 数据集（可选）
  evaluationCriteria: string; // 评判标准
  points: number; // 分值
  validator: (prompt: string, response: string) => ValidationResult;
}

// 验证结果
export interface ValidationResult {
  passed: boolean;
  message: string;
  score: number;
}

// 用户答案
export interface UserAnswer {
  questionId: string;
  prompt: string;
  llmResponse: string;
  result: ValidationResult;
  timestamp: number;
  duration: number; // 毫秒
}

// 测试会话
export interface TestSession {
  id: string;
  startTime: number;
  endTime?: number;
  answers: UserAnswer[];
  totalScore: number;
  status: 'not-started' | 'in-progress' | 'completed';
}

// 学习进度
export interface LearningProgress {
  completedModules: string[]; // 完成的模块 ID
  completedSections: string[]; // 完成的章节 ID
  completedExamples: string[]; // 完成的示例 ID
  testSessions: TestSession[]; // 测试记录
  lastAccessedModule?: string;
  totalStudyTime: number; // 总学习时长（分钟）
}
