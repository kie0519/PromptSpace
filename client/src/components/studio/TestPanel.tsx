import { useState, useRef, useEffect } from 'react';
import { Play, Square, Trash2, Brain, FileText, AlertCircle } from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import { useSettingsStore } from '../../store/settingsStore';
import { GLMService } from '../../services/glmService';
import type { ExecutionResult } from '../../types/studio';

export function TestPanel() {
  const { currentPrompt, addExecutionResult } = useStudioStore();
  const { settings } = useSettingsStore();
  const apiKey = settings.apiKey;
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [output, setOutput] = useState('');
  const [thinkingOutput, setThinkingOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState('');
  const [showThinking, setShowThinking] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // 初始化变量
  useEffect(() => {
    if (currentPrompt) {
      const newVariables: Record<string, string> = {};
      currentPrompt.placeholders.forEach((p) => {
        newVariables[p.name] = p.value || '';
      });
      setVariables(newVariables);
    }
  }, [currentPrompt?.id]);

  // 自动滚动到底部
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [output, thinkingOutput]);

  const handleRun = async () => {
    if (!currentPrompt || !apiKey) {
      setError('请先配置 API Key');
      return;
    }

    // 验证占位符
    const validation = GLMService.validatePlaceholders(
      currentPrompt.content,
      variables
    );
    if (!validation.valid) {
      setError(`请填写以下占位符：${validation.missing.join(', ')}`);
      return;
    }

    setIsRunning(true);
    setError('');
    setOutput('');
    setThinkingOutput('');

    const startTime = Date.now();
    const glmService = new GLMService(apiKey);

    // 替换占位符
    const finalPrompt = GLMService.replacePlaceholders(
      currentPrompt.content,
      variables
    );

    try {
      if (currentPrompt.modelConfig.stream) {
        // 流式输出
        await glmService.executeStream(
          finalPrompt,
          currentPrompt.modelConfig,
          {
            onThinking: (content) => {
              setThinkingOutput((prev) => prev + content);
            },
            onContent: (content) => {
              setOutput((prev) => prev + content);
            },
            onComplete: (fullContent, thinkingContent) => {
              const duration = Date.now() - startTime;
              const result: ExecutionResult = {
                id: `exec_${Date.now()}`,
                promptId: currentPrompt.id,
                input: finalPrompt,
                variables,
                output: fullContent,
                thinkingProcess: thinkingContent,
                timestamp: Date.now(),
                duration,
              };
              addExecutionResult(result);
              setIsRunning(false);
            },
            onError: (err) => {
              setError(err.message);
              setIsRunning(false);
            },
          }
        );
      } else {
        // 非流式输出
        const result = await glmService.execute(
          finalPrompt,
          currentPrompt.modelConfig
        );
        const duration = Date.now() - startTime;

        setOutput(result.content);
        if (result.thinkingContent) {
          setThinkingOutput(result.thinkingContent);
        }

        const execResult: ExecutionResult = {
          id: `exec_${Date.now()}`,
          promptId: currentPrompt.id,
          input: finalPrompt,
          variables,
          output: result.content,
          thinkingProcess: result.thinkingContent,
          timestamp: Date.now(),
          duration,
          tokenUsage: {
            promptTokens: result.usage.prompt_tokens,
            completionTokens: result.usage.completion_tokens,
            totalTokens: result.usage.total_tokens,
          },
        };
        addExecutionResult(execResult);
        setIsRunning(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setIsRunning(false);
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsRunning(false);
  };

  const handleClear = () => {
    setOutput('');
    setThinkingOutput('');
    setError('');
  };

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
          <Play className="w-5 h-5 text-green-400" />
          <span className="font-semibold text-white">测试运行</span>
        </div>
        <div className="flex items-center gap-2">
          {isRunning ? (
            <button
              onClick={handleStop}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 transition-colors text-sm font-semibold"
            >
              <Square className="w-4 h-4" />
              停止
            </button>
          ) : (
            <button
              onClick={handleRun}
              disabled={!apiKey}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-gray-700 disabled:text-gray-500 transition-colors text-sm font-semibold"
            >
              <Play className="w-4 h-4" />
              运行
            </button>
          )}
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors text-sm"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Variables Input */}
        {currentPrompt.placeholders.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-gray-400">输入变量</h4>
            {currentPrompt.placeholders.map((placeholder) => (
              <div key={placeholder.name}>
                <label className="block text-xs text-gray-500 mb-1">
                  {'{'}{'{'}{placeholder.name}{'}'}
                  {'}'}
                </label>
                <textarea
                  value={variables[placeholder.name] || ''}
                  onChange={(e) =>
                    setVariables({ ...variables, [placeholder.name]: e.target.value })
                  }
                  rows={2}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors resize-none"
                  placeholder={`输入 ${placeholder.name} 的值...`}
                />
              </div>
            ))}
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-red-400 mb-1">错误</h4>
              <p className="text-xs text-gray-300">{error}</p>
            </div>
          </div>
        )}

        {/* Thinking Output */}
        {thinkingOutput && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" />
                <h4 className="text-xs font-semibold text-gray-400">思考过程</h4>
              </div>
              <button
                onClick={() => setShowThinking(!showThinking)}
                className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
              >
                {showThinking ? '隐藏' : '显示'}
              </button>
            </div>
            {showThinking && (
              <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                <pre className="text-xs text-gray-300 whitespace-pre-wrap font-mono">
                  {thinkingOutput}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* Output Display */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-green-400" />
            <h4 className="text-xs font-semibold text-gray-400">输出结果</h4>
          </div>
          <div
            ref={outputRef}
            className="min-h-[200px] max-h-[400px] overflow-y-auto p-3 bg-black/40 border border-gray-700 rounded-lg"
          >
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

        {/* Running Indicator */}
        {isRunning && (
          <div className="flex items-center justify-center gap-2 text-green-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm">正在运行...</span>
          </div>
        )}

        {/* Tips */}
        {!apiKey && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
            <h4 className="text-xs font-semibold text-yellow-400 mb-1">
              ⚠️ 提示
            </h4>
            <p className="text-xs text-gray-400">
              请先在设置中配置 GLM API Key 才能运行测试
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
