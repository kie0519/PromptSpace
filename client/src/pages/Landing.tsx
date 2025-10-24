import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  Code2,
  Zap,
  Database,
  ArrowRight,
  Github,
  GraduationCap,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Landing() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero 动画
    const ctx = gsap.context(() => {
      // 标题动画
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      });

      // 子标题动画
      gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      // 按钮动画
      gsap.from('.hero-buttons', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'power2.out',
      });

      // 滚动触发的卡片动画
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.module-card');
        cards.forEach((card) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            y: 100,
            opacity: 0,
            rotateX: 45,
            scale: 0.8,
          });
        });
      }

      // 背景粒子动画
      gsap.to('.particle', {
        y: 'random(-100, 100)',
        x: 'random(-100, 100)',
        duration: 'random(3, 6)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: {
          amount: 2,
          from: 'random',
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const modules = [
    {
      id: 'quest',
      icon: Sparkles,
      title: 'PromptQuest',
      subtitle: '提示词冒险',
      description:
        '在赛博朋克世界中学习提示词工程。通过15个精心设计的关卡，掌握从基础到高级的提示词技巧。',
      gradient: 'from-cyan-500 to-blue-600',
      path: '/quest',
      features: ['15个游戏关卡', '实时AI验证', '技能成长系统'],
    },
    {
      id: 'ground',
      icon: Database,
      title: 'PromptGround',
      subtitle: '提示词广场',
      description:
        '浏览、收藏和分享优质提示词。从社区中发现灵感，构建你的提示词库。',
      gradient: 'from-purple-500 to-pink-600',
      path: '/ground',
      features: ['社区提示词库', '分类检索', '一键使用'],
    },
    {
      id: 'studio',
      icon: Code2,
      title: 'PromptStudio',
      subtitle: '开发工作室',
      description:
        '专业的提示词开发环境。测试、优化、批量处理，打造完美的AI交互体验。',
      gradient: 'from-orange-500 to-red-600',
      path: '/studio',
      features: ['提示词编辑', '参数配置', '批量处理'],
    },
    {
      id: 'learning',
      icon: GraduationCap,
      title: 'PromptLearning',
      subtitle: '系统学习',
      description:
        '结构化的提示词工程学习路径。从基础到高级，掌握核心技巧和框架方法。',
      gradient: 'from-green-500 to-teal-600',
      path: '/learning',
      features: ['4大学习模块', '9个交互示例', '实时API测试'],
    },
  ];

  return (
    <div ref={heroRef} className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      {/* 背景粒子效果 */}
      <div className="fixed inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-cyan-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(1px)',
            }}
          />
        ))}
      </div>

      {/* 导航栏 */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between backdrop-blur-sm bg-black/20">
        <div className="flex items-center gap-3">
          <Zap className="w-8 h-8 text-cyan-400" />
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            PromptSpace
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>
      </nav>

      {/* Hero 区域 */}
      <section className="min-h-screen flex flex-col items-center justify-center px-8 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="hero-title text-6xl md:text-8xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Master the Art
            </span>
            <br />
            <span className="text-white">of Prompting</span>
          </h1>

          <p className="hero-subtitle text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
            提示词工程的完整学习平台。从游戏化学习到专业开发，探索 AI 交互的无限可能。
          </p>

          <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/quest')}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-lg flex items-center justify-center gap-2 hover:scale-105 transition-transform"
            >
              开始冒险
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('/ground')}
              className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 rounded-lg font-semibold text-lg hover:bg-cyan-400/10 transition-colors"
            >
              浏览提示词
            </button>
          </div>
        </div>

        {/* 滚动提示 */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* 模块展示区域 */}
      <section ref={cardsRef} className="py-20 px-8">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            四大核心模块
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <div
                  key={module.id}
                  className="module-card group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-500 transition-all duration-500 flex flex-col"
                  style={{
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                >
                  {/* 渐变背景效果 */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${module.gradient} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-500`}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* 图标 */}
                    <div
                      className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${module.gradient} mb-4 group-hover:scale-110 transition-transform duration-500 self-start`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* 标题 */}
                    <h3 className="text-lg font-bold mb-1">{module.title}</h3>
                    <p className="text-xs text-gray-400 mb-3">{module.subtitle}</p>

                    {/* 描述 */}
                    <p className="text-sm text-gray-300 mb-4 flex-1 line-clamp-3">
                      {module.description}
                    </p>

                    {/* 特性列表 */}
                    <ul className="space-y-1.5 mb-4">
                      {module.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-xs text-gray-400"
                        >
                          <div className="w-1 h-1 bg-cyan-400 rounded-full flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* 按钮 */}
                    <button
                      onClick={() => navigate(module.path)}
                      className={`w-full py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all bg-gradient-to-r ${module.gradient} hover:shadow-lg`}
                    >
                      立即体验
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>© 2025 PromptSpace. Powered by GLM API.</p>
        </div>
      </footer>

      {/* 扫描线效果 */}
      <div className="fixed inset-0 pointer-events-none scanline opacity-10 z-50" />
    </div>
  );
}
