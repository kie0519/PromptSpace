import { useEffect, useRef } from 'react';
import { FileCode, Save, Lightbulb } from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';

interface PromptEditorProps {
  onOptimize?: () => void;
}

export function PromptEditor({ onOptimize }: PromptEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { currentPrompt, updatePrompt, savePrompt } = useStudioStore();

  useEffect(() => {
    // 自动调整高度
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currentPrompt?.content]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updatePrompt({ content: e.target.value });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePrompt({ title: e.target.value });
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePrompt({ description: e.target.value });
  };

  const handleSave = () => {
    savePrompt();
    // TODO: 显示保存成功提示
  };

  return (
    <div className="h-full flex flex-col bg-gray-900 border-r border-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <FileCode className="w-5 h-5 text-orange-400" />
          <span className="font-semibold text-white">提示词编辑器</span>
        </div>
        <div className="flex items-center gap-2">
          {onOptimize && (
            <button
              onClick={onOptimize}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 transition-colors text-sm font-semibold"
            >
              <Lightbulb className="w-4 h-4" />
              优化
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={!currentPrompt}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 disabled:bg-gray-700 disabled:text-gray-500 transition-colors text-sm font-semibold"
          >
            <Save className="w-4 h-4" />
            保存
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {currentPrompt ? (
          <>
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">
                标题
              </label>
              <input
                type="text"
                value={currentPrompt.title}
                onChange={handleTitleChange}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="输入提示词标题..."
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">
                描述（可选）
              </label>
              <input
                type="text"
                value={currentPrompt.description}
                onChange={handleDescriptionChange}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="简要描述这个提示词的用途..."
              />
            </div>

            {/* Content Editor */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-400">
                  提示词内容
                </label>
                <span className="text-xs text-gray-500">
                  使用 {'{'}{'{'} 变量名 {'}'}{'}'}  定义占位符
                </span>
              </div>

              {/* Textarea with overlay for highlighting */}
              <div className="relative">
                <textarea
                  ref={textareaRef}
                  value={currentPrompt.content}
                  onChange={handleContentChange}
                  className="w-full min-h-[400px] px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors font-mono text-sm resize-none"
                  placeholder="在这里编写你的提示词...&#10;&#10;你可以使用 {{变量名}} 来定义占位符，例如：&#10;{{用户输入}}&#10;{{主题}}&#10;{{语气}}"
                  spellCheck={false}
                />
              </div>
            </div>

            {/* Placeholders Info */}
            {currentPrompt.placeholders.length > 0 && (
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-3">
                <h4 className="text-xs font-semibold text-gray-400 mb-2">
                  检测到的占位符：
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentPrompt.placeholders.map((placeholder) => (
                    <div
                      key={placeholder.name}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-cyan-500/20 border border-cyan-500 text-xs text-cyan-400 font-mono"
                    >
                      {'{'}{'{'}{placeholder.name}{'}'}
                      {'}'}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tips */}
            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
              <h4 className="text-xs font-semibold text-blue-400 mb-1">
                💡 提示
              </h4>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• 使用占位符可以让提示词更加灵活和可复用</li>
                <li>• 在测试面板中填写占位符的值来运行提示词</li>
                <li>• 批处理功能可以一次性处理多组数据</li>
              </ul>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <FileCode className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-sm">当前没有打开的提示词</p>
              <p className="text-xs mt-2">点击"新建"按钮创建一个新的提示词</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
