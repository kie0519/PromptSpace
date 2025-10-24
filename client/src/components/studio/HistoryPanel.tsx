import { useState } from 'react';
import { History, Trash2, Clock, Zap, Copy, X } from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import type { ExecutionResult } from '../../types/studio';

export function HistoryPanel() {
  const { executionHistory, clearExecutionHistory } = useStudioStore();
  const [selectedResult, setSelectedResult] = useState<ExecutionResult | null>(null);

  const formatDuration = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    // TODO: 显示复制成功提示
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-cyan-400" />
          <span className="font-semibold text-white">执行历史</span>
          <span className="text-xs text-gray-500">
            （最近 {executionHistory.length} 条）
          </span>
        </div>
        {executionHistory.length > 0 && (
          <button
            onClick={() => {
              if (confirm('确定要清空所有历史记录吗？')) {
                clearExecutionHistory();
              }
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 transition-colors text-sm"
          >
            <Trash2 className="w-4 h-4" />
            清空
          </button>
        )}
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {executionHistory.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <History className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-sm">暂无执行历史</p>
              <p className="text-xs mt-2">运行提示词后会显示在这里</p>
            </div>
          </div>
        ) : (
          executionHistory.map((result) => (
            <div
              key={result.id}
              onClick={() => setSelectedResult(result)}
              className="bg-gray-800 border border-gray-700 hover:border-gray-600 rounded-lg p-3 cursor-pointer transition-all hover:shadow-lg"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1">
                  <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-xs text-gray-400">
                    {formatTimestamp(result.timestamp)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Zap className="w-3 h-3 text-cyan-400" />
                  <span className="text-gray-400">{formatDuration(result.duration)}</span>
                </div>
              </div>

              {/* Variables */}
              {Object.keys(result.variables).length > 0 && (
                <div className="mb-2">
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(result.variables).map(([key, value]) => (
                      <div
                        key={key}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30"
                      >
                        <span className="text-xs text-cyan-400 font-mono">
                          {key}:
                        </span>
                        <span className="text-xs text-gray-300 truncate max-w-[100px]">
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Output Preview */}
              <div className="bg-black/30 rounded p-2">
                <p className="text-xs text-gray-300 line-clamp-2">
                  {result.output}
                </p>
              </div>

              {/* Footer */}
              {result.tokenUsage && (
                <div className="mt-2 pt-2 border-t border-gray-700 flex items-center gap-3 text-xs text-gray-500">
                  <span>Tokens: {result.tokenUsage.totalTokens}</span>
                  <span>输入: {result.tokenUsage.promptTokens}</span>
                  <span>输出: {result.tokenUsage.completionTokens}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Detail Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">执行详情</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{formatTimestamp(selectedResult.timestamp)}</span>
                  <span>耗时: {formatDuration(selectedResult.duration)}</span>
                  {selectedResult.tokenUsage && (
                    <span>Tokens: {selectedResult.tokenUsage.totalTokens}</span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setSelectedResult(null)}
                className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {/* Variables */}
              {Object.keys(selectedResult.variables).length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">
                    输入变量
                  </h4>
                  <div className="space-y-2">
                    {Object.entries(selectedResult.variables).map(([key, value]) => (
                      <div key={key} className="bg-gray-800 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-cyan-400 font-mono">
                            {'{'}{'{'}{key}{'}'}
                            {'}'}
                          </span>
                          <button
                            onClick={() => handleCopy(value)}
                            className="p-1 rounded hover:bg-gray-700 transition-colors"
                          >
                            <Copy className="w-3 h-3 text-gray-400" />
                          </button>
                        </div>
                        <p className="text-sm text-gray-300">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Complete Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-semibold text-gray-400">完整输入</h4>
                  <button
                    onClick={() => handleCopy(selectedResult.input)}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-xs"
                  >
                    <Copy className="w-3 h-3" />
                    复制
                  </button>
                </div>
                <div className="bg-black/40 rounded-lg p-4 border border-gray-700">
                  <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                    {selectedResult.input}
                  </pre>
                </div>
              </div>

              {/* Thinking Process */}
              {selectedResult.thinkingProcess && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-semibold text-gray-400">
                      思考过程
                    </h4>
                    <button
                      onClick={() => handleCopy(selectedResult.thinkingProcess!)}
                      className="flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-xs"
                    >
                      <Copy className="w-3 h-3" />
                      复制
                    </button>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                      {selectedResult.thinkingProcess}
                    </pre>
                  </div>
                </div>
              )}

              {/* Output */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-semibold text-gray-400">输出结果</h4>
                  <button
                    onClick={() => handleCopy(selectedResult.output)}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-xs"
                  >
                    <Copy className="w-3 h-3" />
                    复制
                  </button>
                </div>
                <div className="bg-black/40 rounded-lg p-4 border border-gray-700">
                  <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                    {selectedResult.output}
                  </pre>
                </div>
              </div>

              {/* Token Usage */}
              {selectedResult.tokenUsage && (
                <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">
                    Token 使用情况
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">输入 Token</div>
                      <div className="text-lg font-bold text-white">
                        {selectedResult.tokenUsage.promptTokens}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">输出 Token</div>
                      <div className="text-lg font-bold text-white">
                        {selectedResult.tokenUsage.completionTokens}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">总计</div>
                      <div className="text-lg font-bold text-cyan-400">
                        {selectedResult.tokenUsage.totalTokens}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end p-6 border-t border-gray-700 bg-gray-900/50">
              <button
                onClick={() => setSelectedResult(null)}
                className="px-6 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-white font-semibold"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
