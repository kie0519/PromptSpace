import { Heart, Eye, Tag, Copy, ExternalLink } from 'lucide-react';
import type { Prompt } from '../types/prompt';

interface PromptCardProps {
  prompt: Prompt;
  onSelect: (prompt: Prompt) => void;
  onLike: (id: string) => void;
}

export function PromptCard({ prompt, onSelect, onLike }: PromptCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'text':
        return 'from-cyan-500 to-blue-600';
      case 'image':
        return 'from-purple-500 to-pink-600';
      case 'video':
        return 'from-orange-500 to-red-600';
      case 'multimodal':
        return 'from-green-500 to-teal-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'text':
        return '文本';
      case 'image':
        return '图像';
      case 'video':
        return '视频';
      case 'multimodal':
        return '多模态';
      default:
        return category;
    }
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.content);
    // TODO: 显示复制成功提示
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLike(prompt.id);
  };

  return (
    <div
      onClick={() => onSelect(prompt)}
      className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-500 transition-all duration-300 cursor-pointer hover:scale-[1.02] hover:shadow-xl"
    >
      {/* 顶部：分类标签和操作按钮 */}
      <div className="flex items-start justify-between mb-4">
        <div
          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getCategoryColor(
            prompt.category
          )} text-white`}
        >
          {getCategoryLabel(prompt.category)}
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
            title="复制提示词"
          >
            <Copy className="w-4 h-4 text-gray-300" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(prompt);
            }}
            className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors"
            title="查看详情"
          >
            <ExternalLink className="w-4 h-4 text-gray-300" />
          </button>
        </div>
      </div>

      {/* 标题 */}
      <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
        {prompt.title}
      </h3>

      {/* 描述 */}
      {prompt.description && (
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {prompt.description}
        </p>
      )}

      {/* 内容预览 */}
      <div className="bg-black/30 rounded-lg p-4 mb-4 relative overflow-hidden">
        <div className="text-sm text-gray-300 line-clamp-3 font-mono">
          {prompt.content}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* 标签 */}
      <div className="flex flex-wrap gap-2 mb-4">
        {prompt.tags.slice(0, 3).map((tag) => (
          <div
            key={tag}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-700/50 text-xs text-gray-300"
          >
            <Tag className="w-3 h-3" />
            {tag}
          </div>
        ))}
        {prompt.tags.length > 3 && (
          <div className="inline-flex items-center px-2 py-1 text-xs text-gray-400">
            +{prompt.tags.length - 3}
          </div>
        )}
      </div>

      {/* 底部：统计信息 */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{prompt.views}</span>
          </div>
          <button
            onClick={handleLike}
            className="flex items-center gap-1 hover:text-pink-400 transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${prompt.likes > 0 ? 'fill-pink-400 text-pink-400' : ''}`}
            />
            <span>{prompt.likes}</span>
          </button>
        </div>

        {prompt.isOwn && (
          <div className="px-2 py-1 rounded bg-cyan-500/20 text-xs text-cyan-400">
            我的
          </div>
        )}
      </div>
    </div>
  );
}
