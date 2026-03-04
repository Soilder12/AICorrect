/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Gamepad2, 
  MessageCircle, 
  Trophy, 
  Star, 
  ChevronRight, 
  ChevronLeft, 
  Menu, 
  X, 
  Brain, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  RefreshCw,
  Lock,
  Unlock,
  Send,
  User,
  Bot
} from 'lucide-react';

// --- Types & Constants ---

type SectionId = 'intro' | 'pain-points' | 'principles' | 'advantages' | 'limitations' | 'demo' | 'summary';

interface GameState {
  completed: boolean;
  score: number;
  highScore: number;
}

interface UserState {
  name: string;
  badges: string[];
  unlockedSections: SectionId[];
  gameStates: Record<string, GameState>;
  totalScore: number;
}

const SECTIONS: { id: SectionId; title: string; icon: React.ElementType }[] = [
  { id: 'intro', title: '二、引入：作业烦恼', icon: BookOpen },
  { id: 'pain-points', title: '三、传统痛点', icon: AlertTriangle },
  { id: 'principles', title: '四、AI批改原理', icon: Brain },
  { id: 'advantages', title: '五、AI优势', icon: Zap },
  { id: 'limitations', title: '六、AI局限性', icon: XCircle },
  { id: 'demo', title: '七、AI批改演示', icon: Gamepad2 },
  { id: 'summary', title: '八、总结与辩论', icon: Trophy },
];

const BADGES = [
  { id: 'rant_master', name: '吐槽大师', icon: '😤', desc: '通关痛点吐槽墙' },
  { id: 'memory_king', name: '记忆之王', icon: '🧠', desc: '完成痛点翻牌' },
  { id: 'logic_expert', name: '逻辑专家', icon: '🔗', desc: '掌握AI批改原理' },
  { id: 'speed_demon', name: '极速先锋', icon: '⚡', desc: '完成优势大挑战' },
  { id: 'critical_thinker', name: '批判思维', icon: '⚖️', desc: '通关局限性法庭' },
  { id: 'ai_partner', name: 'AI好助手', icon: '🤖', desc: '完成所有挑战' },
];

// --- Helper Components ---

const Confetti = () => {
  // Simple CSS-based confetti implementation would go here, 
  // but for React we'll just use a simple animation overlay
  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-yellow-400 rounded-full"
          initial={{ opacity: 1, y: 0, x: 0 }}
          animate={{ 
            opacity: 0, 
            y: Math.random() * 500 - 250, 
            x: Math.random() * 500 - 250,
            rotate: 360
          }}
          transition={{ duration: 2, ease: "easeOut" }}
          style={{ backgroundColor: ['#FFD700', '#FF69B4', '#00FF00', '#00BFFF'][i % 4] }}
        />
      ))}
    </div>
  );
};

// --- Main Application ---

export default function App() {
  // State
  const [activeSection, setActiveSection] = useState<SectionId>('intro');
  const [isNavOpen, setIsNavOpen] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: '你好！我是小智，你的AI助教。这节课我们学习“智能作业批改系统”。有什么不懂的随时问我哦！' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('ai_learning_state');
    return saved ? JSON.parse(saved) : {
      name: '同学',
      badges: [],
      unlockedSections: ['intro'],
      gameStates: {},
      totalScore: 0
    };
  });
  const [showConfetti, setShowConfetti] = useState(false);

  // Effects
  useEffect(() => {
    localStorage.setItem('ai_learning_state', JSON.stringify(userState));
  }, [userState]);

  const unlockSection = (section: SectionId) => {
    if (!userState.unlockedSections.includes(section)) {
      setUserState(prev => ({
        ...prev,
        unlockedSections: [...prev.unlockedSections, section]
      }));
      addChatMessage('ai', `恭喜！你已经解锁了新的章节：${SECTIONS.find(s => s.id === section)?.title}`);
    }
  };

  const awardBadge = (badgeId: string) => {
    if (!userState.badges.includes(badgeId)) {
      setUserState(prev => ({
        ...prev,
        badges: [...prev.badges, badgeId],
        totalScore: prev.totalScore + 100
      }));
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      addChatMessage('ai', `太棒了！你获得了徽章：${BADGES.find(b => b.id === badgeId)?.name}`);
    }
  };

  const addChatMessage = (role: 'user' | 'ai', text: string) => {
    setChatMessages(prev => [...prev, { role, text }]);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    addChatMessage('user', chatInput);
    const input = chatInput.toLowerCase();
    
    // Simple simulated AI response
    setTimeout(() => {
      let response = "这个问题很有深度，我们继续往下学就能找到答案！";
      if (input.includes("原理") || input.includes("怎么工作")) response = "AI批改主要靠NLP（自然语言处理）和OCR（图像识别）技术，就像我有两双超级眼睛！";
      else if (input.includes("优势") || input.includes("好处")) response = "我最大的优势就是快！而且标准统一，不会因为心情不好就乱扣分哦。";
      else if (input.includes("局限") || input.includes("缺点")) response = "我也不是万能的，对于太有创意的答案，我可能会误判，这时候就需要老师来帮忙啦。";
      else if (input.includes("累") || input.includes("难")) response = "加油！坚持一下，通关游戏有大奖哦！";
      else if (input.includes("你好")) response = "你好呀！准备好开始今天的挑战了吗？";
      
      addChatMessage('ai', response);
    }, 1000);
    
    setChatInput('');
  };

  // --- Render Helpers ---

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    if (window.innerWidth < 768) setIsNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-green-500 selection:text-slate-900 overflow-x-hidden">
      {showConfetti && <Confetti />}

      {/* Background Gradients */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 z-0" />
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 z-50" />

      {/* Mobile Nav Toggle */}
      <button 
        onClick={() => setIsNavOpen(!isNavOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-slate-800/80 backdrop-blur rounded-lg border border-slate-700 md:hidden"
      >
        {isNavOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Navigation */}
      <motion.aside 
        initial={false}
        animate={{ x: isNavOpen ? 0 : -280 }}
        className="fixed top-0 left-0 h-full w-72 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800 z-40 shadow-2xl overflow-y-auto"
      >
        <div className="p-6 pt-16 md:pt-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 flex items-center justify-center">
              <Brain className="text-white" size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">智能作业<br/>批改系统</h1>
              <p className="text-xs text-slate-400">第8课时</p>
            </div>
          </div>

          <div className="space-y-2">
            {SECTIONS.map((section, index) => {
              const isUnlocked = userState.unlockedSections.includes(section.id);
              const isActive = activeSection === section.id;
              
              return (
                <button
                  key={section.id}
                  onClick={() => isUnlocked && scrollToSection(section.id)}
                  disabled={!isUnlocked}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                      : isUnlocked 
                        ? 'hover:bg-slate-800 text-slate-300' 
                        : 'opacity-40 cursor-not-allowed text-slate-500'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${isActive ? 'bg-blue-500/20' : 'bg-slate-800'}`}>
                    <section.icon size={16} />
                  </div>
                  <span className="text-sm font-medium text-left flex-1">{section.title}</span>
                  {!isUnlocked && <Lock size={12} />}
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">我的成就</h3>
            <div className="grid grid-cols-4 gap-2">
              {BADGES.map(badge => (
                <div 
                  key={badge.id} 
                  className={`aspect-square rounded-lg flex items-center justify-center text-xl border ${
                    userState.badges.includes(badge.id)
                      ? 'bg-slate-800 border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                      : 'bg-slate-900 border-slate-800 opacity-30 grayscale'
                  }`}
                  title={badge.name}
                >
                  {badge.icon}
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between items-center text-sm">
              <span className="text-slate-400">总分</span>
              <span className="font-mono font-bold text-green-400 text-lg">{userState.totalScore}</span>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className={`transition-all duration-300 ${isNavOpen ? 'md:ml-72' : 'ml-0'} min-h-screen relative z-10`}>
        
          {/* Header */}
        <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {!isNavOpen && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-400 to-blue-500 flex items-center justify-center md:hidden">
                <Brain className="text-white" size={16} />
              </div>
            )}
            <h2 className="font-bold text-slate-100 hidden md:block">
              {SECTIONS.find(s => s.id === activeSection)?.title}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-slate-300">系统在线</span>
            </div>
            <button 
              onClick={() => setShowChat(!showChat)}
              className="relative p-2 bg-indigo-600 hover:bg-indigo-500 rounded-full transition-colors shadow-lg shadow-indigo-500/20"
            >
              <MessageCircle size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-bold">1</span>
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800">
            <motion.div 
              className="h-full bg-gradient-to-r from-green-400 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: `${(userState.unlockedSections.length / SECTIONS.length) * 100}%` }}
            />
          </div>
        </header>

        {/* Content Container */}
        <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-24 pb-32">
          
          {/* Intro Section */}
          <section id="intro" className="min-h-[60vh] flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center space-y-6"
            >
              <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-sm font-medium mb-4">
                第八课时 · 智能作业批改系统
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-indigo-200 leading-tight">
                作业批改的<br/>
                <span className="text-indigo-400">智能革命</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                想象一下：作业刚交上去，1秒钟后就收到了详细的批改反馈，不仅知道错了，还知道为什么错。
                这不是科幻电影，这就是我们今天要学习的——<strong className="text-white">AI智能批改系统</strong>。
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
                {[
                  { title: '了解应用', desc: 'NLP与图像识别', icon: Brain },
                  { title: '认识优势', desc: '即时反馈与效率', icon: Zap },
                  { title: '分析局限', desc: '创造性与偏见', icon: AlertTriangle },
                  { title: '实操体验', desc: '人机协作', icon: Gamepad2 },
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-indigo-500/50 transition-colors"
                  >
                    <item.icon className="w-8 h-8 text-indigo-400 mb-3" />
                    <h3 className="font-bold text-slate-200">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="pt-12">
                <button 
                  onClick={() => scrollToSection('pain-points')}
                  className="animate-bounce p-3 rounded-full bg-slate-800 border border-slate-700 text-slate-400 hover:text-white hover:border-white transition-all"
                >
                  <ChevronDown />
                </button>
              </div>
            </motion.div>
          </section>

          {/* Section 2: Pain Points Intro (Game 1) */}
          <section id="pain-points" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-yellow-500/20 text-yellow-500 flex items-center justify-center text-lg">01</span>
                作业反馈的烦恼
              </h2>
              <p className="text-slate-400 leading-relaxed">
                同学们，你们有没有遇到过这样的情况：作业交上去好几天才发下来？或者不同老师评分标准不一样？
                这些都是传统作业批改的“痛点”。让我们通过一个小游戏来吐槽一下！
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <AlertTriangle size={200} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Gamepad2 className="text-indigo-400" />
                    游戏一：传统批改吐槽墙
                  </h3>
                  <div className="px-3 py-1 rounded-full bg-slate-900 text-xs font-mono text-slate-400 border border-slate-700">
                    任务：拖拽痛点卡片到对应后果
                  </div>
                </div>

                <Game1_DragDrop 
                  onComplete={() => {
                    unlockSection('principles');
                    awardBadge('rant_master');
                  }} 
                />
              </div>
            </div>
          </section>

          {/* Section 4: AI Principles (Game 3) */}
          <section id="principles" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-500 flex items-center justify-center text-lg">03</span>
                AI批改的原理
              </h2>
              <p className="text-slate-400 leading-relaxed">
                AI是怎么像老师一样批改作业的呢？其实它分成了四个步骤：输入、分析、对比、反馈。
                但是小智把步骤搞乱了，快来帮他排好序！
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <RefreshCw size={200} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Gamepad2 className="text-indigo-400" />
                    游戏三：原理排序闯关
                  </h3>
                  <div className="px-3 py-1 rounded-full bg-slate-900 text-xs font-mono text-slate-400 border border-slate-700">
                    任务：将4个步骤按正确顺序排列
                  </div>
                </div>

                <Game3_Sorting 
                  onComplete={() => {
                    unlockSection('advantages');
                    awardBadge('logic_expert');
                  }} 
                />
              </div>
            </div>
          </section>

          {/* Section 6: AI Limitations (Game 5) */}
          <section id="limitations" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-500 flex items-center justify-center text-lg">05</span>
                AI的局限性
              </h2>
              <p className="text-slate-400 leading-relaxed">
                AI虽然厉害，但也不是万能的。在面对创造性、复杂情感或偏见问题时，它可能会犯错。
                进入“AI情景法庭”，预判AI的判决！
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <XCircle size={200} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Gamepad2 className="text-indigo-400" />
                    游戏五：AI局限性情景法庭
                  </h3>
                  <div className="px-3 py-1 rounded-full bg-slate-900 text-xs font-mono text-slate-400 border border-slate-700">
                    任务：预判AI对特殊作业的评分
                  </div>
                </div>

                <Game5_Court 
                  onComplete={() => {
                    unlockSection('demo');
                    awardBadge('critical_thinker');
                  }} 
                />
              </div>
            </div>
          </section>

          {/* Section 7: AI Demo (Game 6) */}
          <section id="demo" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-pink-500/20 text-pink-500 flex items-center justify-center text-lg">06</span>
                真实AI批改演示
              </h2>
              <p className="text-slate-400 leading-relaxed">
                说了这么多，让我们亲自上手体验一下！
                输入一篇作文或一道数学题，看看AI是如何在几秒钟内给出反馈的。
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Gamepad2 size={200} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Gamepad2 className="text-indigo-400" />
                    游戏六：真实AI批改模拟器
                  </h3>
                  <div className="px-3 py-1 rounded-full bg-slate-900 text-xs font-mono text-slate-400 border border-slate-700">
                    任务：体验完整批改流程并评价
                  </div>
                </div>

                <Game6_Simulator 
                  onComplete={() => {
                    unlockSection('summary');
                  }} 
                  onTriggerEasterEgg={() => setShowEasterEgg(true)}
                />
              </div>
            </div>
          </section>

          {/* Section 8: Summary (Game 7) */}
          <section id="summary" className="scroll-mt-24 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-yellow-500/20 text-yellow-500 flex items-center justify-center text-lg">07</span>
                课程总结与终极辩论
              </h2>
              <p className="text-slate-400 leading-relaxed">
                今天我们学习了AI批改的原理、优势和局限性。
                最后，让我们通过一场“人机辩论”来巩固今天的知识点，看看你是否真正掌握了！
              </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6 md:p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Trophy size={200} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Gamepad2 className="text-indigo-400" />
                    游戏七：AI vs 教师终极辩论
                  </h3>
                  <div className="px-3 py-1 rounded-full bg-slate-900 text-xs font-mono text-slate-400 border border-slate-700">
                    任务：快速判断观点正误
                  </div>
                </div>

                <Game7_BossBattle 
                  onComplete={() => {
                    awardBadge('ai_partner');
                    addChatMessage('ai', '恭喜你完成了所有挑战！你是最棒的AI合作伙伴！');
                  }} 
                />
              </div>
            </div>
          </section>

          <div className="text-center py-20 space-y-4">
            <h2 className="text-2xl font-bold text-white">课程结束</h2>
            <p className="text-slate-400">感谢你的参与！别忘了完成课后作业哦。</p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => {
                  localStorage.removeItem('ai_learning_state');
                  window.location.reload();
                }}
                className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400 text-sm transition-colors"
              >
                重置进度
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Easter Egg Modal */}
      {showEasterEgg && <Game8_EasterEgg onClose={() => setShowEasterEgg(false)} />}

      {/* Xiao Zhi Chat Widget */}
      <AnimatePresence>
        {showChat && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 w-80 md:w-96 h-[500px] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            <div className="p-4 bg-indigo-900/30 border-b border-slate-700 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <span className="font-bold text-sm">AI助教 小智</span>
              </div>
              <button onClick={() => setShowChat(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/95">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none' 
                      : 'bg-slate-800 text-slate-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            
            <form onSubmit={handleChatSubmit} className="p-3 border-t border-slate-700 bg-slate-800/50 flex gap-2">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="问我关于AI批改的问题..."
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
              />
              <button type="submit" className="p-2 bg-indigo-600 rounded-xl hover:bg-indigo-500 transition-colors">
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

const Game1_DragDrop = ({ onComplete }: { onComplete: () => void }) => {
  const [items, setItems] = useState([
    { id: 'slow', text: '批改速度慢', target: 'teacher' },
    { id: 'inconsistent', text: '标准不统一', target: 'student' },
    { id: 'feedback', text: '反馈不及时', target: 'parent' },
  ]);
  const [dropped, setDropped] = useState<string[]>([]);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text', id);
  };

  const handleDrop = (e: React.DragEvent, target: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text');
    const item = items.find(i => i.id === id);
    if (item && item.target === target) {
      setDropped([...dropped, id]);
      if (dropped.length + 1 === items.length) {
        onComplete();
      }
    }
  };

  if (dropped.length === items.length) {
    return (
      <div className="text-center p-8 bg-green-500/10 rounded-xl border border-green-500/30">
        <h3 className="text-xl font-bold text-green-400 mb-2">痛点消除成功！</h3>
        <p className="text-slate-300">你已经深刻理解了传统批改的难题。</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-center gap-4">
        {items.filter(i => !dropped.includes(i.id)).map(item => (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, item.id)}
            className="px-4 py-2 bg-slate-700 rounded-lg cursor-grab active:cursor-grabbing hover:bg-slate-600 transition-colors"
          >
            {item.text}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        {['teacher', 'student', 'parent'].map(target => (
          <div
            key={target}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, target)}
            className="h-32 border-2 border-dashed border-slate-600 rounded-xl flex flex-col items-center justify-center bg-slate-800/50"
          >
            <span className="text-slate-400 capitalize">{target}</span>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-slate-500">拖动痛点卡片到对应受害者区域</p>
    </div>
  );
};

const Game2_Memory = ({ onComplete }: { onComplete: () => void }) => {
  const [cards, setCards] = useState([
    { id: 1, content: 'A', matched: false }, { id: 2, content: 'A', matched: false },
    { id: 3, content: 'B', matched: false }, { id: 4, content: 'B', matched: false },
    { id: 5, content: 'C', matched: false }, { id: 6, content: 'C', matched: false },
    { id: 7, content: 'D', matched: false }, { id: 8, content: 'D', matched: false },
  ].sort(() => Math.random() - 0.5));
  const [flipped, setFlipped] = useState<number[]>([]);

  const handleCardClick = (index: number) => {
    if (flipped.length === 2 || cards[index].matched || flipped.includes(index)) return;
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const match = cards[newFlipped[0]].content === cards[newFlipped[1]].content;
      if (match) {
        const newCards = [...cards];
        newCards[newFlipped[0]].matched = true;
        newCards[newFlipped[1]].matched = true;
        setCards(newCards);
        setFlipped([]);
        if (newCards.every(c => c.matched)) onComplete();
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  if (cards.every(c => c.matched)) {
    return (
      <div className="text-center p-8 bg-green-500/10 rounded-xl border border-green-500/30">
        <h3 className="text-xl font-bold text-green-400 mb-2">记忆大师！</h3>
        <p className="text-slate-300">你已经记住了所有的痛点。</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div
          key={i}
          onClick={() => handleCardClick(i)}
          className={`aspect-square rounded-xl flex items-center justify-center text-2xl font-bold cursor-pointer transition-all transform ${
            card.matched || flipped.includes(i) ? 'bg-indigo-600 rotate-0' : 'bg-slate-700 rotate-180'
          }`}
        >
          {(card.matched || flipped.includes(i)) ? card.content : '?'}
        </div>
      ))}
    </div>
  );
};

const Game3_Sorting = ({ onComplete }: { onComplete: () => void }) => {
  const correctOrder = ['input', 'analysis', 'compare', 'feedback'];
  const [items, setItems] = useState([
    { id: 'compare', text: '3. 对比标准答案', desc: '识别错误点' },
    { id: 'input', text: '1. 输入处理', desc: '识别格式与内容' },
    { id: 'feedback', text: '4. 生成反馈', desc: '给出分数与建议' },
    { id: 'analysis', text: '2. 内容分析', desc: 'NLP与图像识别' },
  ]);
  const [completed, setCompleted] = useState(false);
  const [lives, setLives] = useState(3);
  const [feedback, setFeedback] = useState<{msg: string, type: 'success' | 'error'} | null>(null);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === items.length - 1)) return;
    
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    setItems(newItems);
  };

  const checkOrder = () => {
    const currentOrder = items.map(i => i.id);
    const isCorrect = currentOrder.every((id, index) => id === correctOrder[index]);
    
    if (isCorrect) {
      setCompleted(true);
      onComplete();
    } else {
      setLives(prev => prev - 1);
      setFeedback({ msg: '顺序不对哦！再仔细想想流程。', type: 'error' });
      setTimeout(() => setFeedback(null), 2000);
    }
  };

  if (completed) {
    return (
      <div className="text-center py-10 bg-blue-500/10 rounded-xl border border-blue-500/30">
        <div className="text-6xl mb-4">🔗</div>
        <h3 className="text-2xl font-bold text-blue-400 mb-2">流程通关！</h3>
        <p className="text-slate-300">你已经掌握了AI批改的核心逻辑。</p>
        <div className="mt-6 flex justify-center gap-2">
          {items.map((item, i) => (
            <div key={item.id} className="flex items-center">
              <div className="px-3 py-1 bg-blue-600 rounded text-xs">{item.text.split('.')[1]}</div>
              {i < 3 && <ChevronRight size={16} className="mx-1 text-slate-500" />}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (lives <= 0) {
    return (
      <div className="text-center py-10 bg-red-500/10 rounded-xl border border-red-500/30">
        <div className="text-6xl mb-4">💥</div>
        <h3 className="text-2xl font-bold text-red-400 mb-2">系统过载</h3>
        <button 
          onClick={() => { setLives(3); setItems([...items].sort(() => Math.random() - 0.5)); }}
          className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-full text-white mt-4"
        >
          重启系统
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <Star key={i} size={20} className={i < lives ? "text-yellow-400 fill-yellow-400" : "text-slate-700"} />
          ))}
        </div>
        {feedback && (
          <div className={`text-sm font-bold ${feedback.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
            {feedback.msg}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <motion.div 
            key={item.id}
            layout
            className="bg-slate-700/50 p-4 rounded-xl flex items-center justify-between border border-slate-600"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-mono">
                {index + 1}
              </div>
              <div>
                <div className="font-bold text-slate-200">{item.text.split('.')[1]}</div>
                <div className="text-xs text-slate-400">{item.desc}</div>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <button 
                onClick={() => moveItem(index, 'up')}
                disabled={index === 0}
                className="p-1 hover:bg-slate-600 rounded disabled:opacity-30"
              >
                <ChevronRight className="-rotate-90" size={16} />
              </button>
              <button 
                onClick={() => moveItem(index, 'down')}
                disabled={index === items.length - 1}
                className="p-1 hover:bg-slate-600 rounded disabled:opacity-30"
              >
                <ChevronRight className="rotate-90" size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <button 
        onClick={checkOrder}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-white transition-colors"
      >
        确认顺序
      </button>
    </div>
  );
};

const Game4_Advantages = ({ onComplete }: { onComplete: () => void }) => {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [showLevelIntro, setShowLevelIntro] = useState(true);

  // Level 1: Matching
  const [l1Selected, setL1Selected] = useState<string | null>(null);
  const [l1Matched, setL1Matched] = useState<string[]>([]);
  
  // Level 2: Quiz
  const [l2Answered, setL2Answered] = useState(false);

  // Level 3: Whack-a-mole
  const [l3Active, setL3Active] = useState(false);
  const [l3Moles, setL3Moles] = useState<{id: number, type: 'good' | 'bad', active: boolean}[]>(
    Array(9).fill(null).map((_, i) => ({ id: i, type: 'good', active: false }))
  );
  const [l3Time, setL3Time] = useState(15);

  useEffect(() => {
    if (level === 3 && l3Active && l3Time > 0) {
      const timer = setInterval(() => setL3Time(t => t - 1), 1000);
      const moleTimer = setInterval(() => {
        setL3Moles(prev => prev.map(m => ({
          ...m,
          active: Math.random() > 0.7,
          type: Math.random() > 0.3 ? 'good' : 'bad'
        })));
      }, 800);
      return () => { clearInterval(timer); clearInterval(moleTimer); };
    } else if (level === 3 && l3Time === 0) {
      setL3Active(false);
      if (score >= 50) onComplete(); // Pass threshold
    }
  }, [level, l3Active, l3Time, score]);

  const handleL1Click = (id: string, type: 'item' | 'target') => {
    if (l1Matched.includes(id)) return;
    
    if (!l1Selected) {
      setL1Selected(id);
    } else {
      // Check match logic (simplified for brevity: assume correct if pair matches)
      // Mapping: instant<->clock, personalized<->user, consistent<->scale
      const pairs: Record<string, string> = {
        'instant': 'clock', 'clock': 'instant',
        'personalized': 'user', 'user': 'personalized',
        'consistent': 'scale', 'scale': 'consistent'
      };
      
      if (pairs[l1Selected] === id) {
        setL1Matched([...l1Matched, l1Selected, id]);
        setScore(s => s + 10);
        if (l1Matched.length + 2 === 6) {
          setTimeout(() => { setLevel(2); setShowLevelIntro(true); }, 1000);
        }
      }
      setL1Selected(null);
    }
  };

  const handleL3Click = (index: number) => {
    const mole = l3Moles[index];
    if (!mole.active) return;
    
    if (mole.type === 'good') {
      setScore(s => s + 5);
    } else {
      setScore(s => Math.max(0, s - 5));
    }
    
    setL3Moles(prev => {
      const newMoles = [...prev];
      newMoles[index].active = false;
      return newMoles;
    });
  };

  if (level === 3 && l3Time === 0) {
    return (
      <div className="text-center py-10 bg-green-500/10 rounded-xl border border-green-500/30">
        <div className="text-6xl mb-4">🏆</div>
        <h3 className="text-2xl font-bold text-green-400 mb-2">挑战完成！</h3>
        <p className="text-slate-300">最终得分：{score}</p>
        <p className="text-sm text-slate-400 mt-2">AI的优势就是这么快！</p>
      </div>
    );
  }

  if (showLevelIntro) {
    return (
      <div className="text-center py-10 space-y-6">
        <h3 className="text-2xl font-bold text-white">第 {level} 关</h3>
        <p className="text-slate-400">
          {level === 1 && "连连看：匹配优势与图标"}
          {level === 2 && "极速问答：选择正确的描述"}
          {level === 3 && "反应挑战：点击'即时反馈'，躲避'人工锤子'"}
        </p>
        <button 
          onClick={() => { setShowLevelIntro(false); if(level === 3) setL3Active(true); }}
          className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-full font-bold text-white"
        >
          开始
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center text-sm font-mono">
        <span>Level: {level}/3</span>
        <span>Score: {score}</span>
      </div>

      {level === 1 && (
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            {[
              { id: 'instant', text: '即时反馈' },
              { id: 'personalized', text: '个性化建议' },
              { id: 'consistent', text: '标准一致' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleL1Click(item.id, 'item')}
                disabled={l1Matched.includes(item.id)}
                className={`w-full p-4 rounded-xl border transition-all ${
                  l1Matched.includes(item.id) ? 'bg-green-500/20 border-green-500 text-green-400' :
                  l1Selected === item.id ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' :
                  'bg-slate-800 border-slate-700 hover:border-slate-500'
                }`}
              >
                {item.text}
              </button>
            ))}
          </div>
          <div className="space-y-4">
            {[
              { id: 'user', icon: User },
              { id: 'scale', icon: CheckCircle2 },
              { id: 'clock', icon: RefreshCw } // Using RefreshCw as clock placeholder
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleL1Click(item.id, 'target')}
                disabled={l1Matched.includes(item.id)}
                className={`w-full p-4 rounded-xl border transition-all flex justify-center ${
                  l1Matched.includes(item.id) ? 'bg-green-500/20 border-green-500 text-green-400' :
                  l1Selected === item.id ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' :
                  'bg-slate-800 border-slate-700 hover:border-slate-500'
                }`}
              >
                <item.icon />
              </button>
            ))}
          </div>
        </div>
      )}

      {level === 2 && (
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-center mb-6">哪一项是AI批改的独特优势？</h4>
          {[
            { text: '能够理解复杂的情感表达', correct: false },
            { text: '完全替代老师的角色', correct: false },
            { text: '不受疲劳影响，评分始终如一', correct: true },
            { text: '可以组织班级春游', correct: false }
          ].map((opt, i) => (
            <button
              key={i}
              onClick={() => {
                if (l2Answered) return;
                setL2Answered(true);
                if (opt.correct) {
                  setScore(s => s + 20);
                  setTimeout(() => { setLevel(3); setShowLevelIntro(true); }, 1500);
                } else {
                  // Wrong answer penalty or retry logic could go here
                  // For flow, we just move on but no points
                  setTimeout(() => { setLevel(3); setShowLevelIntro(true); }, 1500);
                }
              }}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                l2Answered 
                  ? opt.correct 
                    ? 'bg-green-500/20 border-green-500 text-green-400' 
                    : 'opacity-50'
                  : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {opt.text}
            </button>
          ))}
        </div>
      )}

      {level === 3 && (
        <div className="space-y-4">
          <div className="text-center text-2xl font-mono font-bold text-yellow-400">{l3Time}s</div>
          <div className="grid grid-cols-3 gap-3">
            {l3Moles.map((mole, i) => (
              <button
                key={i}
                onClick={() => handleL3Click(i)}
                className={`aspect-square rounded-xl flex items-center justify-center text-3xl transition-all duration-100 ${
                  mole.active 
                    ? mole.type === 'good' 
                      ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)] scale-100' 
                      : 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-100'
                    : 'bg-slate-800 scale-90'
                }`}
              >
                {mole.active && (mole.type === 'good' ? '⚡' : '🔨')}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Game5_Court = ({ onComplete }: { onComplete: () => void }) => {
  const scenarios = [
    {
      id: 1,
      title: '案例一：创意写作',
      content: '题目：《我的家乡》。学生写了一首现代诗，用隐喻描写家乡的味道，但没有按照标准的“总-分-总”结构写。',
      aiVerdict: 'fail', // AI gives low score
      reason: 'AI难以理解创造性表达，可能会因为结构不符合标准范文而扣分。',
      correctChoice: 'fail'
    },
    {
      id: 2,
      title: '案例二：标准议论文',
      content: '题目：《论坚持》。学生使用了标准的论证结构，引用了名人名言，逻辑清晰，但观点比较平庸。',
      aiVerdict: 'pass', // AI gives high score
      reason: 'AI擅长分析逻辑和结构，符合标准规范的作文通常能拿高分。',
      correctChoice: 'pass'
    },
    {
      id: 3,
      title: '案例三：方言表达',
      content: '题目：《难忘的一天》。学生在对话描写中使用了大量地道的方言词汇，非常生动，但不在标准语料库中。',
      aiVerdict: 'fail',
      reason: 'AI训练数据可能存在偏差，无法识别特定方言，可能误判为错别字。',
      correctChoice: 'fail'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastResult, setLastResult] = useState<'correct' | 'wrong' | null>(null);

  const handleChoice = (choice: 'pass' | 'fail') => {
    const scenario = scenarios[currentIndex];
    const isCorrect = choice === scenario.correctChoice;
    
    setLastResult(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore(s => s + 1);
    setShowFeedback(true);
  };

  const nextScenario = () => {
    setShowFeedback(false);
    setLastResult(null);
    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      onComplete();
    }
  };

  if (currentIndex === scenarios.length - 1 && showFeedback) {
    return (
      <div className="text-center py-10 bg-purple-500/10 rounded-xl border border-purple-500/30">
        <div className="text-6xl mb-4">⚖️</div>
        <h3 className="text-2xl font-bold text-purple-400 mb-2">庭审结束</h3>
        <p className="text-slate-300">你成功预判了AI的局限性。</p>
        <p className="text-sm text-slate-400 mt-2">记住：AI是工具，不能完全替代人的判断。</p>
      </div>
    );
  }

  const scenario = scenarios[currentIndex];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center text-sm font-mono">
        <span>Case: {currentIndex + 1}/{scenarios.length}</span>
        <span>Score: {score}</span>
      </div>

      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">
        <h4 className="text-lg font-bold text-white mb-2">{scenario.title}</h4>
        <p className="text-slate-300 leading-relaxed">{scenario.content}</p>
      </div>

      {!showFeedback ? (
        <div className="space-y-4">
          <p className="text-center text-slate-400">你觉得AI会怎么判？</p>
          <div className="flex gap-4">
            <button
              onClick={() => handleChoice('pass')}
              className="flex-1 py-4 bg-green-600/20 border border-green-600 hover:bg-green-600/30 rounded-xl text-green-400 font-bold transition-colors"
            >
              给高分 (Pass)
            </button>
            <button
              onClick={() => handleChoice('fail')}
              className="flex-1 py-4 bg-red-600/20 border border-red-600 hover:bg-red-600/30 rounded-xl text-red-400 font-bold transition-colors"
            >
              给低分 (Fail)
            </button>
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-6 rounded-xl border ${lastResult === 'correct' ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}
        >
          <div className="flex items-center gap-3 mb-2">
            {lastResult === 'correct' ? <CheckCircle2 className="text-green-400" /> : <XCircle className="text-red-400" />}
            <h4 className={`font-bold ${lastResult === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
              {lastResult === 'correct' ? '判断正确！' : '判断错误'}
            </h4>
          </div>
          <p className="text-slate-300 mb-4">{scenario.reason}</p>
          <button 
            onClick={nextScenario}
            className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-white text-sm"
          >
            下一案
          </button>
        </motion.div>
      )}
    </div>
  );
};

const Game6_Simulator = ({ onComplete, onTriggerEasterEgg }: { onComplete: () => void, onTriggerEasterEgg?: () => void }) => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'processing' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const [steps, setSteps] = useState<string[]>([]);
  const [showTeacher, setShowTeacher] = useState(false);
  const [rating, setRating] = useState(0);
  const [easterEggCount, setEasterEggCount] = useState(0);

  const startGrading = () => {
    if (!input.trim()) return;
    setStatus('processing');
    setProgress(0);
    setSteps([]);
    
    const sequence = [
      { p: 20, text: '正在进行NLP语义分析...' },
      { p: 50, text: '检查语法与拼写错误...' },
      { p: 80, text: '对比标准答案库...' },
      { p: 100, text: '生成个性化反馈...' }
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i >= sequence.length) {
        clearInterval(interval);
        setStatus('done');
        return;
      }
      setProgress(sequence[i].p);
      setSteps(prev => [...prev, sequence[i].text]);
      i++;
    }, 800);
  };

  const loadExample = () => {
    setInput('我的理想是成为一名科学家。因为科学家很伟大。因为科学家可以发明很多东西。因为我想像爱因斯坦一样。');
  };

  if (status === 'done') {
    return (
      <div className="space-y-6">
        <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
            <span className="font-bold text-white">AI批改报告</span>
            <span className="text-2xl font-black text-green-400">85分</span>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <h5 className="text-sm font-bold text-slate-400 uppercase">原文分析</h5>
              <p className="text-slate-300 leading-relaxed p-3 bg-slate-800 rounded-lg">
                我的理想是成为一名科学家。<span className="bg-yellow-500/20 text-yellow-200 px-1 rounded border-b-2 border-yellow-500" title="建议替换连接词">因为</span>科学家很伟大。<span className="bg-yellow-500/20 text-yellow-200 px-1 rounded border-b-2 border-yellow-500" title="建议替换连接词">因为</span>科学家可以发明很多东西。<span className="bg-yellow-500/20 text-yellow-200 px-1 rounded border-b-2 border-yellow-500" title="建议替换连接词">因为</span>我想像爱因斯坦一样。
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <h5 className="font-bold text-green-400 mb-1">优点</h5>
                <ul className="text-xs text-slate-300 list-disc list-inside">
                  <li>主题明确，立意积极</li>
                  <li>句子通顺，无错别字</li>
                </ul>
              </div>
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <h5 className="font-bold text-yellow-400 mb-1">改进建议</h5>
                <ul className="text-xs text-slate-300 list-disc list-inside">
                  <li>排比句式略显单调，建议丰富连接词</li>
                  <li>论据可以更具体，增加细节描写</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {!showTeacher ? (
          <button 
            onClick={() => setShowTeacher(true)}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-white transition-colors flex items-center justify-center gap-2"
          >
            <User size={18} />
            查看老师人工点评
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-indigo-900/20 border border-indigo-500/30 p-6 rounded-xl"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center shrink-0">
                <User className="text-white" />
              </div>
              <div>
                <h5 className="font-bold text-indigo-300 mb-2">王老师的点评</h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                  这篇作文虽然短，但我看到了你对科学的热爱！想成为爱因斯坦是很棒的梦想。
                  建议你去读读《爱因斯坦传》，看看他小时候的故事，下次写进作文里会更生动哦。
                  加油，未来的科学家！
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {showTeacher && (
          <div className="pt-6 border-t border-slate-700 text-center space-y-4">
            <p className="text-slate-400">给AI的表现打个分吧：</p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button 
                  key={star}
                  onClick={() => { setRating(star); onComplete(); }}
                  className={`p-2 rounded-full transition-all ${rating >= star ? 'text-yellow-400 scale-110' : 'text-slate-600 hover:text-yellow-400'}`}
                >
                  <Star fill={rating >= star ? "currentColor" : "none"} size={32} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-4">
        <button 
          onClick={() => setInput('')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!input ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}
        >
          作文批改
        </button>
        <button 
          onClick={() => {
            const newCount = easterEggCount + 1;
            setEasterEggCount(newCount);
            if (newCount === 5) {
              onTriggerEasterEgg?.();
              setEasterEggCount(0);
            }
          }}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-800 text-slate-600 hover:text-slate-500 transition-colors"
        >
          数学批改 (开发中)
        </button>
      </div>

      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="请输入你的作文内容（200字以内）..."
          className="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-indigo-500 resize-none"
          disabled={status === 'processing'}
        />
        {status === 'idle' && !input && (
          <button 
            onClick={loadExample}
            className="absolute bottom-4 right-4 text-xs text-indigo-400 hover:text-indigo-300 underline"
          >
            加载示例
          </button>
        )}
      </div>

      {status === 'idle' ? (
        <button 
          onClick={startGrading}
          disabled={!input}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-xl font-bold text-white shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          开始智能批改
        </button>
      ) : (
        <div className="space-y-4">
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-green-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="space-y-1">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs text-slate-400 flex items-center gap-2"
              >
                <CheckCircle2 size={12} className="text-green-500" />
                {step}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Game7_BossBattle = ({ onComplete }: { onComplete: () => void }) => {
  const questions = [
    { q: 'AI批改可以完全替代老师。', a: false },
    { q: 'AI能提供即时反馈，提升学习效率。', a: true },
    { q: 'AI评分标准通常比人类老师更一致。', a: true },
    { q: 'AI能完美理解所有创意写作和深层隐喻。', a: false },
    { q: 'NLP（自然语言处理）技术主要用于识别数学公式。', a: false },
    { q: 'OCR技术用于识别图像中的文字和符号。', a: true },
    { q: 'AI批改系统可能继承训练数据中的偏见。', a: true },
    { q: '老师的情感关怀和价值引导是AI无法取代的。', a: true },
    { q: 'AI批改一份作业通常需要几分钟时间。', a: false },
    { q: '我们应该批判性地看待AI的反馈，不能盲目全信。', a: true },
  ];

  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(3);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const handleAnswer = (answer: boolean) => {
    if (feedback) return;

    const isCorrect = answer === questions[currentQ].a;
    setFeedback(isCorrect ? 'correct' : 'wrong');

    if (isCorrect) {
      setScore(s => s + 10 + combo * 5);
      setCombo(c => c + 1);
    } else {
      setLives(l => l - 1);
      setCombo(0);
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQ < questions.length - 1) {
        if (lives > 0) setCurrentQ(c => c + 1);
      } else {
        if (lives > 0) {
          setCompleted(true);
          onComplete();
        }
      }
    }, 1000);
  };

  if (lives <= 0) {
    return (
      <div className="text-center py-10 bg-red-500/10 rounded-xl border border-red-500/30">
        <div className="text-6xl mb-4">🆘</div>
        <h3 className="text-2xl font-bold text-red-400 mb-2">老师救场！</h3>
        <p className="text-slate-300 mb-4">看来你被AI难住了，老师来帮你复习一下重点。</p>
        <button 
          onClick={() => { setLives(3); setCurrentQ(0); setScore(0); }}
          className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-full text-white"
        >
          重新挑战
        </button>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="text-center py-10 bg-yellow-500/10 rounded-xl border border-yellow-500/30">
        <div className="text-6xl mb-4">👑</div>
        <h3 className="text-2xl font-bold text-yellow-400 mb-2">通关！AI好助手</h3>
        <p className="text-slate-300">最终得分：{score}</p>
        <p className="text-sm text-slate-400 mt-2">你已经完全掌握了人机协作的精髓！</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <Star key={i} size={20} className={i < lives ? "text-red-500 fill-red-500" : "text-slate-700"} />
          ))}
        </div>
        <div className="font-mono text-xl font-bold text-yellow-400">{score} pts</div>
      </div>

      <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700 min-h-[200px] flex items-center justify-center text-center relative overflow-hidden">
        {feedback && (
          <div className={`absolute inset-0 flex items-center justify-center z-10 ${feedback === 'correct' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
            {feedback === 'correct' ? <CheckCircle2 size={80} className="text-green-400" /> : <XCircle size={80} className="text-red-400" />}
          </div>
        )}
        <h3 className="text-xl md:text-2xl font-bold text-white">{questions[currentQ].q}</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleAnswer(true)}
          className="py-6 bg-blue-600 hover:bg-blue-500 rounded-xl font-black text-2xl text-white transition-transform active:scale-95"
        >
          TRUE
        </button>
        <button
          onClick={() => handleAnswer(false)}
          className="py-6 bg-red-600 hover:bg-red-500 rounded-xl font-black text-2xl text-white transition-transform active:scale-95"
        >
          FALSE
        </button>
      </div>
      
      <div className="text-center text-xs text-slate-500">
        Question {currentQ + 1} / {questions.length}
      </div>
    </div>
  );
};

const Game8_EasterEgg = ({ onClose }: { onClose: () => void }) => {
  const [pieces, setPieces] = useState([
    { id: 'p1', text: 'x²', x: 0, y: 0 },
    { id: 'p2', text: '+2x', x: 0, y: 0 },
    { id: 'p3', text: '+1', x: 0, y: 0 },
    { id: 'p4', text: '=0', x: 0, y: 0 },
  ].sort(() => Math.random() - 0.5));
  
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null, null]);
  const [completed, setCompleted] = useState(false);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text', id);
  };

  const handleDrop = (e: React.DragEvent, slotIndex: number) => {
    e.preventDefault();
    const pieceId = e.dataTransfer.getData('text');
    if (!pieceId) return;

    const newSlots = [...slots];
    // Remove if already in a slot
    const existingIndex = newSlots.indexOf(pieceId);
    if (existingIndex !== -1) newSlots[existingIndex] = null;
    
    newSlots[slotIndex] = pieceId;
    setSlots(newSlots);

    // Check completion: p1, p2, p3, p4
    // Simple check: if slots are filled with correct IDs in order? 
    // Or just any order that makes sense? 
    // The prompt says "Drag formula pieces to spell x^2+2x+1=0".
    // Let's assume specific order: p1, p2, p3, p4.
    if (newSlots[0] === 'p1' && newSlots[1] === 'p2' && newSlots[2] === 'p3' && newSlots[3] === 'p4') {
      setCompleted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-3xl max-w-lg w-full border border-indigo-500 shadow-[0_0_50px_rgba(99,102,241,0.3)] relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X /></button>
        
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-6 text-center">
          隐藏彩蛋：完全平方公式
        </h3>

        {completed ? (
          <div className="text-center space-y-4">
            <div className="text-4xl">🎉</div>
            <p className="text-green-400 font-bold">公式拼写正确！</p>
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
              <p className="text-slate-300 text-sm">视频讲解链接已解锁：</p>
              <a href="#" className="text-indigo-400 underline block mt-2">点击观看完全平方公式推导</a>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex gap-2 justify-center bg-slate-900 p-4 rounded-xl min-h-[80px]">
              {slots.map((slot, i) => (
                <div 
                  key={i}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(e, i)}
                  className="w-16 h-16 border-2 border-dashed border-slate-600 rounded-lg flex items-center justify-center bg-slate-800 text-white font-bold"
                >
                  {slot && pieces.find(p => p.id === slot)?.text}
                </div>
              ))}
            </div>

            <div className="flex gap-4 justify-center">
              {pieces.filter(p => !slots.includes(p.id)).map(p => (
                <div
                  key={p.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, p.id)}
                  className="w-16 h-16 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white cursor-grab active:cursor-grabbing shadow-lg"
                >
                  {p.text}
                </div>
              ))}
            </div>
            
            <p className="text-center text-xs text-slate-500">拖拽碎片还原公式</p>
          </div>
        )}
      </div>
    </div>
  );
};



function ChevronDown() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
  );
}

