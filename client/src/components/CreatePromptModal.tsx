import { X, Plus } from 'lucide-react';
import { useState } from 'react';
import type { CreatePromptData, PromptCategory } from '../types/prompt';

interface CreatePromptModalProps {
  onClose: () => void;
  onCreate: (data: CreatePromptData) => void;
}

export function CreatePromptModal({ onClose, onCreate }: CreatePromptModalProps) {
  const [formData, setFormData] = useState<CreatePromptData>({
    title: '',
    content: '',
    description: '',
    category: 'text',
    tags: [],
    modelParams: {
      temperature: 0.7,
      maxTokens: 2048,
    },
    testData: '',
    resultExample: '',
  });

  const [tagInput, setTagInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('请填写标题和内容');
      return;
    }
    onCreate(formData);
    onClose();
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !formData.tags.includes(tag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tag],
      });
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    });
  };

  const categories: { value: PromptCategory; label: string }[] = [
    { value: 'text', label: '文本生成' },
    { value: 'image', label: '图像生成' },
    { value: 'video', label: '视频生成' },
    { value: 'multimodal', label: '多模态' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">创建新提示词</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* 标题 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              标题 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="例如：专业代码生成助手"
              required
            />
          </div>

          {/* 描述 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              简短描述
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
              placeholder="用一句话描述这个提示词的用途"
            />
          </div>

          {/* 分类 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              分类 <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat.value })}
                  className={`px-4 py-3 rounded-lg border-2 transition-all ${
                    formData.category === cat.value
                      ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400'
                      : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* 提示词内容 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              提示词内容 <span className="text-red-400">*</span>
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={8}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors font-mono text-sm"
              placeholder="输入完整的提示词内容..."
              required
            />
          </div>

          {/* 标签 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              标签
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="输入标签并按回车"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors text-white font-semibold"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <div
                    key={tag}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/20 border border-cyan-500 text-sm text-cyan-400"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-cyan-300"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 模型参数 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              推荐参数（可选）
            </label>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Temperature</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  value={formData.modelParams?.temperature || 0.7}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      modelParams: {
                        ...formData.modelParams,
                        temperature: parseFloat(e.target.value),
                      },
                    })
                  }
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Max Tokens</label>
                <input
                  type="number"
                  step="128"
                  min="128"
                  max="4096"
                  value={formData.modelParams?.maxTokens || 2048}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      modelParams: {
                        ...formData.modelParams,
                        maxTokens: parseInt(e.target.value),
                      },
                    })
                  }
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

          {/* 测试数据 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              测试输入（可选）
            </label>
            <textarea
              value={formData.testData}
              onChange={(e) =>
                setFormData({ ...formData, testData: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
              placeholder="提供一个测试输入示例..."
            />
          </div>

          {/* 示例输出 */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-2">
              示例输出（可选）
            </label>
            <textarea
              value={formData.resultExample}
              onChange={(e) =>
                setFormData({ ...formData, resultExample: e.target.value })
              }
              rows={3}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors text-sm"
              placeholder="提供一个预期输出示例..."
            />
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-700 bg-gray-900/50">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-lg border border-gray-600 text-gray-400 hover:bg-gray-700 transition-colors"
          >
            取消
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg transition-all text-white font-semibold"
          >
            创建提示词
          </button>
        </div>
      </div>
    </div>
  );
}
