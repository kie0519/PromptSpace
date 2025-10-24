import { useState, useEffect } from 'react';
import { BookOpen, Play, CheckCircle, Clock, Award, ChevronRight } from 'lucide-react';
import { useSidebarStore } from '../hooks/useSidebar';
import { useLearningStore } from '../store/learningStore';
import { useSettingsStore } from '../store/settingsStore';
import { Sidebar } from '../components/Sidebar';
import { learningModules } from '../data/learningContent';
import { GLMService } from '../services/glmService';
import ReactMarkdown from 'react-markdown';

type ViewMode = 'modules' | 'learning' | 'test';

export function PromptLearning() {
  const { collapsed } = useSidebarStore();
  const { progress, markSectionCompleted, markExampleCompleted, addStudyTime } = useLearningStore();
  const { settings } = useSettingsStore();

  const [viewMode, setViewMode] = useState<ViewMode>('modules');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [selectedSectionIndex, setSelectedSectionIndex] = useState(0);
  const [selectedExampleIndex, setSelectedExampleIndex] = useState(0);
  const [userPrompt, setUserPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [studyStartTime] = useState(Date.now());

  const selectedModule = selectedModuleId
    ? learningModules.find((m) => m.id === selectedModuleId)
    : null;

  // 记录学习时长
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - studyStartTime) / 60000);
      if (elapsed > 0) {
        addStudyTime(elapsed);
      }
    }, 60000); // 每分钟更新一次

    return () => clearInterval(interval);
  }, [studyStartTime, addStudyTime]);

  const handleModuleSelect = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    setSelectedSectionIndex(0);
    setSelectedExampleIndex(0);
    setViewMode('learning');
  };

  const handleRunExample = async () => {
    if (!userPrompt.trim() || !settings.apiKey) {
      alert('请输入提示词并配置 API Key');
      return;
    }

    setIsRunning(true);
    setOutput('');

    const glmService = new GLMService(settings.apiKey);

    try {
      await glmService.executeStream(
        userPrompt,
        {
          model: 'glm-4.5',
          temperature: 0.6,
          topP: 0.95,
          maxTokens: 2048,
          stream: true,
          doSample: true,
          responseFormat: 'text',
        },
        {
          onContent: (content) => {
            setOutput((prev) => prev + content);
          },
          onComplete: () => {
            setIsRunning(false);
            if (selectedModule && selectedModule.examples[selectedExampleIndex]) {
              markExampleCompleted(selectedModule.examples[selectedExampleIndex].id);
            }
          },
          onError: (error) => {
            setOutput(`错误: ${error.message}`);
            setIsRunning(false);
          },
        }
      );
    } catch (error) {
      setOutput(`错误: ${error instanceof Error ? error.message : String(error)}`);
      setIsRunning(false);
    }
  };

  const currentSection = selectedModule?.sections[selectedSectionIndex];
  const currentExample = selectedModule?.examples[selectedExampleIndex];

  // 初始化示例提示词
  useEffect(() => {
    if (currentExample) {
      setUserPrompt(currentExample.defaultPrompt);
      setOutput('');
    }
  }, [currentExample]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Sidebar />

      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        {/* Header */}
        <div className="fixed top-0 right-0 left-0 z-30 backdrop-blur-md bg-black/50 border-b border-gray-800" style={{ marginLeft: collapsed ? '4rem' : '16rem' }}>
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold bg-gradient-to-r from-green-400 to-teal-600 bg-clip-text text-transparent">
                PromptLearning
              </h1>
              {selectedModule && viewMode === 'learning' && (
                <>
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                  <span className="text-sm text-gray-400">{selectedModule.title}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{progress.totalStudyTime} 分钟</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>{progress.completedModules.length}/{learningModules.length} 模块</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="pt-[57px] min-h-screen">
          {viewMode === 'modules' && (
            <div className="p-8">
              <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">系统学习提示词工程</h2>
                  <p className="text-gray-400">
                    通过结构化的课程，从零开始掌握提示词工程的核心技巧
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {learningModules.map((module, index) => {
                    const isCompleted = progress.completedModules.includes(module.id);
                    const completedSections = module.sections.filter((s) =>
                      progress.completedSections.includes(s.id)
                    ).length;

                    return (
                      <div
                        key={module.id}
                        onClick={() => handleModuleSelect(module.id)}
                        className="relative bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6 cursor-pointer hover:border-green-500 transition-all hover:shadow-lg hover:shadow-green-500/20"
                      >
                        {isCompleted && (
                          <div className="absolute top-4 right-4">
                            <CheckCircle className="w-6 h-6 text-green-400" />
                          </div>
                        )}

                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-teal-600">
                            <BookOpen className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xs text-gray-500 mb-1">
                              模块 {index + 1}
                            </div>
                            <h3 className="text-xl font-bold mb-1">{module.title}</h3>
                            <p className="text-sm text-gray-400">{module.subtitle}</p>
                          </div>
                        </div>

                        <p className="text-sm text-gray-300 mb-4">
                          {module.description}
                        </p>

                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>
                            {completedSections}/{module.sections.length} 章节完成
                          </span>
                          <span>{module.examples.length} 个示例</span>
                        </div>

                        <div className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-500 to-teal-600 transition-all"
                            style={{
                              width: `${(completedSections / module.sections.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {viewMode === 'learning' && selectedModule && (
            <div className="flex h-[calc(100vh-57px)]">
              {/* Left: Content */}
              <div className="w-1/2 border-r border-gray-800 overflow-y-auto">
                {/* Tabs */}
                <div className="border-b border-gray-800 bg-gray-900 sticky top-0 z-10">
                  <div className="flex">
                    {selectedModule.sections.map((section, index) => (
                      <button
                        key={section.id}
                        onClick={() => {
                          setSelectedSectionIndex(index);
                          markSectionCompleted(section.id);
                        }}
                        className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                          selectedSectionIndex === index
                            ? 'bg-gray-800 text-white border-b-2 border-green-500'
                            : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                        }`}
                      >
                        {progress.completedSections.includes(section.id) && (
                          <CheckCircle className="w-4 h-4 inline mr-1 text-green-400" />
                        )}
                        {section.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {currentSection && (
                    <div className="prose prose-invert prose-green max-w-none">
                      <ReactMarkdown>{currentSection.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Interactive Examples */}
              <div className="w-1/2 flex flex-col bg-gray-900">
                <div className="border-b border-gray-800 p-4">
                  <h3 className="font-semibold text-white mb-2">交互式示例</h3>
                  <div className="flex gap-2 flex-wrap">
                    {selectedModule.examples.map((example, index) => (
                      <button
                        key={example.id}
                        onClick={() => setSelectedExampleIndex(index)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                          selectedExampleIndex === index
                            ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white'
                            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        }`}
                      >
                        {progress.completedExamples.includes(example.id) && '✓ '}
                        {example.title}
                      </button>
                    ))}
                  </div>
                </div>

                {currentExample && (
                  <div className="flex-1 flex flex-col p-4 overflow-hidden">
                    <div className="mb-3">
                      <p className="text-sm text-gray-400">{currentExample.description}</p>
                    </div>

                    <div className="flex-1 flex flex-col gap-3 overflow-hidden">
                      <div className="flex-1 flex flex-col min-h-0">
                        <label className="text-xs font-semibold text-gray-400 mb-1">
                          编辑提示词
                        </label>
                        <textarea
                          value={userPrompt}
                          onChange={(e) => setUserPrompt(e.target.value)}
                          className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors resize-none font-mono"
                          placeholder="输入你的提示词..."
                        />
                      </div>

                      <button
                        onClick={handleRunExample}
                        disabled={isRunning || !settings.apiKey}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-teal-600 hover:shadow-lg transition-all text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Play className="w-4 h-4" />
                        {isRunning ? '运行中...' : '运行示例'}
                      </button>

                      <div className="flex-1 flex flex-col min-h-0">
                        <label className="text-xs font-semibold text-gray-400 mb-1">
                          AI 输出
                        </label>
                        <div className="flex-1 px-3 py-2 bg-black/40 border border-gray-700 rounded-lg overflow-y-auto">
                          {output ? (
                            <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                              {output}
                            </pre>
                          ) : (
                            <p className="text-sm text-gray-600 italic">
                              {isRunning ? '正在生成...' : '运行结果将显示在这里'}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {!settings.apiKey && (
                      <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <p className="text-xs text-yellow-400">
                          ⚠️ 请先在设置中配置 GLM API Key 才能运行示例
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Back Button (when in learning mode) */}
        {viewMode === 'learning' && (
          <button
            onClick={() => setViewMode('modules')}
            className="fixed bottom-8 right-8 px-6 py-3 rounded-full bg-gradient-to-r from-green-500 to-teal-600 hover:shadow-lg transition-all text-white font-semibold"
          >
            返回模块列表
          </button>
        )}
      </div>

      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none scanline opacity-10 z-50" />
    </div>
  );
}
