import { motion, AnimatePresence, useScroll, useTransform, useVelocity, useMotionValue } from 'motion/react';
import { MapPin, Home, Users, ArrowRight, Compass, Bot, MessageSquare, ThumbsUp, Globe, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const waveHeight = useMotionValue(50);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  useEffect(() => {
    let animationFrameId: number;
    let targetHeight = 50;
    let currentHeight = 50;
    let idleTime = 0;
    let isWashing = false;
    let washProgress = 0;
    let startWashHeight = 50;
    let noiseTime = 0;

    const update = () => {
      const velocity = scrollVelocity.get();
      
      if (Math.abs(velocity) > 10) {
        isWashing = false;
        washProgress = 0;
        idleTime = 0;
        
        if (velocity > 0) {
          const pushUp = Math.min(velocity / 30, 40);
          targetHeight = 50 - pushUp;
        } else {
          targetHeight = 50;
        }
      } else {
        idleTime += 16;
        
        if (idleTime > 150 && !isWashing && currentHeight < 45) {
          isWashing = true;
          washProgress = 0;
          startWashHeight = currentHeight;
        }
        
        if (isWashing) {
          washProgress += 16;
          if (washProgress < 1200) {
            const t = washProgress / 1200;
            const easeOut = 1 - Math.pow(1 - t, 3);
            targetHeight = startWashHeight + (75 - startWashHeight) * easeOut;
          } else if (washProgress < 4500) {
            const t = (washProgress - 1200) / 3300;
            const easeInOut = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            targetHeight = 75 - (25 * easeInOut);
          } else {
            isWashing = false;
            targetHeight = 50;
          }
        } else {
          noiseTime += 0.005;
          const noiseOffset = Math.sin(noiseTime) * 0.8 + Math.sin(noiseTime * 2.1) * 0.4 + Math.sin(noiseTime * 0.7) * 0.6;
          targetHeight = 50 + noiseOffset;
        }
      }
      
      let lerpFactor = 0.05;
      if (isWashing) {
        lerpFactor = 0.1;
      } else if (Math.abs(velocity) > 10) {
        lerpFactor = 0.1;
      } else {
        lerpFactor = 0.02;
      }
      
      currentHeight += (targetHeight - currentHeight) * lerpFactor;
      waveHeight.set(currentHeight);
      
      animationFrameId = requestAnimationFrame(update);
    };
    
    update();
    return () => cancelAnimationFrame(animationFrameId);
  }, [scrollVelocity, waveHeight]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  const content = {
    zh: {
      nav: { features: '功能特色', dorms: '热门宿舍', reviews: '真实评价', login: '登录', start: '开始使用' },
      hero: {
        badge: '专为 UIUC 学生打造',
        title1: '寻找最适合你的 ',
        titleHighlight: 'UIUC 宿舍',
        desc: 'iGuide 帮你轻松探索校园住宿，查看真实评价，并与 AI 助手对话获取选房建议。',
        btnExplore: '探索宿舍',
        btnAI: 'AI 选房助手',
        trusted: '已有',
        trustedHighlight: '500+',
        trustedEnd: '位 UIUC 同学加入',
        floatingTitle: 'xx% 好评率',
        floatingDesc: '基于 xx+ 条真实评价'
      },
      features: {
        title: '全方位了解你的未来宿舍',
        desc: '不要把住宿交给运气。在选房前获取每个宿舍楼的内部真实信息。',
        items: [
          { title: 'AI 选房助手', desc: '不知道怎么选？让 AI 助手根据你的生活习惯和偏好，推荐最适合你的宿舍。' },
          { title: '校园互动地图', desc: '查看每个宿舍距离你的教学楼、食堂和健身房有多远。' },
          { title: '学长学姐评价', desc: '阅读关于噪音水平、空调情况和社区氛围的真实评价。' },
          { title: '真实房型展示', desc: '查看不同房型的真实照片和布局，提前了解你的居住空间。' }
        ]
      },
      dorms: {
        title: '热门宿舍推荐',
        desc: '目前 UIUC 校园内最受好评的宿舍楼。',
        viewAll: '查看全部',
        items: [
          { name: 'ISR (Illinois Street)', type: '离工院最近 · 独立空调', rating: 'xx%' },
          { name: 'Ikenberry Commons', type: '设施最新 · 社交氛围好', rating: 'xx%' },
          { name: 'PAR (Pennsylvania Ave)', type: '独立空调 · 餐厅好吃', rating: 'xx%' }
        ],
        ratingText: '好评'
      },
      cta: {
        title: '准备好寻找你的校园新家了吗？',
        desc: '加入数百名 UIUC 学生的行列，使用 iGuide 找到最适合你的宿舍。',
        btn: '免费注册账号'
      },
      footer: {
        desc: '让校园生活更轻松，从选对宿舍开始。',
        product: '产品功能',
        productItems: ['校园地图', '宿舍列表', 'AI 助手'],
        company: '关于我们',
        companyItems: ['关于 iGuide', '联系我们', '隐私政策']
      }
    },
    en: {
      nav: { features: 'Features', dorms: 'Dorms', reviews: 'Reviews', login: 'Log in', start: 'Get Started' },
      hero: {
        badge: 'Built for UIUC Students',
        title1: 'Find your perfect ',
        titleHighlight: 'UIUC Dorm',
        desc: 'Navigate UIUC housing with ease. Read authentic student reviews, explore interactive maps, and chat with our AI assistant to find your perfect match.',
        btnExplore: 'Explore Dorms',
        btnAI: 'Ask AI Assistant',
        trusted: 'Trusted by ',
        trustedHighlight: '500+',
        trustedEnd: ' UIUC students',
        floatingTitle: 'xx% Recommended',
        floatingDesc: 'Based on xx+ verified reviews'
      },
      features: {
        title: 'Everything you need to choose wisely',
        desc: "Don't leave your housing to chance. Get the inside scoop on every dorm before you make your pick.",
        items: [
          { title: 'AI Housing Assistant', desc: "Not sure where to start? Let our AI recommend the best dorm based on your lifestyle, major, and preferences." },
          { title: 'Interactive Campus Map', desc: 'See exactly how far each dorm is from the Main Quad, your classes, dining halls, and the ARC.' },
          { title: 'Unfiltered Reviews', desc: 'Read honest student reviews about noise levels, AC reliability, and the overall community vibe.' },
          { title: 'Real Room Tours', desc: 'See actual photos and floor plans of different room types so you know exactly what to expect.' }
        ]
      },
      dorms: {
        title: 'Top-Rated Residences',
        desc: 'The most highly recommended dorms on the UIUC campus right now.',
        viewAll: 'View all',
        items: [
          { name: 'ISR (Illinois Street)', type: 'Near Engineering Quad · Individual AC', rating: 'xx%' },
          { name: 'Ikenberry Commons', type: 'Modern Amenities · Vibrant Social Scene', rating: 'xx%' },
          { name: 'PAR (Pennsylvania Ave)', type: 'Individual AC · Top-Rated Dining', rating: 'xx%' }
        ],
        ratingText: 'Recommended'
      },
      cta: {
        title: 'Ready to find your new campus home?',
        desc: 'Join hundreds of UIUC students using iGuide to secure their perfect dorm.',
        btn: 'Sign Up for Free'
      },
      footer: {
        desc: 'Making campus life easier, one dorm at a time.',
        product: 'Features',
        productItems: ['Campus Map', 'Dorm List', 'AI Assistant'],
        company: 'Company',
        companyItems: ['About iGuide', 'Contact Us', 'Privacy Policy']
      }
    }
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 relative overflow-hidden">
      {/* Realistic Ocean Waves Background (Top-aligned) */}
      <motion.div 
        className="fixed top-0 left-0 right-0 z-0 pointer-events-none"
        style={{ height: useTransform(waveHeight, h => `${h}vh`) }}
      >
        {/* Deep water gradient (top) */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f766e] via-[#14b8a6] to-[#5eead4] opacity-90"></div>
        
        {/* Layer 3: Very shallow water / Foam base */}
        <div className="absolute bottom-[-150px] left-0 w-[200%] h-[150px] flex animate-wave" style={{ animationDuration: '15s' }}>
          <svg viewBox="0 0 1440 150" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="#ccfbf1" opacity="0.9" d="M0,75 C200,130 300,20 720,75 C1140,130 1240,20 1440,75 L1440,0 L0,0 Z"></path>
          </svg>
          <svg viewBox="0 0 1440 150" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="#ccfbf1" opacity="0.9" d="M0,75 C200,130 300,20 720,75 C1140,130 1240,20 1440,75 L1440,0 L0,0 Z"></path>
          </svg>
        </div>

        {/* Layer 4: Foam bubbles (Strokes) */}
        <div className="absolute bottom-[-150px] left-0 w-[200%] h-[150px] flex animate-wave" style={{ animationDuration: '15s' }}>
          <svg viewBox="0 0 1440 150" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" opacity="0.8" d="M0,75 C200,130 300,20 720,75 C1140,130 1240,20 1440,75"></path>
            <path fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.5" d="M0,65 C200,120 300,10 720,65 C1140,120 1240,10 1440,65"></path>
          </svg>
          <svg viewBox="0 0 1440 150" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" opacity="0.8" d="M0,75 C200,130 300,20 720,75 C1140,130 1240,20 1440,75"></path>
            <path fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.5" d="M0,65 C200,120 300,10 720,65 C1140,120 1240,10 1440,65"></path>
          </svg>
        </div>

        {/* Layer 2: Shallow water */}
        <div className="absolute bottom-[-120px] left-0 w-[200%] h-[120px] flex animate-wave-reverse" style={{ animationDuration: '20s' }}>
          <svg viewBox="0 0 1440 120" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="#99f6e4" opacity="0.9" d="M0,60 C320,120 420,0 720,60 C1020,120 1120,0 1440,60 L1440,0 L0,0 Z"></path>
          </svg>
          <svg viewBox="0 0 1440 120" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="#99f6e4" opacity="0.9" d="M0,60 C320,120 420,0 720,60 C1020,120 1120,0 1440,60 L1440,0 L0,0 Z"></path>
          </svg>
        </div>

        {/* Layer 1: Mid water */}
        <div className="absolute bottom-[-90px] left-0 w-[200%] h-[90px] flex animate-wave" style={{ animationDuration: '25s' }}>
          <svg viewBox="0 0 1440 90" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="#5eead4" d="M0,45 C240,90 480,0 720,45 C960,90 1200,0 1440,45 L1440,0 L0,0 Z"></path>
          </svg>
          <svg viewBox="0 0 1440 90" className="w-1/2 h-full" preserveAspectRatio="none">
            <path fill="#5eead4" d="M0,45 C240,90 480,0 720,45 C960,90 1200,0 1440,45 L1440,0 L0,0 Z"></path>
          </svg>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#E84A27] rounded-lg flex items-center justify-center text-white shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#13294B]">iGuide</span>
            </div>
            
            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-[#E84A27] transition-colors">{t.nav.features}</a>
              <a href="#dorms" className="text-sm font-medium text-slate-600 hover:text-[#E84A27] transition-colors">{t.nav.dorms}</a>
              <a href="#reviews" className="text-sm font-medium text-slate-600 hover:text-[#E84A27] transition-colors">{t.nav.reviews}</a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button 
                onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
                className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-[#E84A27] transition-colors px-2 py-1.5 rounded-md hover:bg-orange-50"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{lang === 'zh' ? 'EN' : '中文'}</span>
                <span className="sm:hidden">{lang === 'zh' ? 'EN' : '中'}</span>
              </button>
              
              <div className="hidden md:flex items-center gap-4">
                <button className="text-sm font-medium text-slate-600 hover:text-[#13294B] transition-colors">{t.nav.login}</button>
                <button className="bg-[#E84A27] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#D04222] transition-colors">
                  {t.nav.start}
                </button>
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden p-2 text-slate-600 hover:text-[#E84A27] transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-100 shadow-xl overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                <a href="#features" onClick={closeMenu} className="text-base font-medium text-slate-800 hover:text-[#E84A27]">{t.nav.features}</a>
                <a href="#dorms" onClick={closeMenu} className="text-base font-medium text-slate-800 hover:text-[#E84A27]">{t.nav.dorms}</a>
                <a href="#reviews" onClick={closeMenu} className="text-base font-medium text-slate-800 hover:text-[#E84A27]">{t.nav.reviews}</a>
                <div className="h-px bg-slate-100 my-2"></div>
                <button onClick={closeMenu} className="text-left text-base font-medium text-slate-800 hover:text-[#E84A27]">{t.nav.login}</button>
                <button onClick={closeMenu} className="bg-[#E84A27] text-white px-4 py-3 rounded-xl text-base font-medium hover:bg-[#D04222] transition-colors text-center mt-2">
                  {t.nav.start}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-[#0284C7] text-sm font-medium mb-6 border border-blue-100">
              <span className="flex h-2 w-2 rounded-full bg-[#38BDF8]"></span>
              {t.hero.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#13294B] leading-[1.15] mb-6">
              {t.hero.title1}<span className="text-[#0284C7]">{t.hero.titleHighlight}</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              {t.hero.desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="bg-[#E84A27] text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-full text-base font-medium hover:bg-[#D04222] transition-colors flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg shadow-orange-900/20">
                {t.hero.btnExplore} <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-white text-slate-700 border border-slate-200 px-6 py-3.5 sm:px-8 sm:py-4 rounded-full text-base font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto">
                {t.hero.btnAI}
              </button>
            </div>
            
            <div className="mt-8 sm:mt-10 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://picsum.photos/seed/student${i}/100/100`} alt="Student" className="w-8 h-8 rounded-full border-2 border-white" referrerPolicy="no-referrer" />
                ))}
              </div>
              <p>{t.hero.trusted}<span className="font-semibold text-[#13294B]">{t.hero.trustedHighlight}</span>{t.hero.trustedEnd}</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-4 lg:mt-0"
          >
            <div className="aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-[#13294B]/10">
              <img 
                src="https://picsum.photos/seed/uiucdorm/1200/900" 
                alt="UIUC Dorm" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 md:py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#13294B] mb-4">{t.features.title}</h2>
            <p className="text-slate-600 text-sm md:text-base">{t.features.desc}</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <Bot className="w-6 h-6" />, ...t.features.items[0] },
              { icon: <MapPin className="w-6 h-6" />, ...t.features.items[1] },
              { icon: <Users className="w-6 h-6" />, ...t.features.items[2] },
              { icon: <Home className="w-6 h-6" />, ...t.features.items[3] }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#0284C7] mb-5 md:mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#13294B] mb-2 md:mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dorms */}
      <section id="dorms" className="py-16 md:py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[#13294B] mb-2 md:mb-4">{t.dorms.title}</h2>
              <p className="text-slate-600 text-sm md:text-base">{t.dorms.desc}</p>
            </div>
            <button className="flex items-center gap-2 text-[#0284C7] font-medium hover:text-[#0369A1] text-sm md:text-base transition-colors">
              {t.dorms.viewAll} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { ...t.dorms.items[0], img: "isr" },
              { ...t.dorms.items[1], img: "ikenberry" },
              { ...t.dorms.items[2], img: "par" },
            ].map((dorm, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <img 
                    src={`https://picsum.photos/seed/${dorm.img}/800/600`} 
                    alt={dorm.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs md:text-sm font-bold flex items-center gap-1 text-[#0284C7]">
                    <ThumbsUp className="w-3 h-3 md:w-4 md:h-4 fill-current" /> {dorm.rating} {t.dorms.ratingText}
                  </div>
                </div>
                <h3 className="text-base md:text-lg font-bold text-[#13294B]">{dorm.name}</h3>
                <p className="text-slate-500 text-xs md:text-sm mt-1">{dorm.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-[#13294B] relative z-10 overflow-hidden">
        {/* Sailboat Graphic in CTA */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Left abstract curve */}
          <svg className="absolute top-0 left-0 w-1/2 h-full opacity-30" viewBox="0 0 500 500" preserveAspectRatio="none">
            <path fill="#0284C7" d="M0,0 L500,0 C400,200 200,300 0,500 Z"></path>
          </svg>
          {/* Right abstract curve */}
          <svg className="absolute bottom-0 right-0 w-1/2 h-full opacity-30" viewBox="0 0 500 500" preserveAspectRatio="none">
            <path fill="#0284C7" d="M500,500 L0,500 C100,300 300,200 500,0 Z"></path>
          </svg>
          
          {/* Sailboat */}
          <motion.div 
            className="absolute bottom-10 right-[10%] opacity-80"
            animate={{ 
              y: [0, -10, 0],
              rotate: [-2, 2, -2]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
          >
            <svg width="120" height="140" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Main Sail (Orange) */}
              <path d="M55 10 L55 100 L10 100 Z" fill="#E84A27" />
              {/* Front Sail (Light Blue) */}
              <path d="M65 20 L110 100 L65 100 Z" fill="#38BDF8" />
              {/* Mast */}
              <rect x="58" y="5" width="4" height="100" fill="#94A3B8" />
              {/* Hull (Dark Blue) */}
              <path d="M5 100 L115 100 L95 125 L25 125 Z" fill="#0EA5E9" />
              {/* Water line */}
              <path d="M0 120 Q 30 110 60 120 T 120 120" stroke="#BAE6FD" strokeWidth="3" fill="none" />
            </svg>
          </motion.div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 md:mb-6">{t.cta.title}</h2>
          <p className="text-blue-100 text-base md:text-lg mb-8 md:mb-10 max-w-2xl mx-auto">
            {t.cta.desc}
          </p>
          <button className="bg-[#E84A27] text-white px-6 py-3.5 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold hover:bg-[#D04222] transition-colors shadow-lg w-full sm:w-auto">
            {t.cta.btn}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Compass className="w-6 h-6 text-[#E84A27]" />
                <span className="text-xl font-bold tracking-tight">iGuide</span>
              </div>
              <p className="max-w-xs text-sm md:text-base">{t.footer.desc}</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm md:text-base">{t.footer.product}</h4>
              <ul className="space-y-2 text-sm md:text-base">
                {t.footer.productItems.map((item, i) => (
                  <li key={i}><a href="#" className="hover:text-[#E84A27] transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm md:text-base">{t.footer.company}</h4>
              <ul className="space-y-2 text-sm md:text-base">
                {t.footer.companyItems.map((item, i) => (
                  <li key={i}><a href="#" className="hover:text-[#E84A27] transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-xs md:text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2026 iGuide. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating AI Chat Button */}
      <button className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-12 h-12 md:w-14 md:h-14 bg-[#E84A27] text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-[#D04222] transition-transform hover:scale-105 z-50">
        <MessageSquare className="w-5 h-5 md:w-6 md:h-6" />
      </button>
    </div>
  );
}
