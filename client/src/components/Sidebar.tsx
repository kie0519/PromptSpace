import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Home, Sparkles, Database, Code2, Zap, GraduationCap } from 'lucide-react';
import { useSidebarStore } from '../hooks/useSidebar';

export function Sidebar() {
  const { collapsed, toggle } = useSidebarStore();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      path: '/',
      icon: Home,
      label: '首页',
      gradient: 'from-gray-500 to-gray-600',
    },
    {
      path: '/quest',
      icon: Sparkles,
      label: 'PromptQuest',
      subtitle: '提示词冒险',
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      path: '/ground',
      icon: Database,
      label: 'PromptGround',
      subtitle: '提示词广场',
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      path: '/studio',
      icon: Code2,
      label: 'PromptStudio',
      subtitle: '开发工作室',
      gradient: 'from-orange-500 to-red-600',
    },
    {
      path: '/learning',
      icon: GraduationCap,
      label: 'PromptLearning',
      subtitle: '系统学习',
      gradient: 'from-green-500 to-teal-600',
    },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-full bg-gray-900/95 backdrop-blur-sm border-r border-gray-800 transition-all duration-300 z-40 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-cyan-400" />
            <span className="font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              PromptSpace
            </span>
          </div>
        )}
        {collapsed && <Zap className="w-6 h-6 text-cyan-400 mx-auto" />}
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {/* Menu Items */}
      <nav className="mt-8 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full mb-2 flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                active
                  ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg`
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              } ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? item.label : ''}
            >
              <Icon className={`${collapsed ? 'w-6 h-6' : 'w-5 h-5'} flex-shrink-0`} />
              {!collapsed && (
                <div className="flex-1 text-left">
                  <div className="font-semibold">{item.label}</div>
                  {item.subtitle && (
                    <div className="text-xs opacity-75">{item.subtitle}</div>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="absolute bottom-4 left-0 right-0 px-4">
          <div className="text-xs text-gray-500 text-center">
            © 2025 PromptSpace
            <br />
            Powered by GLM API
          </div>
        </div>
      )}
    </aside>
  );
}
