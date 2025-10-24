import { useState, useRef } from 'react';
import {
  Upload,
  Play,
  Download,
  Trash2,
  FileSpreadsheet,
  CheckCircle,
  XCircle,
  Loader2,
} from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useSettingsStore } from '../../store/settingsStore';
import { GLMService } from '../../services/glmService';
import type { BatchDataItem, ExecutionResult } from '../../types/studio';

export function BatchPanel() {
  const { currentPrompt, createBatchJob, updateBatchJob, batchJobs } =
    useStudioStore();
  const { settings } = useSettingsStore();
  const apiKey = settings.apiKey;
  const [batchData, setBatchData] = useState<BatchDataItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentBatchId, setCurrentBatchId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 解析 CSV/JSON 文件
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;

      try {
        if (file.name.endsWith('.json')) {
          // JSON 格式
          const data = JSON.parse(content);
          if (Array.isArray(data)) {
            const items: BatchDataItem[] = data.map((item, index) => ({
              index,
              variables: item,
            }));
            setBatchData(items);
          }
        } else if (file.name.endsWith('.csv')) {
          // CSV 格式
          const lines = content.split('\n').filter((line) => line.trim());
          if (lines.length < 2) return;

          const headers = lines[0].split(',').map((h) => h.trim());
          const items: BatchDataItem[] = [];

          for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map((v) => v.trim());
            const variables: Record<string, string> = {};
            headers.forEach((header, idx) => {
              variables[header] = values[idx] || '';
            });
            items.push({ index: i - 1, variables });
          }

          setBatchData(items);
        }
      } catch (err) {
        alert('文件解析失败：' + (err instanceof Error ? err.message : String(err)));
      }
    };

    reader.readAsText(file);
  };

  // 开始批处理
  const handleStartBatch = async () => {
    if (!currentPrompt || !apiKey || batchData.length === 0) return;

    setIsProcessing(true);
    const jobId = createBatchJob(
      `批处理 ${new Date().toLocaleString()}`,
      batchData.length
    );
    setCurrentBatchId(jobId);

    const glmService = new GLMService(apiKey);
    const results: ExecutionResult[] = [];
    let processed = 0;
    let failed = 0;

    // 更新任务状态为运行中
    updateBatchJob(jobId, { status: 'running' });

    // 并发控制：同时最多处理 3 个
    const concurrency = 3;
    const chunks: BatchDataItem[][] = [];
    for (let i = 0; i < batchData.length; i += concurrency) {
      chunks.push(batchData.slice(i, i + concurrency));
    }

    for (const chunk of chunks) {
      const promises = chunk.map(async (item) => {
        const startTime = Date.now();

        // 验证占位符
        const validation = GLMService.validatePlaceholders(
          currentPrompt.content,
          item.variables
        );
        if (!validation.valid) {
          failed++;
          return null;
        }

        // 替换占位符
        const finalPrompt = GLMService.replacePlaceholders(
          currentPrompt.content,
          item.variables
        );

        try {
          // 使用非流式模式以获得更好的并发性能
          const result = await glmService.execute(
            finalPrompt,
            { ...currentPrompt.modelConfig, stream: false }
          );

          const execResult: ExecutionResult = {
            id: `exec_${Date.now()}_${item.index}`,
            promptId: currentPrompt.id,
            input: finalPrompt,
            variables: item.variables,
            output: result.content,
            thinkingProcess: result.thinkingContent,
            timestamp: Date.now(),
            duration: Date.now() - startTime,
            tokenUsage: {
              promptTokens: result.usage.prompt_tokens,
              completionTokens: result.usage.completion_tokens,
              totalTokens: result.usage.total_tokens,
            },
          };

          processed++;
          results.push(execResult);

          // 更新进度
          updateBatchJob(jobId, {
            processed,
            failed,
            results: [...results],
          });

          return execResult;
        } catch (err) {
          failed++;
          updateBatchJob(jobId, { processed, failed });
          return null;
        }
      });

      await Promise.all(promises);
    }

    // 完成
    updateBatchJob(jobId, {
      status: 'completed',
      completedAt: Date.now(),
    });

    setIsProcessing(false);
  };

  // 导出结果
  const handleExport = () => {
    const job = batchJobs.find((j) => j.id === currentBatchId);
    if (!job || job.results.length === 0) return;

    // 导出为 CSV
    const headers = ['Index', 'Input', ...Object.keys(job.results[0].variables), 'Output', 'Duration (ms)'];
    const rows = job.results.map((result, idx) => {
      const variableValues = Object.values(result.variables).map((v) =>
        `"${v.replace(/"/g, '""')}"`
      );
      return [
        idx + 1,
        `"${result.input.replace(/"/g, '""')}"`,
        ...variableValues,
        `"${result.output.replace(/"/g, '""')}"`,
        result.duration,
      ].join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `batch_results_${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setBatchData([]);
    setCurrentBatchId(null);
  };

  const currentJob = batchJobs.find((j) => j.id === currentBatchId);

  if (!currentPrompt) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 bg-gray-900">
        <p className="text-sm">请先创建或加载一个提示词</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-blue-400" />
          <span className="font-semibold text-white">批量处理</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:text-gray-500 transition-colors text-sm font-semibold"
          >
            <Upload className="w-4 h-4" />
            上传文件
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.json"
            onChange={handleFileUpload}
            className="hidden"
          />
          {batchData.length > 0 && !isProcessing && (
            <>
              <button
                onClick={handleStartBatch}
                disabled={!apiKey}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:text-gray-500 transition-colors text-sm font-semibold"
              >
                <Play className="w-4 h-4" />
                开始
              </button>
              <button
                onClick={handleClear}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-sm"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
          {currentJob && currentJob.results.length > 0 && (
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 transition-colors text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              导出
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* File Format Instructions */}
        {batchData.length === 0 && !isProcessing && (
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-blue-400 mb-2">
              📄 支持的文件格式
            </h4>
            <div className="space-y-3 text-xs text-gray-400">
              <div>
                <p className="font-semibold text-white mb-1">CSV 格式：</p>
                <pre className="bg-black/40 p-2 rounded text-gray-300">
{`变量1,变量2,变量3
值1,值2,值3
值4,值5,值6`}
                </pre>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">JSON 格式：</p>
                <pre className="bg-black/40 p-2 rounded text-gray-300">
{`[
  {"变量1": "值1", "变量2": "值2"},
  {"变量1": "值3", "变量2": "值4"}
]`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* Data Preview */}
        {batchData.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-400 mb-2">
              数据预览（共 {batchData.length} 条）
            </h4>
            <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
              <div className="max-h-[200px] overflow-y-auto">
                <table className="w-full text-xs">
                  <thead className="bg-gray-700 sticky top-0">
                    <tr>
                      <th className="px-3 py-2 text-left text-gray-300">#</th>
                      {batchData[0] &&
                        Object.keys(batchData[0].variables).map((key) => (
                          <th
                            key={key}
                            className="px-3 py-2 text-left text-gray-300"
                          >
                            {key}
                          </th>
                        ))}
                    </tr>
                  </thead>
                  <tbody>
                    {batchData.slice(0, 10).map((item, idx) => (
                      <tr key={idx} className="border-t border-gray-700">
                        <td className="px-3 py-2 text-gray-400">{idx + 1}</td>
                        {Object.values(item.variables).map((value, vIdx) => (
                          <td key={vIdx} className="px-3 py-2 text-gray-300">
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {batchData.length > 10 && (
                <div className="px-3 py-2 bg-gray-700 text-xs text-gray-400 text-center">
                  还有 {batchData.length - 10} 条数据未显示
                </div>
              )}
            </div>
          </div>
        )}

        {/* Progress */}
        {currentJob && (
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-white">{currentJob.name}</h4>
              <span
                className={`px-2 py-1 rounded text-xs font-semibold ${
                  currentJob.status === 'completed'
                    ? 'bg-green-500/20 text-green-400'
                    : currentJob.status === 'running'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-gray-700 text-gray-400'
                }`}
              >
                {currentJob.status === 'running'
                  ? '运行中'
                  : currentJob.status === 'completed'
                    ? '已完成'
                    : '待处理'}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                <span>进度</span>
                <span>
                  {currentJob.processed} / {currentJob.total}
                </span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
                  style={{
                    width: `${(currentJob.processed / currentJob.total) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex items-center gap-2 text-xs">
                {isProcessing ? (
                  <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-green-400" />
                )}
                <div>
                  <div className="text-gray-400">成功</div>
                  <div className="font-semibold text-white">
                    {currentJob.processed - currentJob.failed}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <XCircle className="w-4 h-4 text-red-400" />
                <div>
                  <div className="text-gray-400">失败</div>
                  <div className="font-semibold text-white">{currentJob.failed}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <FileSpreadsheet className="w-4 h-4 text-blue-400" />
                <div>
                  <div className="text-gray-400">总计</div>
                  <div className="font-semibold text-white">{currentJob.total}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tips */}
        {!apiKey && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
            <h4 className="text-xs font-semibold text-yellow-400 mb-1">
              ⚠️ 提示
            </h4>
            <p className="text-xs text-gray-400">
              请先在设置中配置 GLM API Key 才能进行批量处理
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
