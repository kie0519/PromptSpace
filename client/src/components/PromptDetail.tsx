import { X, Copy, Heart, Eye, Tag, Trash2, Play, Code2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Prompt } from '../types/prompt';

interface PromptDetailProps {
  prompt: Prompt;
  onClose: () => void;
  onLike: (id: string) => void;
  onDelete?: (id: string) => void;
  onUse?: (prompt: Prompt) => void;
}

export function PromptDetail({
  prompt,
  onClose,
  onLike,
  onDelete,
  onUse,
}: PromptDetailProps) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'text':
        return '文本生成';
      case 'image':
        return '图像生成';
      case 'video':
        return '视频生成';
      case 'multimodal':
        return '多模态';
      default:
        return category;
    }
  };

  const handleOpenInStudio = () => {
    // 将提示词数据存储到 sessionStorage，供 Studio 读取
    sessionStorage.setItem('promptToLoad', JSON.stringify(prompt));
    navigate('/studio');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-700">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-white">{prompt.title}</h2>
              {prompt.isOwn && (
                <span className="px-2 py-1 rounded bg-cyan-500/20 text-xs text-cyan-400">
                  我的提示词
                </span>
              )}
            </div>
            {prompt.description && (
              <p className="text-gray-400">{prompt.description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* 分类和标签 */}
          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-2">分类</h3>
            <div className="inline-flex px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
              {getCategoryLabel(prompt.category)}
            </div>
          </div>

          {/* 标签 */}
          {prompt.tags.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2">标签</h3>
              <div className="flex flex-wrap gap-2">
                {prompt.tags.map((tag) => (
                  <div
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-gray-700 text-sm text-gray-300"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 提示词内容 */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-gray-400">提示词内容</h3>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-sm"
              >
                <Copy className="w-4 h-4" />
                {copied ? '已复制' : '复制'}
              </button>
            </div>
            <div className="bg-black/40 rounded-lg p-4 border border-gray-700">
              <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                {prompt.content}
              </pre>
            </div>
          </div>

          {/* 模型参数 */}
          {prompt.modelParams && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2">
                推荐参数
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {prompt.modelParams.model && (
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-1">模型</div>
                    <div className="text-sm font-semibold text-white">
                      {prompt.modelParams.model}
                    </div>
                  </div>
                )}
                {prompt.modelParams.temperature !== undefined && (
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-1">Temperature</div>
                    <div className="text-sm font-semibold text-white">
                      {prompt.modelParams.temperature}
                    </div>
                  </div>
                )}
                {prompt.modelParams.topP !== undefined && (
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-1">Top P</div>
                    <div className="text-sm font-semibold text-white">
                      {prompt.modelParams.topP}
                    </div>
                  </div>
                )}
                {prompt.modelParams.maxTokens !== undefined && (
                  <div className="bg-gray-700/50 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-1">Max Tokens</div>
                    <div className="text-sm font-semibold text-white">
                      {prompt.modelParams.maxTokens}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 测试数据 */}
          {prompt.testData && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2">
                测试输入
              </h3>
              <div className="bg-black/40 rounded-lg p-4 border border-gray-700">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                  {prompt.testData}
                </pre>
              </div>
            </div>
          )}

          {/* 示例输出 */}
          {prompt.resultExample && (
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2">
                示例输出
              </h3>
              <div className="bg-black/40 rounded-lg p-4 border border-gray-700">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                  {prompt.resultExample}
                </pre>
              </div>
            </div>
          )}

          {/* 统计信息 */}
          <div className="flex items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{prompt.views} 次查看</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart
                className={`w-4 h-4 ${prompt.likes > 0 ? 'fill-pink-400 text-pink-400' : ''}`}
              />
              <span>{prompt.likes} 个喜欢</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-6 border-t border-gray-700 bg-gray-900/50">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onLike(prompt.id)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 transition-colors text-white font-semibold"
            >
              <Heart className="w-4 h-4" />
              喜欢
            </button>
            {prompt.isOwn && onDelete && (
              <button
                onClick={() => {
                  if (confirm('确定要删除这个提示词吗？')) {
                    onDelete(prompt.id);
                    onClose();
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors text-white font-semibold"
              >
                <Trash2 className="w-4 h-4" />
                删除
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenInStudio}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 hover:shadow-lg transition-all text-white font-semibold"
            >
              <Code2 className="w-4 h-4" />
              在 Studio 中打开
            </button>
            {onUse && (
              <button
                onClick={() => onUse(prompt)}
                className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg transition-all text-white font-semibold"
              >
                <Play className="w-4 h-4" />
                使用此提示词
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
