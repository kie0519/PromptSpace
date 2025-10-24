import { useState, useEffect } from 'react';
import { Search, Plus, Filter, TrendingUp, Clock, Heart } from 'lucide-react';
import { usePromptStore } from '../store/promptStore';
import { useSidebarStore } from '../hooks/useSidebar';
import { PromptCard } from '../components/PromptCard';
import { PromptDetail } from '../components/PromptDetail';
import { CreatePromptModal } from '../components/CreatePromptModal';
import { Sidebar } from '../components/Sidebar';
import type { Prompt, PromptCategory } from '../types/prompt';

export function PromptGround() {
  const { collapsed } = useSidebarStore();
  const {
    filter,
    setFilter,
    clearFilter,
    getFilteredPrompts,
    selectPrompt,
    selectedPrompt,
    likePrompt,
    deletePrompt,
    addPrompt,
    incrementViews,
  } = usePromptStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const prompts = getFilteredPrompts();

  useEffect(() => {
    // 清除过滤器
    return () => clearFilter();
  }, [clearFilter]);

  const handleSearch = () => {
    setFilter({ search: searchQuery });
  };

  const handleSelectPrompt = (prompt: Prompt) => {
    selectPrompt(prompt);
    incrementViews(prompt.id);
    setShowDetailModal(true);
  };

  const categories: { value: PromptCategory | ''; label: string }[] = [
    { value: '', label: '全部' },
    { value: 'text', label: '文本' },
    { value: 'image', label: '图像' },
    { value: 'video', label: '视频' },
    { value: 'multimodal', label: '多模态' },
  ];

  const sortOptions: { value: 'latest' | 'popular' | 'likes'; label: string; icon: any }[] = [
    { value: 'latest', label: '最新', icon: Clock },
    { value: 'popular', label: '热门', icon: TrendingUp },
    { value: 'likes', label: '最多喜欢', icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        {/* Header */}
        <header className="sticky top-0 z-40 backdrop-blur-md bg-black/50 border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                  PromptGround
                </h1>
                <p className="text-sm text-gray-400">探索优质提示词，激发创意灵感</p>
              </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 hover:shadow-lg hover:shadow-purple-500/50 transition-all font-semibold"
            >
              <Plus className="w-5 h-5" />
              创建提示词
            </button>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="搜索提示词、标签..."
                  className="w-full pl-11 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors"
              >
                搜索
              </button>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setFilter({ category: cat.value || undefined })}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    filter.category === cat.value
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Sorting */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-400">
            找到 <span className="text-white font-semibold">{prompts.length}</span> 个提示词
          </p>
          <div className="flex gap-2">
            {sortOptions.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setFilter({ sortBy: value })}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  filter.sortBy === value
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Grid */}
        {prompts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onSelect={handleSelectPrompt}
                onLike={likePrompt}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex p-6 rounded-full bg-gray-800 mb-4">
              <Filter className="w-12 h-12 text-gray-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              没有找到匹配的提示词
            </h3>
            <p className="text-gray-500 mb-6">试试调整搜索条件或创建一个新的提示词</p>
            <button
              onClick={() => {
                clearFilter();
                setSearchQuery('');
              }}
              className="px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              清除过滤器
            </button>
          </div>
        )}
      </main>

        {/* Modals */}
        {showDetailModal && selectedPrompt && (
          <PromptDetail
            prompt={selectedPrompt}
            onClose={() => {
              setShowDetailModal(false);
              selectPrompt(null);
            }}
            onLike={likePrompt}
            onDelete={selectedPrompt.isOwn ? deletePrompt : undefined}
          />
        )}

        {showCreateModal && (
          <CreatePromptModal
            onClose={() => setShowCreateModal(false)}
            onCreate={(data) => {
              addPrompt(data);
              setShowCreateModal(false);
            }}
          />
        )}

        {/* Scanline Effect */}
        <div className="fixed inset-0 pointer-events-none scanline opacity-10 z-50" />
      </div>
    </div>
  );
}
