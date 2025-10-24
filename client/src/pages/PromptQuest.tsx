import { useState, useEffect } from 'react';
import { GameView } from '../components/GameView';
import { LevelSelect } from '../components/LevelSelect';
import { Sidebar } from '../components/Sidebar';
import { useGameStore } from '../store/gameStore';
import { useSidebarStore } from '../hooks/useSidebar';
import { RotateCcw } from 'lucide-react';

export function PromptQuest() {
  const { currentLevelId, setCurrentLevel, clearCurrentLevel, resetProgress } = useGameStore();
  const { collapsed } = useSidebarStore();
  const [view, setView] = useState<'menu' | 'game'>(currentLevelId ? 'game' : 'menu');

  useEffect(() => {
    if (currentLevelId && view === 'menu') {
      setView('game');
    }
  }, [currentLevelId, view]);

  const handleSelectLevel = (levelId: string) => {
    setCurrentLevel(levelId);
    setView('game');
  };

  const handleBackToMenu = () => {
    clearCurrentLevel();
    setView('menu');
  };

  const handleReset = () => {
    if (confirm('确定要重置所有进度吗？此操作无法撤销。')) {
      resetProgress();
      setView('menu');
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className={`transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-64'}`}>
        {/* Reset button only in menu */}
        {view === 'menu' && (
          <div className="fixed top-4 right-4 z-50">
            <button
              onClick={handleReset}
              className="cyber-button text-sm text-red-400 hover:text-red-300"
              title="重置进度"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Main View */}
        {view === 'menu' ? (
          <LevelSelect onSelectLevel={handleSelectLevel} />
        ) : (
          <GameView onBackToMenu={handleBackToMenu} />
        )}
      </div>

      {/* Cyber Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none scanline opacity-20 z-50" />
    </div>
  );
}
