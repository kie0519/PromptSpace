import { Settings, Info } from 'lucide-react';
import { useStudioStore } from '../../store/studioStore';
import type { GLMModel } from '../../types/studio';

// GLM 模型列表及说明
const GLM_MODELS: {
  value: GLMModel;
  label: string;
  description: string;
  supportsThinking: boolean;
}[] = [
  {
    value: 'glm-4.5',
    label: 'GLM-4.5',
    description: '最强性能，支持思考模式',
    supportsThinking: true,
  },
  {
    value: 'glm-4.5-air',
    label: 'GLM-4.5 Air',
    description: '平衡性能与速度',
    supportsThinking: true,
  },
  {
    value: 'glm-4.5-flash',
    label: 'GLM-4.5 Flash',
    description: '极速响应',
    supportsThinking: true,
  },
  {
    value: 'glm-z1-air',
    label: 'GLM-Z1 Air',
    description: '推理增强模型',
    supportsThinking: true,
  },
  {
    value: 'glm-4-plus',
    label: 'GLM-4 Plus',
    description: '增强版 GLM-4',
    supportsThinking: false,
  },
  {
    value: 'glm-4',
    label: 'GLM-4',
    description: '经典版本',
    supportsThinking: false,
  },
  {
    value: 'glm-4-air',
    label: 'GLM-4 Air',
    description: '轻量高效',
    supportsThinking: false,
  },
  {
    value: 'glm-4-flash',
    label: 'GLM-4 Flash',
    description: '超快响应',
    supportsThinking: false,
  },
];

export function ModelConfig() {
  const { currentPrompt, updateModelConfig } = useStudioStore();

  if (!currentPrompt) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 bg-gray-900">
        <p className="text-sm">请先创建或加载一个提示词</p>
      </div>
    );
  }

  const config = currentPrompt.modelConfig;
  const selectedModel = GLM_MODELS.find((m) => m.value === config.model);
  const supportsThinking = selectedModel?.supportsThinking || false;

  return (
    <div className="h-full overflow-y-auto bg-gray-900 p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Settings className="w-5 h-5 text-orange-400" />
        <h3 className="font-semibold text-white">模型配置</h3>
      </div>

      {/* Model Selection */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 mb-2">
          模型选择
        </label>
        <select
          value={config.model}
          onChange={(e) => updateModelConfig({ model: e.target.value as GLMModel })}
          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500 transition-colors"
        >
          {GLM_MODELS.map((model) => (
            <option key={model.value} value={model.value}>
              {model.label} - {model.description}
            </option>
          ))}
        </select>
        {selectedModel && (
          <p className="text-xs text-gray-500 mt-1">
            {selectedModel.description}
            {selectedModel.supportsThinking && ' • 支持思考模式'}
          </p>
        )}
      </div>

      {/* Thinking Mode */}
      {supportsThinking && (
        <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3">
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="thinking"
              checked={config.thinking || false}
              onChange={(e) => updateModelConfig({ thinking: e.target.checked })}
              className="mt-1"
            />
            <div className="flex-1">
              <label
                htmlFor="thinking"
                className="text-sm font-semibold text-purple-400 cursor-pointer"
              >
                启用思考模式 (Thinking)
              </label>
              <p className="text-xs text-gray-400 mt-1">
                模型会输出详细的思考过程，有助于理解推理逻辑
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Temperature */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-400">
            Temperature
          </label>
          <span className="text-xs font-mono text-white bg-gray-800 px-2 py-0.5 rounded">
            {config.temperature.toFixed(2)}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={config.temperature}
          onChange={(e) =>
            updateModelConfig({ temperature: parseFloat(e.target.value) })
          }
          className="w-full accent-orange-500"
        />
        <div className="flex items-start gap-1 mt-1">
          <Info className="w-3 h-3 text-gray-500 mt-0.5" />
          <p className="text-xs text-gray-500">
            控制输出的随机性。较低值更确定，较高值更有创造性
          </p>
        </div>
      </div>

      {/* Top P */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-400">Top P</label>
          <span className="text-xs font-mono text-white bg-gray-800 px-2 py-0.5 rounded">
            {config.topP.toFixed(2)}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={config.topP}
          onChange={(e) => updateModelConfig({ topP: parseFloat(e.target.value) })}
          className="w-full accent-orange-500"
        />
        <div className="flex items-start gap-1 mt-1">
          <Info className="w-3 h-3 text-gray-500 mt-0.5" />
          <p className="text-xs text-gray-500">
            核采样参数，控制输出多样性。一般与 Temperature 二选一调整
          </p>
        </div>
      </div>

      {/* Max Tokens */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 mb-2">
          最大输出 Token 数
        </label>
        <input
          type="number"
          min="128"
          max="98304"
          step="128"
          value={config.maxTokens}
          onChange={(e) =>
            updateModelConfig({ maxTokens: parseInt(e.target.value) })
          }
          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500 transition-colors"
        />
        <p className="text-xs text-gray-500 mt-1">
          控制模型生成的最大长度（128-98304）
        </p>
      </div>

      {/* Do Sample */}
      <div className="flex items-start gap-2 bg-gray-800 border border-gray-700 rounded-lg p-3">
        <input
          type="checkbox"
          id="doSample"
          checked={config.doSample}
          onChange={(e) => updateModelConfig({ doSample: e.target.checked })}
          className="mt-1"
        />
        <div className="flex-1">
          <label
            htmlFor="doSample"
            className="text-sm font-semibold text-white cursor-pointer"
          >
            启用采样 (Do Sample)
          </label>
          <p className="text-xs text-gray-400 mt-1">
            是否使用采样策略。关闭后将使用贪婪策略
          </p>
        </div>
      </div>

      {/* Stream */}
      <div className="flex items-start gap-2 bg-gray-800 border border-gray-700 rounded-lg p-3">
        <input
          type="checkbox"
          id="stream"
          checked={config.stream}
          onChange={(e) => updateModelConfig({ stream: e.target.checked })}
          className="mt-1"
        />
        <div className="flex-1">
          <label
            htmlFor="stream"
            className="text-sm font-semibold text-white cursor-pointer"
          >
            流式输出 (Stream)
          </label>
          <p className="text-xs text-gray-400 mt-1">
            启用后将实时显示生成内容，提供更好的用户体验
          </p>
        </div>
      </div>

      {/* Response Format */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 mb-2">
          响应格式
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => updateModelConfig({ responseFormat: 'text' })}
            className={`px-3 py-2 rounded-lg border-2 transition-all text-sm font-semibold ${
              config.responseFormat === 'text'
                ? 'border-orange-500 bg-orange-500/20 text-orange-400'
                : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
            }`}
          >
            Text
          </button>
          <button
            onClick={() => updateModelConfig({ responseFormat: 'json_object' })}
            className={`px-3 py-2 rounded-lg border-2 transition-all text-sm font-semibold ${
              config.responseFormat === 'json_object'
                ? 'border-orange-500 bg-orange-500/20 text-orange-400'
                : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
            }`}
          >
            JSON
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {config.responseFormat === 'json_object'
            ? '输出将被格式化为 JSON 对象'
            : '输出为普通文本格式'}
        </p>
      </div>

      {/* Preset Templates */}
      <div className="pt-4 border-t border-gray-800">
        <label className="block text-xs font-semibold text-gray-400 mb-2">
          快速预设
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() =>
              updateModelConfig({
                temperature: 0.3,
                topP: 0.85,
                doSample: true,
              })
            }
            className="px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm text-gray-300 transition-colors"
          >
            精确模式
          </button>
          <button
            onClick={() =>
              updateModelConfig({
                temperature: 0.6,
                topP: 0.95,
                doSample: true,
              })
            }
            className="px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm text-gray-300 transition-colors"
          >
            平衡模式
          </button>
          <button
            onClick={() =>
              updateModelConfig({
                temperature: 0.9,
                topP: 0.95,
                doSample: true,
              })
            }
            className="px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm text-gray-300 transition-colors"
          >
            创意模式
          </button>
          <button
            onClick={() =>
              updateModelConfig({
                temperature: 0.0,
                topP: 1.0,
                doSample: false,
              })
            }
            className="px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-sm text-gray-300 transition-colors"
          >
            贪婪模式
          </button>
        </div>
      </div>
    </div>
  );
}
