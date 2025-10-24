import { useState } from 'react';
import { X, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettingsStore } from '../store/settingsStore';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  isRequired?: boolean; // 是否是必填模式（未配置时强制配置）
}

const MODEL_OPTIONS = [
  { value: 'glm-4.5', label: 'GLM-4.5 (最强推理)', description: '复杂推理、长文本处理' },
  { value: 'glm-4.5-air', label: 'GLM-4.5-Air (平衡)', description: '性能与成本平衡' },
  { value: 'glm-4.5-flash', label: 'GLM-4.5-Flash (推荐)', description: '超快响应速度' },
  { value: 'glm-4-plus', label: 'GLM-4-Plus', description: '高性能通用模型' },
];

export const SettingsModal = ({ isOpen, onClose, isRequired = false }: SettingsModalProps) => {
  const { settings, updateSettings } = useSettingsStore();

  const [formData, setFormData] = useState({
    apiKey: settings.apiKey,
    model: settings.model,
    temperature: settings.temperature,
    topP: settings.topP,
    maxTokens: settings.maxTokens,
  });

  const handleSave = () => {
    if (!formData.apiKey.trim()) {
      alert('请输入 API Key');
      return;
    }
    updateSettings(formData);
    onClose();
  };

  const handleCancel = () => {
    if (isRequired && !settings.apiKey.trim()) {
      alert('请先配置 API Key 才能使用');
      return;
    }
    setFormData({
      apiKey: settings.apiKey,
      model: settings.model,
      temperature: settings.temperature,
      topP: settings.topP,
      maxTokens: settings.maxTokens,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={handleCancel}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="cyber-border cyber-glow rounded-lg p-6 bg-cyber-dark max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Settings className="w-6 h-6 text-cyber-blue" />
                <h2 className="text-2xl font-heading text-cyber-blue">
                  {isRequired ? 'API 配置（必填）' : 'API 配置'}
                </h2>
              </div>
              {!isRequired && (
                <button
                  onClick={handleCancel}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              )}
            </div>

            {isRequired && (
              <div className="bg-cyber-yellow/10 border border-cyber-yellow/30 rounded-lg p-4 mb-6">
                <p className="text-sm text-cyber-yellow">
                  ⚠️ 需要配置智谱 AI 的 API Key 才能开始游戏。请先获取并配置 API Key。
                </p>
              </div>
            )}

            {/* API Key */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                API Key <span className="text-red-400">*</span>
              </label>
              <input
                type="password"
                value={formData.apiKey}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                placeholder="输入你的智谱 AI API Key"
                className="cyber-input w-full font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-2">
                获取 API Key：
                <a
                  href="https://bigmodel.cn/usercenter/proj-mgmt/apikeys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyber-blue hover:underline ml-1"
                >
                  https://bigmodel.cn/usercenter/proj-mgmt/apikeys
                </a>
              </p>
            </div>

            {/* Model Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                模型选择
              </label>
              <div className="space-y-2">
                {MODEL_OPTIONS.map((option) => (
                  <div
                    key={option.value}
                    onClick={() => setFormData({ ...formData, model: option.value })}
                    className={`cyber-border rounded-lg p-3 cursor-pointer transition-all ${
                      formData.model === option.value
                        ? 'bg-cyber-blue/20 border-cyber-blue'
                        : 'bg-cyber-dark/50 hover:bg-cyber-dark/80'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <input
                        type="radio"
                        checked={formData.model === option.value}
                        onChange={() => setFormData({ ...formData, model: option.value })}
                        className="accent-cyber-blue"
                      />
                      <span className="font-semibold text-sm">{option.label}</span>
                    </div>
                    <p className="text-xs text-gray-400 ml-6">{option.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Temperature */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Temperature（随机性）: {formData.temperature.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: parseFloat(e.target.value) })}
                className="w-full accent-cyber-blue"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>更确定 (0.0)</span>
                <span>更随机 (1.0)</span>
              </div>
            </div>

            {/* Top P */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Top P（核采样）: {formData.topP.toFixed(2)}
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={formData.topP}
                onChange={(e) => setFormData({ ...formData, topP: parseFloat(e.target.value) })}
                className="w-full accent-cyber-blue"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>更集中 (0.0)</span>
                <span>更多样 (1.0)</span>
              </div>
            </div>

            {/* Max Tokens */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                最大输出长度: {formData.maxTokens} tokens
              </label>
              <input
                type="range"
                min="256"
                max="4096"
                step="256"
                value={formData.maxTokens}
                onChange={(e) => setFormData({ ...formData, maxTokens: parseInt(e.target.value) })}
                className="w-full accent-cyber-blue"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>256</span>
                <span>4096</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {!isRequired && (
                <button
                  onClick={handleCancel}
                  className="cyber-button flex-1 bg-gray-700/50 hover:bg-gray-700"
                >
                  取消
                </button>
              )}
              <button
                onClick={handleSave}
                className="cyber-button flex-1 bg-cyber-blue/20 hover:bg-cyber-blue/30"
              >
                保存配置
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
