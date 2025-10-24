import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface APISettings {
  apiKey: string;
  model: string;
  temperature: number;
  topP: number;
  maxTokens: number;
}

interface SettingsState {
  settings: APISettings;
  updateSettings: (settings: Partial<APISettings>) => void;
  isConfigured: () => boolean;
}

const defaultSettings: APISettings = {
  apiKey: '',
  model: 'glm-4.5-flash',
  temperature: 0.6,
  topP: 0.95,
  maxTokens: 2048,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: {
            ...state.settings,
            ...newSettings,
          },
        }));
      },

      isConfigured: () => {
        const { apiKey } = get().settings;
        return apiKey.trim().length > 0;
      },
    }),
    {
      name: 'promptquest-settings',
    }
  )
);
