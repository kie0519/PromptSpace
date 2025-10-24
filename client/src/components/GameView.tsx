import { useState, useEffect, useRef } from 'react';
import { Send, Lightbulb, Trophy, Zap, Home, ArrowRight, ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { useSettingsStore } from '../store/settingsStore';
import { getLevelById, allLevels } from '../data/levels';
import { dialogEngine } from '../services/dialogEngine';
import { motion, AnimatePresence } from 'framer-motion';
import { SettingsModal } from './SettingsModal';

interface GameViewProps {
  onBackToMenu: () => void;
}

export const GameView = ({ onBackToMenu }: GameViewProps) => {
  const {
    currentLevelId,
    messages,
    userProgress,
    isLoading,
    showHints,
    addMessage,
    addAttempt,
    updateStatistics,
    completeLevel,
    unlockHint,
    setLoading,
    toggleHints,
    setCurrentLevel,
  } = useGameStore();

  const { isConfigured } = useSettingsStore();

  const [userInput, setUserInput] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [streamingContent, setStreamingContent] = useState(''); // 流式输出的临时内容
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const currentLevel = currentLevelId ? getLevelById(currentLevelId) : null;
  const isLevelComplete = currentLevelId ? userProgress.completedLevels.includes(currentLevelId) : false;

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 自动聚焦输入框
  useEffect(() => {
    if (!isLoading) {
      inputRef.current?.focus();
    }
  }, [isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || !currentLevel || isLoading) return;

    // 检查是否已配置 API Key
    if (!isConfigured()) {
      setShowSettingsModal(true);
      return;
    }

    const prompt = userInput.trim();
    setUserInput('');
    setLoading(true);
    setStreamingContent(''); // 清空之前的流式内容

    // 添加用户消息
    addMessage({
      role: 'user',
      content: prompt,
    });

    try {
      // 调用对话引擎，传入流式回调
      const response = await dialogEngine.processPrompt(
        currentLevel.id,
        prompt,
        (chunk) => {
          // 流式更新内容
          setStreamingContent(prev => prev + chunk);
        }
      );

      // 清空流式内容，添加完整的Echo响应
      setStreamingContent('');
      addMessage({
        role: 'echo',
        content: response.llmResponse,
      });

      // 记录尝试
      addAttempt({
        levelId: currentLevel.id,
        prompt,
        response: response.llmResponse,
        validation: response.validation,
        tokensUsed: response.tokensUsed,
      });

      // 更新统计
      updateStatistics(response.tokensUsed, response.validation.success);

      // 如果成功，显示反馈
      if (response.validation.success) {
        setTimeout(() => {
          addMessage({
            role: 'system',
            content: response.validation.feedback || '🎉 太棒了！关卡完成！',
          });

          // 完成关卡 - 根据关卡类型给予技能点
          const skillPoints: any = {};
          if (currentLevel.type === 'format_control') {
            skillPoints.format_control = 1;
          } else if (currentLevel.type === 'language_constraint') {
            skillPoints.format_control = 1;
          } else if (currentLevel.type === 'logic_reasoning') {
            skillPoints.semantic_understanding = 1;
          } else if (currentLevel.type === 'info_extraction') {
            skillPoints.structured_output = 1;
          }

          const expReward = currentLevel.rewards.find(r => r.type === 'exp')?.amount || 10;
          completeLevel(currentLevel.id, expReward, skillPoints);

          // 显示成功模态框
          setShowSuccessModal(true);
        }, 500);
      } else {
        // 显示提示
        if (response.validation.hint) {
          setTimeout(() => {
            addMessage({
              role: 'system',
              content: `💡 ${response.validation.hint}`,
            });
          }, 500);
        }
      }
    } catch (error) {
      addMessage({
        role: 'system',
        content: '⚠️ 出错了，请稍后再试。',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockHint = (hintIndex: number) => {
    if (!currentLevel) return;

    const hint = currentLevel.hints[hintIndex];
    const hintKey = `${currentLevel.id}_${hintIndex}`;

    // 检查是否已解锁
    if (userProgress.unlockedHints[hintKey]) {
      return;
    }

    // 检查tokens是否足够
    if (userProgress.statistics.totalTokensUsed < hint.cost) {
      addMessage({
        role: 'system',
        content: `❌ Token不足！需要 ${hint.cost} tokens，当前只有 ${userProgress.statistics.totalTokensUsed} tokens。`,
      });
      return;
    }

    unlockHint(currentLevel.id, hintIndex);
    addMessage({
      role: 'system',
      content: `💡 提示已解锁：${hint.text}`,
    });
  };

  const handleNextLevel = () => {
    if (!currentLevel) return;

    // 找到下一个关卡
    const currentIndex = allLevels.findIndex(l => l.id === currentLevel.id);
    if (currentIndex < allLevels.length - 1) {
      const nextLevel = allLevels[currentIndex + 1];
      setCurrentLevel(nextLevel.id);
      setShowSuccessModal(false);
    } else {
      // 已经是最后一关
      onBackToMenu();
    }
  };

  const handlePrevLevel = () => {
    if (!currentLevel) return;
    const currentIndex = allLevels.findIndex(l => l.id === currentLevel.id);
    if (currentIndex > 0) {
      const prevLevel = allLevels[currentIndex - 1];
      setCurrentLevel(prevLevel.id);
    }
  };

  const handleNextLevelNav = () => {
    if (!currentLevel) return;
    const currentIndex = allLevels.findIndex(l => l.id === currentLevel.id);
    if (currentIndex < allLevels.length - 1) {
      const nextLevel = allLevels[currentIndex + 1];
      setCurrentLevel(nextLevel.id);
    }
  };

  // 计算当前关卡的位置
  const currentLevelIndex = currentLevel ? allLevels.findIndex(l => l.id === currentLevel.id) : -1;
  const hasPrevLevel = currentLevelIndex > 0;
  const hasNextLevel = currentLevelIndex < allLevels.length - 1;

  if (!currentLevel) {
    return (
      <div className="h-screen flex items-center justify-center bg-cyber-dark">
        <div className="text-center">
          <p className="text-gray-400 mb-4">请选择一个关卡开始游戏</p>
          <button onClick={onBackToMenu} className="cyber-button">
            返回主菜单
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-cyber-dark">
      {/* Header */}
      <header className="cyber-border border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToMenu}
            className="cyber-button text-sm p-2"
            title="返回主菜单"
          >
            <Home className="w-4 h-4" />
          </button>

          {/* 上一关/下一关导航 */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevLevel}
              disabled={!hasPrevLevel}
              className="cyber-button text-sm p-2 disabled:opacity-30 disabled:cursor-not-allowed"
              title="上一关"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextLevelNav}
              disabled={!hasNextLevel}
              className="cyber-button text-sm p-2 disabled:opacity-30 disabled:cursor-not-allowed"
              title="下一关"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div>
            <h1 className="text-xl font-heading text-cyber-blue">
              {currentLevel.chapter}-{currentLevel.order}: {currentLevel.title}
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              难度: {'⭐'.repeat(currentLevel.difficulty)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm">
            <Trophy className="w-4 h-4 text-cyber-yellow" />
            <span>EXP: {userProgress.exp}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Zap className="w-4 h-4 text-cyber-blue" />
            <span>{userProgress.statistics.totalTokensUsed} tokens</span>
          </div>
          <button
            onClick={toggleHints}
            className={`cyber-button text-sm ${showHints ? 'bg-cyber-blue/20' : ''}`}
          >
            <Lightbulb className="w-4 h-4 inline mr-1" />
            提示
          </button>
          <button
            onClick={() => setShowSettingsModal(true)}
            className="cyber-button text-sm"
            title="API配置"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Story & Objective */}
        <aside className="w-80 cyber-border border-r p-6 overflow-y-auto">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-cyber-purple-light mb-3">📖 案件简报</h2>
            <div className="text-sm text-gray-300 whitespace-pre-line leading-relaxed">
              {currentLevel.story}
            </div>
          </div>

          <div className="cyber-border p-4 rounded-lg bg-cyber-blue/5 mb-6">
            <h3 className="text-sm font-semibold text-cyber-blue mb-2">🎯 目标</h3>
            <p className="text-sm text-gray-300">{currentLevel.objectiveText}</p>
          </div>

          {isLevelComplete && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="cyber-border p-4 rounded-lg bg-green-500/10 border-green-500/30 mb-6"
            >
              <div className="flex items-center gap-2 text-green-400">
                <Trophy className="w-5 h-5" />
                <span className="font-semibold">已完成</span>
              </div>
            </motion.div>
          )}

          {/* Hints Panel */}
          <AnimatePresence>
            {showHints && currentLevel.hints.length > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <h3 className="text-sm font-semibold text-cyber-yellow mb-3">💡 可用提示</h3>
                <div className="space-y-2">
                  {currentLevel.hints.map((hint, index) => {
                    const hintKey = `${currentLevel.id}_${index}`;
                    const isUnlocked = userProgress.unlockedHints[hintKey];
                    return (
                      <div
                        key={index}
                        className="cyber-border p-3 rounded-lg bg-cyber-dark/50"
                      >
                        {isUnlocked ? (
                          <p className="text-sm text-gray-300">{hint.text}</p>
                        ) : (
                          <button
                            onClick={() => handleUnlockHint(index)}
                            className="text-sm text-cyber-yellow hover:text-cyber-blue transition-colors w-full text-left"
                          >
                            🔒 解锁提示 (消耗 {hint.cost} tokens)
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </aside>

        {/* Main Dialog Area */}
        <main className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-2xl rounded-lg p-4 ${
                    msg.role === 'user'
                      ? 'bg-cyber-blue/20 cyber-border'
                      : msg.role === 'echo'
                      ? 'bg-cyber-purple/20 cyber-border'
                      : 'bg-gray-800/50 border border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-cyber-blue">
                      {msg.role === 'user' ? '你' : msg.role === 'echo' ? 'Echo' : '系统'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="text-sm font-mono whitespace-pre-wrap break-words">
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-cyber-purple/20 cyber-border rounded-lg p-4 max-w-2xl">
                  {streamingContent ? (
                    // 显示流式内容
                    <>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-cyber-blue">Echo</span>
                        <div className="flex items-center gap-1">
                          <div className="w-1 h-1 bg-cyber-blue rounded-full animate-pulse" />
                          <div className="w-1 h-1 bg-cyber-blue rounded-full animate-pulse delay-75" />
                          <div className="w-1 h-1 bg-cyber-blue rounded-full animate-pulse delay-150" />
                        </div>
                      </div>
                      <div className="text-sm font-mono whitespace-pre-wrap break-words">
                        {streamingContent}
                        <span className="inline-block w-2 h-4 bg-cyber-blue animate-pulse ml-1" />
                      </div>
                    </>
                  ) : (
                    // 等待响应
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse" />
                      <div className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse delay-100" />
                      <div className="w-2 h-2 bg-cyber-blue rounded-full animate-pulse delay-200" />
                      <span className="text-sm text-gray-400 ml-2">Echo正在思考...</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="cyber-border border-t p-4 bg-cyber-dark/80 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <textarea
                ref={inputRef}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="输入你的提示词... (Shift+Enter 换行)"
                disabled={isLoading}
                className="cyber-input flex-1 resize-none h-20 font-mono"
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isLoading}
                className="cyber-button px-8 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>

            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
              <span>字符数: {userInput.length}</span>
              <span>尝试次数: {messages.filter((m) => m.role === 'user').length}</span>
            </div>
          </div>
        </main>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
            onClick={() => setShowSuccessModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="cyber-border cyber-glow rounded-lg p-8 bg-cyber-dark max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-heading text-cyber-blue mb-2">关卡完成！</h2>
                <p className="text-gray-400 mb-6">
                  恭喜你成功破解了这个案件！
                </p>

                <div className="cyber-border p-4 rounded-lg bg-cyber-blue/5 mb-6 text-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">获得经验:</span>
                    <span className="text-cyber-yellow font-semibold">
                      +{currentLevel.rewards.find((r) => r.type === 'exp')?.amount || 0} EXP
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">使用Tokens:</span>
                    <span className="text-cyber-blue">
                      {messages.filter((m) => m.role === 'user').length * 50}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={onBackToMenu}
                    className="cyber-button flex-1 text-sm"
                  >
                    返回主菜单
                  </button>
                  <button
                    onClick={handleNextLevel}
                    className="cyber-button flex-1 text-sm bg-cyber-blue/20"
                  >
                    下一关 <ArrowRight className="w-4 h-4 inline ml-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        isRequired={!isConfigured()}
      />
    </div>
  );
};
