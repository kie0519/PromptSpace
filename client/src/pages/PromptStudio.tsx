import { useState, useEffect } from 'react';
import { Plus, FolderOpen, Save, Settings as SettingsIcon } from 'lucide-react';
import { useSidebarStore } from '../hooks/useSidebar';
import { useStudioStore } from '../store/studioStore';
import type { Prompt } from '../types/prompt';
import { Sidebar } from '../components/Sidebar';
import { PromptEditor } from '../components/studio/PromptEditor';
import { ModelConfig } from '../components/studio/ModelConfig';
import { TestPanel } from '../components/studio/TestPanel';
import { BatchPanel } from '../components/studio/BatchPanel';
import { HistoryPanel } from '../components/studio/HistoryPanel';
import { SettingsModal } from '../components/SettingsModal';

type ActiveTab = 'test' | 'batch' | 'history';

export function PromptStudio() {
  const { collapsed } = useSidebarStore();
  const {
    currentPrompt,
    savedPrompts,
    createPrompt,
    loadPrompt,
    deletePrompt,
  } = useStudioStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('test');
  const [showNewPromptModal, setShowNewPromptModal] = useState(false);
  const [showSavedPrompts, setShowSavedPrompts] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // 检查是否从 PromptGround 跳转过来
  useEffect(() => {
    const promptData = sessionStorage.getItem('promptToLoad');
    if (promptData) {
      try {
        const prompt: Prompt = JSON.parse(promptData);
        // 转换为 Studio 格式并创建
        createPrompt(prompt.title, prompt.content);
        // 清除 sessionStorage
        sessionStorage.removeItem('promptToLoad');
      } catch (error) {
        console.error('Failed to load prompt from Ground:', error);
      }
    }
  }, []);

  const handleNewPrompt = (title: string) => {
    createPrompt(
      title,
      '在这里编写你的提示词...\n\n你可以使用 {{变量名}} 来定义占位符。'
    );
    setShowNewPromptModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        {/* Top Toolbar */}
        <div className="fixed top-0 right-0 left-0 z-30 backdrop-blur-md bg-black/50 border-b border-gray-800" style={{ marginLeft: collapsed ? '4rem' : '16rem' }}>
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
                PromptStudio
              </h1>
              {currentPrompt && (
                <span className="text-sm text-gray-400">
                  / {currentPrompt.title}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowNewPromptModal(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 transition-colors text-sm font-semibold"
              >
                <Plus className="w-4 h-4" />
                新建
              </button>
              <button
                onClick={() => setShowSavedPrompts(!showSavedPrompts)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-sm font-semibold"
              >
                <FolderOpen className="w-4 h-4" />
                已保存 ({savedPrompts.length})
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                <SettingsIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Saved Prompts Dropdown */}
          {showSavedPrompts && savedPrompts.length > 0 && (
            <div className="absolute top-full right-6 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-lg shadow-xl max-h-96 overflow-y-auto">
              {savedPrompts.map((prompt) => (
                <div
                  key={prompt.id}
                  className="flex items-center justify-between p-3 hover:bg-gray-700 transition-colors border-b border-gray-700 last:border-0"
                >
                  <div
                    onClick={() => {
                      loadPrompt(prompt.id);
                      setShowSavedPrompts(false);
                    }}
                    className="flex-1 cursor-pointer"
                  >
                    <h4 className="text-sm font-semibold text-white">
                      {prompt.title}
                    </h4>
                    {prompt.description && (
                      <p className="text-xs text-gray-400 truncate">
                        {prompt.description}
                      </p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(prompt.updatedAt).toLocaleString('zh-CN')}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('确定要删除这个提示词吗？')) {
                        deletePrompt(prompt.id);
                      }
                    }}
                    className="ml-2 p-1.5 rounded hover:bg-red-600 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Main Layout */}
        <div className="pt-[57px] h-screen flex">
          {/* Left Panel - Editor (50%) */}
          <div className="w-1/2 border-r border-gray-800 flex flex-col">
            <PromptEditor />
          </div>

          {/* Right Panel - Config & Actions (50%) */}
          <div className="w-1/2 flex flex-col">
            {/* Top Right - Model Config (30%) */}
            <div className="h-[30%] border-b border-gray-800 overflow-y-auto">
              <ModelConfig />
            </div>

            {/* Bottom Right - Tabs (70%) */}
            <div className="h-[70%] flex flex-col">
              {/* Tab Headers */}
              <div className="flex items-center border-b border-gray-800 bg-gray-900">
                <button
                  onClick={() => setActiveTab('test')}
                  className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                    activeTab === 'test'
                      ? 'bg-gray-800 text-white border-b-2 border-green-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  测试运行
                </button>
                <button
                  onClick={() => setActiveTab('batch')}
                  className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                    activeTab === 'batch'
                      ? 'bg-gray-800 text-white border-b-2 border-blue-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  批量处理
                </button>
                <button
                  onClick={() => setActiveTab('history')}
                  className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                    activeTab === 'history'
                      ? 'bg-gray-800 text-white border-b-2 border-cyan-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  执行历史
                </button>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-hidden">
                {activeTab === 'test' && <TestPanel />}
                {activeTab === 'batch' && <BatchPanel />}
                {activeTab === 'history' && <HistoryPanel />}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Prompt Modal */}
      {showNewPromptModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 p-6">
            <h2 className="text-xl font-bold text-white mb-4">创建新提示词</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const title = formData.get('title') as string;
                if (title.trim()) {
                  handleNewPrompt(title);
                }
              }}
            >
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  标题
                </label>
                <input
                  type="text"
                  name="title"
                  autoFocus
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder="输入提示词标题..."
                  required
                />
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewPromptModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-600 text-gray-400 hover:bg-gray-700 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 hover:shadow-lg transition-all text-white font-semibold"
                >
                  创建
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />}

      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none scanline opacity-10 z-50" />
    </div>
  );
}
