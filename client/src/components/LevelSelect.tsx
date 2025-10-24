import { motion } from 'framer-motion';
import { Lock, Check, Star, Play } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { chapter1Levels, chapter2Levels, chapter3Levels } from '../data/levels';
import type { LevelConfig } from '../types/game';

interface LevelSelectProps {
  onSelectLevel: (levelId: string) => void;
}

export const LevelSelect = ({ onSelectLevel }: LevelSelectProps) => {
  const { userProgress } = useGameStore();

  const isLevelUnlocked = (level: LevelConfig): boolean => {
    if (!level.unlockCondition?.requiredLevels) return true;

    return level.unlockCondition.requiredLevels.every(reqId =>
      userProgress.completedLevels.includes(reqId)
    );
  };

  const isLevelCompleted = (levelId: string): boolean => {
    return userProgress.completedLevels.includes(levelId);
  };

  return (
    <div className="min-h-screen bg-cyber-dark p-8">
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-4xl font-heading text-cyber-blue mb-2">
          PromptSpace
        </h1>
        <p className="text-gray-400">提示词工程学习平台 - PromptQuest游戏模块</p>
      </header>

      {/* User Stats */}
      <div className="grid grid-cols-4 gap-4 mb-12">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="cyber-border p-6 rounded-lg bg-cyber-blue/5"
        >
          <div className="text-2xl font-bold text-cyber-blue">{userProgress.level}</div>
          <div className="text-sm text-gray-400">等级</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="cyber-border p-6 rounded-lg bg-cyber-purple/5"
        >
          <div className="text-2xl font-bold text-cyber-purple-light">{userProgress.exp}</div>
          <div className="text-sm text-gray-400">经验值</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="cyber-border p-6 rounded-lg bg-green-500/5"
        >
          <div className="text-2xl font-bold text-green-400">
            {userProgress.completedLevels.length}
          </div>
          <div className="text-sm text-gray-400">已完成关卡</div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="cyber-border p-6 rounded-lg bg-cyber-yellow/5"
        >
          <div className="text-2xl font-bold text-cyber-yellow">
            {userProgress.statistics.totalTokensUsed}
          </div>
          <div className="text-sm text-gray-400">消耗Tokens</div>
        </motion.div>
      </div>

      {/* Chapter 1 */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 cyber-border rounded-lg bg-cyber-blue/10 flex items-center justify-center">
            <span className="text-xl font-heading text-cyber-blue">01</span>
          </div>
          <div>
            <h2 className="text-2xl font-heading text-white">Chapter 1</h2>
            <p className="text-gray-400">消失的数据 - 精确控制的艺术</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapter1Levels.map((level, index) => {
            const unlocked = isLevelUnlocked(level);
            const completed = isLevelCompleted(level.id);

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={unlocked ? { scale: 1.02, y: -4 } : {}}
                className={`cyber-border rounded-lg p-6 relative overflow-hidden ${unlocked
                    ? 'bg-cyber-dark/50 cursor-pointer hover:cyber-glow'
                    : 'bg-gray-900/30 cursor-not-allowed opacity-50'
                  }`}
                onClick={() => unlocked && onSelectLevel(level.id)}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 text-6xl font-bold opacity-5">
                  {level.order}
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {completed ? (
                    <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-400" />
                    </div>
                  ) : !unlocked ? (
                    <div className="w-8 h-8 rounded-full bg-gray-700/50 border border-gray-600 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-gray-500" />
                    </div>
                  ) : null}
                </div>

                {/* Level Info */}
                <div className="mb-4">
                  <div className="text-sm text-cyber-blue font-mono mb-2">
                    Level {level.chapter}-{level.order}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {level.title}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < level.difficulty
                            ? 'text-cyber-yellow fill-cyber-yellow'
                            : 'text-gray-600'
                          }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Type Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyber-purple/20 border border-cyber-purple/30 text-xs text-cyber-purple-light mb-4">
                  {level.type === 'format_control' && '精确控制'}
                  {level.type === 'language_constraint' && '语言约束'}
                  {level.type === 'logic_reasoning' && '逻辑推理'}
                  {level.type === 'info_extraction' && '信息提取'}
                  {level.type === 'creative_thinking' && '创意思维'}
                </div>

                {/* Rewards */}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>+{level.rewards[0].amount} EXP</span>
                  {level.rewards.some(r => r.type === 'badge') && (
                    <span className="text-cyber-yellow">🏆 徽章</span>
                  )}
                </div>

                {/* Play Button for unlocked levels */}
                {unlocked && !completed && (
                  <div className="mt-4 flex items-center gap-2 text-cyber-blue text-sm font-semibold">
                    <Play className="w-4 h-4" />
                    <span>开始挑战</span>
                  </div>
                )}

                {completed && (
                  <div className="mt-4 flex items-center gap-2 text-green-400 text-sm">
                    <Check className="w-4 h-4" />
                    <span>重新挑战</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Chapter 2 */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 cyber-border rounded-lg bg-cyber-purple/10 flex items-center justify-center">
            <span className="text-xl font-heading text-cyber-purple-light">02</span>
          </div>
          <div>
            <h2 className="text-2xl font-heading text-white">Chapter 2</h2>
            <p className="text-gray-400">被遗忘的记忆 - 上下文理解与角色扮演</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapter2Levels.map((level, index) => {
            const unlocked = isLevelUnlocked(level);
            const completed = isLevelCompleted(level.id);

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={unlocked ? { scale: 1.02, y: -4 } : {}}
                className={`cyber-border rounded-lg p-6 relative overflow-hidden ${
                  unlocked
                    ? 'bg-cyber-dark/50 cursor-pointer hover:cyber-glow'
                    : 'bg-gray-900/30 cursor-not-allowed opacity-50'
                  }`}
                onClick={() => unlocked && onSelectLevel(level.id)}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 text-6xl font-bold opacity-5">
                  {level.order}
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {completed ? (
                    <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-400" />
                    </div>
                  ) : !unlocked ? (
                    <div className="w-8 h-8 rounded-full bg-gray-700/50 border border-gray-600 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-gray-500" />
                    </div>
                  ) : null}
                </div>

                {/* Level Info */}
                <div className="mb-4">
                  <div className="text-sm text-cyber-purple-light font-mono mb-2">
                    Level {level.chapter}-{level.order}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {level.title}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < level.difficulty
                            ? 'text-cyber-yellow fill-cyber-yellow'
                            : 'text-gray-600'
                          }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Type Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-cyber-purple/20 border border-cyber-purple/30 text-xs text-cyber-purple-light mb-4">
                  {level.type === 'role_play' && '角色扮演'}
                  {level.type === 'context_understanding' && '上下文理解'}
                  {level.type === 'logic_reasoning' && '逻辑推理'}
                  {level.type === 'sentiment_analysis' && '情感分析'}
                  {level.type === 'creative_generation' && '创意生成'}
                </div>

                {/* Rewards */}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>+{level.rewards[0].amount} EXP</span>
                  {level.rewards.some(r => r.type === 'badge') && (
                    <span className="text-cyber-yellow">🏆 徽章</span>
                  )}
                </div>

                {/* Play Button for unlocked levels */}
                {unlocked && !completed && (
                  <div className="mt-4 flex items-center gap-2 text-cyber-purple-light text-sm font-semibold">
                    <Play className="w-4 h-4" />
                    <span>开始挑战</span>
                  </div>
                )}

                {completed && (
                  <div className="mt-4 flex items-center gap-2 text-green-400 text-sm">
                    <Check className="w-4 h-4" />
                    <span>重新挑战</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Chapter 3 */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 cyber-border rounded-lg bg-red-500/10 flex items-center justify-center">
            <span className="text-xl font-heading text-red-400">03</span>
          </div>
          <div>
            <h2 className="text-2xl font-heading text-white">Chapter 3</h2>
            <p className="text-gray-400">逻辑的终极推理 - 复杂问题求解</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapter3Levels.map((level, index) => {
            const unlocked = isLevelUnlocked(level);
            const completed = isLevelCompleted(level.id);

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={unlocked ? { scale: 1.02, y: -4 } : {}}
                className={`cyber-border rounded-lg p-6 relative overflow-hidden ${
                  unlocked
                    ? 'bg-cyber-dark/50 cursor-pointer hover:cyber-glow'
                    : 'bg-gray-900/30 cursor-not-allowed opacity-50'
                  }`}
                onClick={() => unlocked && onSelectLevel(level.id)}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 text-6xl font-bold opacity-5">
                  {level.order}
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  {completed ? (
                    <div className="w-8 h-8 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-400" />
                    </div>
                  ) : !unlocked ? (
                    <div className="w-8 h-8 rounded-full bg-gray-700/50 border border-gray-600 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-gray-500" />
                    </div>
                  ) : null}
                </div>

                {/* Level Info */}
                <div className="mb-4">
                  <div className="text-sm text-red-400 font-mono mb-2">
                    Level {level.chapter}-{level.order}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {level.title}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < level.difficulty
                            ? 'text-cyber-yellow fill-cyber-yellow'
                            : 'text-gray-600'
                          }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Type Badge */}
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-xs text-red-400 mb-4">
                  {level.type === 'language_constraint' && '语言约束'}
                  {level.type === 'info_extraction' && '信息提取'}
                  {level.type === 'sentiment_analysis' && '情感分析'}
                  {level.type === 'context_understanding' && '上下文理解'}
                  {level.type === 'creative_thinking' && '创意思维'}
                </div>

                {/* Rewards */}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>+{level.rewards[0].amount} EXP</span>
                  {level.rewards.some(r => r.type === 'badge') && (
                    <span className="text-cyber-yellow">🏆 徽章</span>
                  )}
                </div>

                {/* Play Button for unlocked levels */}
                {unlocked && !completed && (
                  <div className="mt-4 flex items-center gap-2 text-red-400 text-sm font-semibold">
                    <Play className="w-4 h-4" />
                    <span>开始挑战</span>
                  </div>
                )}

                {completed && (
                  <div className="mt-4 flex items-center gap-2 text-green-400 text-sm">
                    <Check className="w-4 h-4" />
                    <span>重新挑战</span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Coming Soon */}
      <section className="cyber-border rounded-lg p-12 bg-cyber-dark/30 text-center">
        <div className="text-6xl mb-4">🚀</div>
        <h3 className="text-2xl font-heading text-gray-400 mb-2">更多章节即将到来</h3>
        <p className="text-gray-500">Chapter 4 及更多精彩内容正在开发中...</p>
      </section>
    </div>
  );
};
