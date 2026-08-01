import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ChevronRight, 
  ArrowLeft, 
  Lock, 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  ShoppingBag,
  Eye,
  MousePointerClick,
  CreditCard,
  RefreshCw,
  LogOut,
  Sliders,
  Zap,
  Grid,
  BookOpen,
  ArrowRight,
  Copy,
  Terminal,
  Database,
  Server,
  Monitor,
  Smartphone
} from 'lucide-react';
import themesDataRaw from './themesData.json';
const themesData = themesDataRaw as Theme[];
import skillsDataRaw from './skillsData.json';


interface Theme {
  best_seller?: boolean;
  theme_name: string;
  folder_name: string;
  price: number;
  rating: number;
  reviews: number;
  niche: string;
  description: string;
  features: string[];
  animations?: string[];
  download_url: string;
}

interface Skill {
  skill_name: string;
  folder_name: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  description: string;
  features: string[];
  download_url: string;
  what_it_does: string;
  image_url?: string;
}

const skillsData = skillsDataRaw as Skill[];

// Initial Admin simulation data
const DEFAULT_STATS = {
  visitors: 12450,
  themeViews: 5820,
  checkoutIntents: 1480,
  purchases: 412,
  revenue: 18450.00,
  adSpend: 4200.00,
  adClicks: 8400,
  adImpressions: 168000,
  campaigns: [
    { id: 1, name: 'Meta Fashion Retargeting', channel: 'Meta', spend: 1800, clicks: 3600, sales: 184, active: true },
    { id: 2, name: 'Google Search Tech Themes', channel: 'Google', spend: 1500, clicks: 3000, sales: 145, active: true },
    { id: 3, name: 'LinkedIn B2B Wholesale', channel: 'LinkedIn', spend: 900, clicks: 1800, sales: 83, active: true }
  ],
  trafficSources: {
    meta: 42,
    google: 31,
    linkedin: 15,
    organic: 12
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'themes' | 'admin' | 'detail' | 'skills' | 'skill_detail'>('catalog');
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);
  const [detailDevice, setDetailDevice] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (selectedTheme) {
      setDetailDevice('desktop');
    }
  }, [selectedTheme]);



  
  // Admin passcode lock state
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);

  // Simulated Analytics State
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('superbio_theme_stats');
    return saved ? JSON.parse(saved) : DEFAULT_STATS;
  });

  const [recentEvents, setRecentEvents] = useState<Array<{ id: string; type: string; details: string; time: string }>>(() => {
    const saved = localStorage.getItem('superbio_recent_events');
    return saved ? JSON.parse(saved) : [
      { id: '1', type: 'view', details: 'User in California viewed AURA Syndicate', time: '2 mins ago' },
      { id: '2', type: 'purchase', details: 'AURA Aurora purchased (₹199.00)', time: '5 mins ago' },
      { id: '3', type: 'checkout', details: 'User entered checkout for AURA Noir', time: '12 mins ago' },
      { id: '4', type: 'view', details: 'User in Berlin viewed AURA Apex', time: '18 mins ago' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('superbio_theme_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('superbio_recent_events', JSON.stringify(recentEvents));
  }, [recentEvents]);

  // Log dynamic simulator events
  const addEvent = (type: 'view' | 'checkout' | 'purchase', details: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newEvent = {
      id: Math.random().toString(),
      type,
      details,
      time: `at ${timeStr}`
    };
    setRecentEvents(prev => [newEvent, ...prev.slice(0, 14)]);
  };

  // Trigger metrics updates when users interact
  const trackThemeView = (theme: Theme) => {
    setStats((prev: any) => ({
      ...prev,
      visitors: prev.visitors + 1,
      themeViews: prev.themeViews + 1
    }));
    addEvent('view', `Visitor viewed details for ${theme.theme_name}`);
    
    // Meta Pixel Event
    if (typeof (window as any).fbq !== 'undefined') {
      (window as any).fbq('track', 'ViewContent', {
        content_name: theme.theme_name,
        content_category: theme.niche,
        value: theme.price,
        currency: 'INR'
      });
    }
  };

  const trackCheckoutStart = (theme: Theme) => {
    setStats((prev: any) => ({
      ...prev,
      checkoutIntents: prev.checkoutIntents + 1
    }));
    addEvent('checkout', `Checkout funnel entered for ${theme.theme_name}`);
    
    // Meta Pixel Event
    if (typeof (window as any).fbq !== 'undefined') {
      (window as any).fbq('track', 'InitiateCheckout', {
        content_name: theme.theme_name,
        content_category: theme.niche,
        value: theme.price,
        currency: 'INR'
      });
    }
  };

  const trackPurchase = (theme: Theme) => {
    setStats((prev: any) => ({
      ...prev,
      purchases: prev.purchases + 1,
      revenue: prev.revenue + theme.price
    }));
    addEvent('purchase', `🎉 Purchased ${theme.theme_name} (₹${theme.price.toFixed(2)})`);
    
    // Meta Pixel Event
    if (typeof (window as any).fbq !== 'undefined') {
      (window as any).fbq('track', 'Purchase', {
        content_name: theme.theme_name,
        content_category: theme.niche,
        value: theme.price,
        currency: 'INR'
      });
    }
  };

  const trackSkillView = (skill: Skill) => {
    setStats((prev: any) => ({
      ...prev,
      visitors: prev.visitors + 1,
      themeViews: prev.themeViews + 1
    }));
    addEvent('view', `Visitor viewed details for skill: ${skill.skill_name}`);
  };

  const trackSkillCheckoutStart = (skill: Skill) => {
    setStats((prev: any) => ({
      ...prev,
      checkoutIntents: prev.checkoutIntents + 1
    }));
    addEvent('checkout', `Checkout funnel entered for skill: ${skill.skill_name}`);
  };

  const trackSkillPurchase = (skill: Skill) => {
    setStats((prev: any) => ({
      ...prev,
      purchases: prev.purchases + 1,
      revenue: prev.revenue + skill.price
    }));
    addEvent('purchase', `🎉 Purchased Skill: ${skill.skill_name} (₹${skill.price.toFixed(2)})`);
  };

  // Run a simulated ad campaign trigger
  const runSimulatedTraffic = () => {
    if (themesData.length === 0) return;
    const randomTheme = themesData[Math.floor(Math.random() * themesData.length)];
    const roll = Math.random();
    
    if (roll > 0.85) { // 15% purchase chance
      setStats((prev: any) => ({
        ...prev,
        visitors: prev.visitors + 4,
        themeViews: prev.themeViews + 2,
        checkoutIntents: prev.checkoutIntents + 1,
        purchases: prev.purchases + 1,
        revenue: prev.revenue + randomTheme.price
      }));
      addEvent('purchase', `🎉 Simulated ad conversion: ${randomTheme.theme_name} (₹${randomTheme.price.toFixed(2)})`);
    } else if (roll > 0.5) { // 35% click details
      setStats((prev: any) => ({
        ...prev,
        visitors: prev.visitors + 3,
        themeViews: prev.themeViews + 1
      }));
      addEvent('view', `Simulated ad click: Visitor viewed ${randomTheme.theme_name}`);
    } else {
      setStats((prev: any) => ({ ...prev, visitors: prev.visitors + 2 }));
    }
  };

  // Category grouping helper
  const getThemeCategory = (theme: Theme) => {
    const folder = theme.folder_name;
    if (folder === 'aura-theme' || folder === 'nomad-theme') return 'Fashion';
    if (folder === 'wilder-heritage-theme') return 'General';
    if (folder === 'chapters-theme') return 'Books';
    if (folder === 'galerie-modern-theme') return 'Art';
    if (folder === 'paradox-luxe-theme' || folder === 'lumiere-theme') return 'Luxury';
    
    const fashionFolders = ['Haute-couture', 'brutalist-street', 'sleek-apparel', 'kinetic-motion', 'bold-skincare'];
    const techFolders = ['apex-tech', 'titan-wearables', 'resonance-audio', 'venture-grid'];
    const luxuryFolders = ['monolith-minimalist', 'noir-prestige', 'narrative-studio', 'the-gazette', 'pure-living', 'atelier-studio', 'crafted-legacy'];

    if (fashionFolders.includes(folder)) return 'Fashion';
    if (techFolders.includes(folder)) return 'General';
    if (luxuryFolders.includes(folder)) return 'Luxury';
    return 'General';
  };

  const categoriesList = ['All', 'Fashion', 'Art', 'Luxury', 'Books', 'General'];

  // Verify Admin passcode
  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '2026') {
      setAdminAuthenticated(true);
      setActiveTab('admin');
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  const exitAdmin = () => {
    setAdminAuthenticated(false);
    setPasscode('');
    setActiveTab('catalog');
  };

  const handleCopyCode = (codeText: string, index: number) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCodeIndex(index);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  const filteredThemes = themesData.filter(theme => {
    const matchesSearch = theme.theme_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          theme.niche.toLowerCase().includes(searchQuery.toLowerCase());
    const themeCat = getThemeCategory(theme);
    const matchesCategory = selectedCategory === 'All' || themeCat === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Calculate Funnel Rates
  const clickThroughRate = ((stats.themeViews / stats.visitors) * 100).toFixed(1);
  const checkoutRate = ((stats.checkoutIntents / stats.themeViews) * 100).toFixed(1);
  const purchaseRate = ((stats.purchases / stats.checkoutIntents) * 100).toFixed(1);
  const overallConversion = ((stats.purchases / stats.visitors) * 100).toFixed(2);
  const roi = (((stats.revenue - stats.adSpend) / stats.adSpend) * 100).toFixed(0);

  // Spotlight Theme
  const spotlightTheme = themesData.find(t => t.theme_name === "AURA Syndicate") || themesData[0];

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-slate-700 flex flex-col relative pb-12 selection:bg-[#4648d4]/10">
      
      {/* TopNavBar (Stitch exact replica) */}
      <nav className="docked full-width top-0 bg-[#f8f9ff] border-b border-slate-200 z-50 sticky">
        <div className="flex justify-between items-center w-full px-6 md:px-12 max-w-7xl mx-auto h-16">
          <div className="flex items-center space-x-8">
            <span 
              onClick={() => { setActiveTab('catalog'); setSelectedTheme(null); }}
              className="text-lg font-extrabold text-slate-900 tracking-tighter cursor-pointer font-sans"
            >
              Fluxx Store
            </span>
            <div className="hidden md:flex space-x-6 items-center">
              <button 
                onClick={() => { setActiveTab('catalog'); setSelectedTheme(null); }}
                className={`font-semibold text-xs uppercase tracking-wide transition-colors ${
                  activeTab === 'catalog' && !selectedTheme
                    ? 'text-[#4648d4] border-b-2 border-[#4648d4] pb-1'
                    : 'text-slate-500 hover:text-[#4648d4]'
                }`}
              >
                Catalog
              </button>
              <button 
                onClick={() => { setActiveTab('themes'); setSelectedTheme(null); }}
                className={`font-semibold text-xs uppercase tracking-wide transition-colors ${
                  activeTab === 'themes' || selectedTheme
                    ? 'text-[#4648d4] border-b-2 border-[#4648d4] pb-1'
                    : 'text-slate-500 hover:text-[#4648d4]'
                }`}
              >
                Themes
              </button>
              <span className="font-semibold text-xs uppercase tracking-wide text-slate-400 cursor-not-allowed">
                Liquid Codes
              </span>
              <button 
                onClick={() => { setActiveTab('skills'); setSelectedSkill(null); setSelectedTheme(null); }}
                className={`font-semibold text-xs uppercase tracking-wide transition-colors ${
                  activeTab === 'skills' || selectedSkill
                    ? 'text-[#4648d4] border-b-2 border-[#4648d4] pb-1'
                    : 'text-slate-500 hover:text-[#4648d4]'
                }`}
              >
                Skills
              </button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {activeTab === 'admin' ? (
              <button 
                onClick={exitAdmin} 
                className="flex items-center space-x-1.5 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 px-3.5 py-1.5 rounded font-bold font-mono tracking-wider cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-500" />
                <span>EXIT ADMIN</span>
              </button>
            ) : (
              <button 
                onClick={() => {
                  if (adminAuthenticated) {
                    setActiveTab('admin');
                  } else {
                    setActiveTab('admin');
                  }
                }} 
                className="flex items-center space-x-1.5 text-[10px] bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded font-bold font-mono tracking-wider cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>ADMIN PANEL</span>
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Router */}
      <main className="flex-grow w-full z-10">

        {/* VIEW: PASSPHROW FOR ADMIN LOCK */}
        {activeTab === 'admin' && !adminAuthenticated && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
            <div className="max-w-md mx-auto bg-white border border-slate-200 p-8 rounded shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-[#4648d4]"></div>
              <div className="flex flex-col items-center text-center space-y-4 mb-6">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-full text-[#4648d4]">
                  <Lock className="w-8 h-8" />
                </div>
                <h2 className="text-sm font-bold text-slate-900 tracking-wider font-mono uppercase">Admin Access Required</h2>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Enter authorization credentials to inspect traffic channels, ad performance, and conversion funnels.
                </p>
                <div className="text-xs bg-slate-50 text-slate-600 px-3 py-1.5 border border-slate-200 rounded font-mono">
                  Passcode: <span className="text-[#4648d4] font-bold">2026</span>
                </div>
              </div>

              <form onSubmit={handlePasscodeSubmit} className="space-y-4">
                <div>
                  <input 
                    type="password" 
                    value={passcode} 
                    onChange={(e) => setPasscode(e.target.value)} 
                    placeholder="••••" 
                    className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-center text-xl tracking-[0.5em] focus:ring-1 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-slate-800 font-mono"
                    maxLength={4}
                    autoFocus
                  />
                  {passcodeError && (
                    <p className="text-xs text-rose-500 text-center mt-2 font-semibold">Invalid Passcode. Please try again.</p>
                  )}
                </div>

                <div className="flex space-x-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setActiveTab('catalog')}
                    className="flex-1 bg-white border border-slate-200 py-3 rounded text-[10px] font-bold font-mono uppercase cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded text-[10px] font-bold font-mono uppercase cursor-pointer"
                  >
                    VERIFY
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* VIEW: MAIN CATALOG (Stitch replica homepage) */}
        {activeTab === 'catalog' && !selectedTheme && (
          <div>
            {/* Hero Section */}
            <section className="relative py-16 overflow-hidden bg-slate-100/60 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 z-10 text-left">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-slate-200/50 rounded-full border border-slate-250 mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#4648d4] animate-pulse"></span>
                    <span className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-wide">Optimized for Shopify 2.0</span>
                  </div>
                  <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-[1.1] tracking-tight">
                    Elevate Your Shopify Store with <span className="text-[#4648d4] italic">Precision Liquid Code</span>
                  </h1>
                  <p className="text-slate-500 text-sm md:text-base mb-8 max-w-xl leading-relaxed">
                    A curated marketplace for Shopify architects. Deploy production-ready Liquid snippets, high-performance themes, and advanced schema structures in minutes.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setActiveTab('themes')}
                      className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded text-[10px] font-bold font-mono uppercase tracking-wider flex items-center space-x-2 transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <span>Browse Templates</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedTheme(spotlightTheme);
                        trackThemeView(spotlightTheme);
                        setActiveTab('detail');
                      }}
                      className="border border-[#4648d4] text-[#4648d4] hover:bg-indigo-50/20 px-6 py-3 rounded text-[10px] font-bold font-mono uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Featured Spot
                    </button>
                  </div>
                  <div className="mt-8 flex space-x-8 items-center text-slate-500 font-mono text-[10px]">
                    <div className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#4648d4]" />
                      <span className="font-bold uppercase tracking-wider">Verified by Architects</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <Zap className="w-4 h-4 text-[#4648d4]" />
                      <span className="font-bold uppercase tracking-wider">Instant Delivery</span>
                    </div>
                  </div>
                </div>

                {/* Hero Code Snippet Box */}
                <div className="lg:col-span-5 relative">
                  <div className="relative z-10 p-5 bg-[#0f172a] rounded shadow-xl border border-slate-800 text-left overflow-hidden">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
                      <div className="flex space-x-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">cart-progress.liquid</span>
                    </div>
                    <pre className="font-mono text-xs text-slate-100 leading-relaxed overflow-x-auto">
                      <code>
{`{% assign threshold = 10000 %}
{% assign cart_total = cart.total_price %}
{% if cart_total < threshold %}
  <div class="progress-bar text-white">
    {% assign remaining = threshold | minus: cart_total %}
    Add {{ remaining | money }} for free shipping!
  </div>
{% endif %}`}
                      </code>
                    </pre>
                  </div>
                  <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#4648d4]/10 rounded-full blur-3xl"></div>
                </div>
              </div>
            </section>

            {/* Feature Categories Block */}
            <section className="py-16 bg-white border-b border-slate-250/60">
              <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Category 1 */}
                  <div 
                    onClick={() => {
                      setSelectedCategory('Fashion');
                      setActiveTab('themes');
                      window.scrollTo(0, 0);
                    }}
                    className="group p-6 border border-slate-200 hover:border-[#4648d4] transition-all duration-350 rounded bg-white cursor-pointer text-left"
                  >
                    <div className="w-10 h-10 bg-indigo-50 border border-indigo-150 flex items-center justify-center rounded mb-4 text-[#4648d4] group-hover:scale-105 transition-transform">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 font-mono uppercase">Fashion</h3>
                    <p className="text-xs text-slate-500 mb-4 leading-relaxed">High-contrast brutalist and streetwear fashion presets designed for luxury apparel and clothing brands.</p>
                    <button className="text-[10px] font-bold font-mono text-[#4648d4] uppercase tracking-wider flex items-center space-x-1">
                      <span>Explore Collection</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Category 2 */}
                  <div 
                    onClick={() => {
                      setSelectedCategory('Art');
                      setActiveTab('themes');
                      window.scrollTo(0, 0);
                    }}
                    className="group p-6 border border-slate-200 hover:border-[#4648d4] transition-all duration-350 rounded bg-white cursor-pointer text-left"
                  >
                    <div className="w-10 h-10 bg-slate-100 border border-slate-200 flex items-center justify-center rounded mb-4 text-slate-800 group-hover:scale-105 transition-transform">
                      <Grid className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 font-mono uppercase">Art</h3>
                    <p className="text-xs text-slate-500 mb-4 leading-relaxed">Minimalist canvas white layouts and editorial frames optimized for fine arts, gallery curations, and studios.</p>
                    <button className="text-[10px] font-bold font-mono text-[#4648d4] uppercase tracking-wider flex items-center space-x-1">
                      <span>Explore Art Themes</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Category 3 */}
                  <div 
                    onClick={() => {
                      setSelectedCategory('Luxury');
                      setActiveTab('themes');
                      window.scrollTo(0, 0);
                    }}
                    className="group p-6 border border-slate-200 hover:border-[#4648d4] transition-all duration-350 rounded bg-white cursor-pointer text-left"
                  >
                    <div className="w-10 h-10 bg-[#e6deff] border border-slate-200 flex items-center justify-center rounded mb-4 text-[#4648d4] group-hover:scale-105 transition-transform">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 font-mono uppercase">Luxury</h3>
                    <p className="text-xs text-slate-500 mb-4 leading-relaxed">Elegant gold-accented interfaces for fine jewelry, diamonds, premium cosmetics, and boutique lifestyles.</p>
                    <button className="text-[10px] font-bold font-mono text-[#4648d4] uppercase tracking-wider flex items-center space-x-1">
                      <span>Explore Luxury</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Showcase Themes Section (Replacing default mock snippets to represent exact catalog UI) */}
            <section className="py-16 bg-slate-50 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex justify-between items-end mb-10">
                  <div className="text-left">
                    <h2 className="text-xl font-bold text-slate-900 mb-1 font-mono uppercase">Trending Templates</h2>
                    <p className="text-xs text-slate-500">Battle-tested layout structures optimized for high e-commerce conversion rates.</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('themes')}
                    className="text-[10px] font-bold font-mono text-[#4648d4] border-b border-[#4648d4] pb-0.5 tracking-wider uppercase"
                  >
                    View Full Catalog
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {themesData.slice(0, 3).map((theme, index) => (
                    <div 
                      key={theme.theme_name}
                      className="bg-white border border-slate-200 rounded overflow-hidden hover:shadow-md transition-all group flex flex-col h-full cursor-pointer text-left"
                      onClick={() => {
                        setSelectedTheme(theme);
                        trackThemeView(theme);
                        setActiveTab('detail');
                      }}
                    >
                      <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
                        <div>
                          <span className="px-2 py-0.5 border border-slate-200 font-mono text-[9px] text-slate-500 rounded bg-white uppercase font-bold">
                            PRESET {index + 1}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900 mt-2 font-mono uppercase group-hover:text-[#4648d4] transition-colors">
                            {theme.theme_name}
                          </h4>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#4648d4]">₹{theme.price.toFixed(2)}</span>
                      </div>
                      <div className="p-4 flex-grow flex flex-col justify-between">
                        <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed">
                          {theme.description}
                        </p>
                        <div className="flex space-x-2">
                          <button className="flex-grow bg-slate-900 hover:bg-slate-800 text-white py-2 rounded text-[9px] font-bold font-mono uppercase tracking-wider">
                            Explore Details
                          </button>
                          <button 
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyCode(`theme.config_path = "${theme.folder_name}/config";`, index);
                            }}
                            className="w-9 h-9 border border-slate-200 flex items-center justify-center rounded hover:bg-slate-50 shrink-0"
                          >
                            <Copy className="w-3.5 h-3.5 text-slate-500" />
                          </button>
                        </div>
                        {copiedCodeIndex === index && (
                          <div className="text-[9px] font-mono text-emerald-600 font-bold mt-1 text-center">Path copied!</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Theme Spotlight (Liquid Foundry Layout) */}
            {spotlightTheme && (
              <section className="py-16 bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
                    <div className="lg:col-span-6 order-2 lg:order-1 flex justify-center">
                      <div className="w-full max-w-sm aspect-[0.80] overflow-hidden bg-slate-50 border border-slate-200 rounded shadow-md relative">
                        <img 
                          className="w-full h-full object-cover object-top rounded" 
                          src={spotlightTheme.download_url} 
                          alt="Spotlight product preset" 
                        />
                      </div>
                    </div>
                    <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
                      <span className="text-[10px] font-bold font-mono text-[#4648d4] uppercase tracking-widest block">CURRENT SPOTLIGHT</span>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 font-mono uppercase">{spotlightTheme.theme_name}</h2>
                      <ul className="space-y-3">
                        <li className="flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#4648d4] shrink-0 mt-0.5" />
                          <p className="text-xs text-slate-500"><span className="text-slate-800 font-bold">OS 2.0 Compliant:</span> Perfect preset integrations out of the box.</p>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#4648d4] shrink-0 mt-0.5" />
                          <p className="text-xs text-slate-500"><span className="text-slate-800 font-bold">Schema Settings:</span> Full JSON customization mappings updated dynamically.</p>
                        </li>
                        <li className="flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#4648d4] shrink-0 mt-0.5" />
                          <p className="text-xs text-slate-500"><span className="text-slate-800 font-bold">Speed Optimized:</span> Built strictly with 100/100 performance scores.</p>
                        </li>
                      </ul>
                      <div className="flex space-x-3 pt-2">
                        <button 
                          onClick={() => {
                            setSelectedTheme(spotlightTheme);
                            trackThemeView(spotlightTheme);
                            setActiveTab('detail');
                          }}
                          className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded text-[9px] font-bold font-mono uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Launch Preview
                        </button>
                        <button 
                          onClick={() => {
                            trackCheckoutStart(spotlightTheme);
                            trackPurchase(spotlightTheme);
                          }}
                          className="border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded text-[9px] font-bold font-mono uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Buy Preset
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        )}

        {/* VIEW: COMPLETE THEMES CATALOG */}
        {activeTab === 'themes' && !selectedTheme && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
            {/* Header info */}
            <div className="text-left border-b border-slate-200 pb-5 mb-8">
              <h2 className="text-xl font-bold text-slate-900 font-mono uppercase">Full Preset Catalog</h2>
              <p className="text-xs text-slate-500 mt-1">
                Explore all 20 of our generated theme presets. Complete with custom structures and settings.
              </p>
            </div>

            {/* Filter and Search controls */}
            <section className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
                {categoriesList.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 border rounded text-[10px] font-bold font-mono uppercase tracking-wide transition-all cursor-pointer ${
                      selectedCategory === cat 
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative shrink-0 md:w-72">
                <input
                  type="text"
                  placeholder="Search themes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded px-4 py-2 pl-9 text-xs focus:ring-1 focus:ring-[#4648d4] focus:border-[#4648d4] outline-none transition-all text-slate-800"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </section>

            {/* Theme Display Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredThemes.length > 0 ? (
                filteredThemes.map(theme => (
                  <div 
                    key={theme.theme_name} 
                    className="technical-card rounded overflow-hidden group flex flex-col h-full cursor-pointer bg-white"
                    onClick={() => {
                      setSelectedTheme(theme);
                      trackThemeView(theme);
                      setActiveTab('detail');
                    }}
                  >
                    <div className="relative aspect-[0.80] overflow-hidden bg-slate-50 border-b border-slate-100">
                      {theme.download_url ? (
                        <img 
                          src={theme.download_url} 
                          alt={`${theme.theme_name} preview`} 
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-450 font-mono text-[10px] select-none">
                          NO SCREENSHOT
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex flex-col flex-grow justify-between bg-white text-left">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center space-x-1.5">
                            <span className="text-[9px] uppercase font-mono tracking-widest text-[#4648d4] font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                              {theme.niche.split(' ')[0]}
                            </span>
                            {theme.best_seller && (
                              <span className="text-[8px] uppercase font-mono tracking-wider text-white font-bold bg-amber-500 px-1.5 py-0.5 rounded border border-amber-600 animate-pulse">
                                ★ BEST SELLER
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-0.5">
                            <span className="text-xs text-amber-400">★</span>
                            <span className="text-[10px] font-mono font-semibold text-slate-500">{theme.rating}</span>
                          </div>
                        </div>
                        <h3 className="text-slate-900 font-bold text-sm line-clamp-1 mb-1 font-mono uppercase group-hover:text-[#4648d4] transition-colors">
                          {theme.theme_name}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                          {theme.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-slate-900 font-extrabold text-sm font-mono">₹{theme.price.toFixed(2)}</span>
                        <span className="text-[10px] uppercase font-mono text-[#4648d4] font-bold flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                          <span>EXPLORE</span>
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-16 text-center text-slate-400 font-mono text-xs border border-dashed border-slate-200 rounded bg-white">
                  NO MATCHING CONFIGURATIONS
                </div>
              )}
            </section>
          </div>
        )}

        {/* VIEW: DETAIL LANDING PAGE */}
        {activeTab === 'detail' && selectedTheme && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 text-left">
            {/* Go back button */}
            <button 
              onClick={() => { setActiveTab('themes'); setSelectedTheme(null); }}
              className="flex items-center space-x-2 text-xs text-slate-500 hover:text-slate-900 mb-6 group transition-colors cursor-pointer font-mono font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>BACK TO CATALOG</span>
            </button>

            {/* Header info (niche badges + title) */}
            <div className="space-y-3 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-indigo-50 text-[#4648d4] border border-indigo-100 px-3 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider font-mono">
                  {selectedTheme.niche}
                </span>
                {selectedTheme.best_seller && (
                  <span className="bg-amber-500 text-white border border-amber-600 px-3 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider font-mono animate-pulse">
                    ★ BEST SELLER
                  </span>
                )}
                <div className="flex items-center space-x-0.5 bg-amber-50 border border-amber-100 px-3 py-0.5 rounded text-[10px] font-bold text-amber-600 font-mono">
                  <span>★</span>
                  <span>{selectedTheme.rating} ({selectedTheme.reviews} REVIEWS)</span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-mono uppercase">
                {selectedTheme.theme_name}
              </h2>
            </div>

            {/* Showcase details layout */}
            <div className="flex flex-col w-full">
              
              {/* Preview Block (Static Specs scrollable layout - Full Width) */}
              <div className="w-full bg-slate-950 rounded border border-slate-800 shadow-xl overflow-hidden flex flex-col h-[580px] md:h-[620px] mb-8">
                {/* Fake Browser top bar with viewport toggles */}
                <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between shrink-0 select-none">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/80"></span>
                    <span className="w-2 h-2 rounded-full bg-yellow-500/80"></span>
                    <span className="w-2 h-2 rounded-full bg-green-500/80"></span>
                  </div>

                  {/* Device Switcher Controls */}
                  <div className="flex items-center bg-slate-900 border border-slate-800 p-0.5 rounded">
                    <button 
                      onClick={() => setDetailDevice('desktop')}
                      className={`px-3 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center space-x-1 transition-all cursor-pointer ${
                        detailDevice === 'desktop' ? 'bg-[#4648d4] text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Monitor className="w-3 h-3" />
                      <span>Desktop View</span>
                    </button>
                    <button 
                      onClick={() => setDetailDevice('mobile')}
                      className={`px-3 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center space-x-1 transition-all cursor-pointer ${
                        detailDevice === 'mobile' ? 'bg-[#4648d4] text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Smartphone className="w-3 h-3" />
                      <span>Mobile View</span>
                    </button>
                  </div>

                  <div className="text-[7px] font-mono font-bold tracking-widest text-[#4648d4] uppercase bg-[#4648d4]/10 border border-[#4648d4]/20 px-1.5 py-0.5 rounded">
                    {detailDevice === 'desktop' ? 'Desktop Spec' : 'Mobile Spec'}
                  </div>
                </div>
                
                {/* Scrollable screenshot container */}
                <div className="flex-1 w-full overflow-y-auto bg-[#0d0f17] relative overflow-x-hidden">
                  {selectedTheme.download_url ? (
                    <div className="w-full flex flex-col items-center overflow-x-hidden relative min-h-full justify-start py-4">
                      {/* Screenshot Image */}
                      <img 
                        src={
                          selectedTheme.theme_name === 'AURA Syndicate'
                            ? '/theme-previews/aura-syndicate.jpg'
                            : detailDevice === 'mobile'
                              ? `/theme-previews/${selectedTheme.folder_name.replace('-theme', '')}-mobile.jpg`
                              : `/theme-previews/${selectedTheme.folder_name.replace('-theme', '')}.jpg`
                        } 
                        alt={selectedTheme.theme_name} 
                        className={`${
                          selectedTheme.theme_name === 'AURA Syndicate' || detailDevice === 'mobile'
                            ? 'w-full max-w-[390px] border border-slate-800/80 shadow-2xl rounded-lg bg-[#0d0f17]'
                            : 'w-full'
                        } h-auto block select-none pointer-events-none animate-fade-in-up`}
                        style={{ WebkitUserDrag: 'none' } as React.CSSProperties}
                      />
                      {/* Diagonally repeating watermark grid overlay */}
                      <div className="absolute inset-0 z-10 pointer-events-none bg-repeat opacity-40" style={{
                        backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'250\' height=\'250\' viewBox=\'0 0 250 250\'><text fill=\'rgba(255,255,255,0.06)\' font-size=\'10\' font-family=\'monospace\' x=\'20\' y=\'120\' transform=\'rotate(-30 120 120)\'>FLUXX STORE STATIC SPEC - PROTECTED</text></svg>")'
                      }} />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 font-mono text-xs select-none">
                      NO SPEC IMAGE AVAILABLE
                    </div>
                  )}
                </div>
              </div>

              {/* Specs & Detailed Information Grid below */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column (Description & Features) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-4 bg-slate-50 p-6 rounded border border-slate-200/60">
                    <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                      {selectedTheme.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-2 pt-1">
                        {selectedTheme.features.map(feat => (
                          <span key={feat} className="bg-indigo-50/70 text-[#4648d4] border border-indigo-100/50 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider select-none">
                            ✦ {feat}
                          </span>
                        ))}
                      </div>
                      {selectedTheme.animations && selectedTheme.animations.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {selectedTheme.animations.map(anim => (
                            <span key={anim} className="bg-emerald-50/70 text-emerald-700 border border-emerald-100/50 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider select-none">
                              ✦ {anim}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3">
                    <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider font-mono border-b border-slate-200 pb-2">
                      CONFIGURATION MATRIX
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedTheme.features.map(feat => (
                        <div key={feat} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#4648d4] shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-600 leading-relaxed font-semibold">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column (Pricing & Specifications) */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Pricing / CTA Section */}
                  <div className="bg-white p-5 rounded border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-[3px] h-full bg-[#4648d4]"></div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold block mb-0.5 font-mono">LICENSING COST</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold text-slate-900 font-mono">₹{selectedTheme.price.toFixed(2)}</span>
                        <span className="text-xs text-slate-400 line-through font-mono">₹{(selectedTheme.price * 1.5).toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Buy CTA */}
                    <button 
                      onClick={() => {
                        trackCheckoutStart(selectedTheme);
                        const confirmBuy = window.confirm(`Ready to download AURA ${selectedTheme.theme_name}?\n\nThis will trigger a simulated purchase event in the Admin Funnel and download the files.`);
                        if (confirmBuy) {
                          trackPurchase(selectedTheme);
                          alert(`Thank you for purchasing AURA ${selectedTheme.theme_name}!\n\nThe zip file '${selectedTheme.folder_name}.zip' is ready for download in your themes output directory.`);
                        }
                      }}
                      className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded font-bold text-xs flex items-center justify-center space-x-2 transition-colors active:scale-[0.98] cursor-pointer font-mono uppercase tracking-wider"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>PURCHASE PRESET</span>
                    </button>
                  </div>

                  {/* Developer documentation layout info */}
                  <div className="space-y-3">
                    <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider font-mono border-b border-slate-200 pb-2">
                      LIQUID SPECIFICATIONS
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[10px] font-mono">
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                        <span className="text-slate-400 block mb-0.5 uppercase text-[9px] font-bold">ENGINE</span>
                        <span className="text-slate-800 font-bold">LIQUID OS 2.0</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                        <span className="text-slate-400 block mb-0.5 uppercase text-[9px] font-bold">STYLING</span>
                        <span className="text-slate-800 font-bold">VANILLA CSS</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                        <span className="text-slate-400 block mb-0.5 uppercase text-[9px] font-bold">STRUCTURE</span>
                        <span className="text-slate-800 font-bold">CLEAN SCHEMAS</span>
                      </div>
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded">
                        <span className="text-slate-400 block mb-0.5 uppercase text-[9px] font-bold">FORMAT</span>
                        <span className="text-slate-800 font-bold">ARCHIVE ZIP</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* VIEW: SKILLS CATALOG */}
        {activeTab === 'skills' && !selectedSkill && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
            <div className="text-left border-b border-slate-200 pb-5 mb-8">
              <h2 className="text-xl font-bold text-slate-900 font-mono uppercase">Agentic AI Skills</h2>
              <p className="text-xs text-slate-500 mt-1">
                Explore our advanced custom terminal skills to automate coding, analytics, and marketing workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillsData.map((skill: Skill) => (
                <div 
                  key={skill.folder_name}
                  onClick={() => {
                    setSelectedSkill(skill);
                    setActiveTab('skill_detail');
                    trackSkillView(skill);
                  }}
                  className="group flex flex-col h-full border border-slate-200 hover:border-[#4648d4] hover:shadow-lg transition-all duration-300 rounded bg-white overflow-hidden cursor-pointer"
                >
                  {skill.image_url && (
                    <div className="relative overflow-hidden aspect-[16/9] bg-slate-100 border-b border-slate-200">
                      <img 
                        src={skill.image_url} 
                        alt={skill.skill_name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-grow justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[9px] uppercase font-mono tracking-widest text-[#4648d4] font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                          {skill.category}
                        </span>
                        <div className="flex items-center space-x-0.5">
                          <span className="text-xs text-amber-400">★</span>
                          <span className="text-[10px] font-mono font-semibold text-slate-500">{skill.rating}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-slate-900 font-bold text-base mb-2 font-mono uppercase group-hover:text-[#4648d4] transition-colors">
                        {skill.skill_name}
                      </h3>
                      <p className="text-slate-500 text-xs leading-relaxed mb-6">
                        {skill.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <span className="text-sm font-extrabold text-slate-900 font-mono">₹{skill.price}</span>
                      <button className="text-[9px] font-bold font-mono text-[#4648d4] group-hover:text-slate-900 uppercase tracking-widest flex items-center space-x-1 transition-colors">
                        <span>EXPLORE SKILL</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: SKILL DETAIL PAGE */}
        {activeTab === 'skill_detail' && selectedSkill && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
            <button 
              onClick={() => {
                setSelectedSkill(null);
                setActiveTab('skills');
              }}
              className="flex items-center space-x-2 text-[10px] font-mono text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider mb-8 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Skills</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
              <div className="lg:col-span-6 relative">
                {selectedSkill.image_url ? (
                  <div className="relative z-10 rounded shadow-2xl border-2 border-slate-900 overflow-hidden bg-[#0A0A0A] aspect-[16/9] group hover:scale-[1.01] transition-transform duration-350 cursor-pointer">
                    <img 
                      src={selectedSkill.image_url} 
                      alt={selectedSkill.skill_name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative z-10 p-6 bg-[#0f172a] rounded shadow-xl border border-slate-800 text-left overflow-hidden">
                    <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
                      <div className="flex space-x-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">README.md</span>
                    </div>
                    <pre className="font-mono text-[11px] text-slate-100 leading-relaxed overflow-x-auto whitespace-pre-wrap">
                      <code>
{`# Meta Ads Skills for Claude Code
Five terminal skills that run a Meta Ads workflow end-to-end:

* /spy <brand>
  Pulls active competitor ads from Meta Ad Library

* /bulkcreative <brief>
  Generates 20 ad copies in your brand voice

* /adscore <copy>
  Grades copies and hooks before spending

* /gapfinder <competitors>
  Ranks hooks and finds competitor gaps

* /audit <ads export>
  Checks overlap, frequency, fatigue`}
                      </code>
                    </pre>
                  </div>
                )}
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#4648d4]/10 rounded-full blur-3xl"></div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <span className="bg-indigo-50 text-[#4648d4] border border-indigo-100 px-3 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider font-mono">
                      {selectedSkill.category}
                    </span>
                    <div className="flex items-center space-x-0.5 bg-amber-50 border border-amber-100 px-3 py-0.5 rounded text-[10px] font-bold text-amber-600 font-mono">
                      <span>★</span>
                      <span>{selectedSkill.rating} ({selectedSkill.reviews} REVIEWS)</span>
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-mono uppercase">
                    {selectedSkill.skill_name}
                  </h2>
                  
                  <div className="space-y-3">
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {selectedSkill.what_it_does}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedSkill.features.map(feat => (
                        <span key={feat} className="bg-[#4648d4]/5 text-[#4648d4] border border-[#4648d4]/10 px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-widest select-none">
                          ✦ {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 border border-slate-200 rounded bg-slate-50 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">SKILLS LICENSE PRICE</span>
                    <div className="flex items-baseline space-x-2 mt-1">
                      <span className="text-2xl font-bold text-slate-900 font-mono">₹{selectedSkill.price.toFixed(2)}</span>
                      <span className="text-xs text-slate-400 line-through font-mono">₹{(selectedSkill.price * 1.5).toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      trackSkillCheckoutStart(selectedSkill);
                      const confirmBuy = window.confirm(`Ready to download ${selectedSkill.skill_name}?\n\nThis will trigger a simulated purchase event in the Admin Funnel and download the files.`);
                      if (confirmBuy) {
                        trackSkillPurchase(selectedSkill);
                        alert(`Thank you for purchasing ${selectedSkill.skill_name}!\n\nThe package '${selectedSkill.folder_name}.zip' is ready for download in your browser.`);
                        const link = document.createElement('a');
                        link.href = selectedSkill.download_url;
                        link.setAttribute('download', `${selectedSkill.folder_name}.zip`);
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }
                    }}
                    className="bg-[#4648d4] hover:bg-[#3b3dbb] text-white px-8 py-3 rounded text-[10px] font-bold font-mono uppercase tracking-wider flex items-center space-x-2 transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>PURCHASE LICENSE</span>
                  </button>
                </div>

                <div className="space-y-3">
                  <h3 className="text-slate-900 font-bold text-xs uppercase tracking-wider font-mono border-b border-slate-200 pb-2">
                    WHAT IT DOES
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedSkill.features.map(feat => (
                      <div key={feat} className="flex items-start space-x-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#4648d4] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: ADMIN PANEL ANALYTICS */}
        {activeTab === 'admin' && adminAuthenticated && (
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 space-y-8">
            
            {/* Admin Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6 text-left">
              <div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2 font-mono uppercase">
                  <Sliders className="w-5 h-5 text-[#4648d4]" />
                  <span>Admin Dashboard</span>
                </h2>
                <p className="text-slate-500 text-xs mt-0.5">
                  Monitor live traffic sources, ad campaign funnels, and theme drop-offs.
                </p>
              </div>

              {/* Simulation Controls */}
              <div className="flex items-center space-x-3">
                <button 
                  onClick={runSimulatedTraffic}
                  className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded font-bold text-xs transition-colors shadow-sm active:scale-[0.98] cursor-pointer font-mono uppercase"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Simulate Ad Traffic</span>
                </button>
                <button 
                  onClick={() => {
                    if (window.confirm("Are you sure you want to reset all simulated stats?")) {
                      setStats(DEFAULT_STATS);
                      setRecentEvents([]);
                    }
                  }}
                  className="bg-white border border-slate-200 hover:bg-slate-50 text-rose-500 px-4 py-2.5 rounded font-bold text-xs transition-colors cursor-pointer font-mono uppercase"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 text-left">
              <div className="bg-white p-5 border border-slate-200 rounded flex flex-col justify-between min-h-[110px]">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-wider">Total Traffic</span>
                  <Users className="w-4 h-4 text-[#4648d4]" />
                </div>
                <div className="mt-2 font-mono">
                  <span className="text-2xl font-bold text-slate-900">{stats.visitors.toLocaleString()}</span>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">↑ 12.3% OVERALL</span>
                </div>
              </div>

              <div className="bg-white p-5 border border-slate-200 rounded flex flex-col justify-between min-h-[110px]">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-wider">Theme Clicks</span>
                  <Eye className="w-4 h-4 text-violet-500" />
                </div>
                <div className="mt-2 font-mono">
                  <span className="text-2xl font-bold text-slate-900">{stats.themeViews.toLocaleString()}</span>
                  <span className="text-[9px] text-indigo-650 font-semibold block mt-0.5">{clickThroughRate}% CLICK RATE</span>
                </div>
              </div>

              <div className="bg-white p-5 border border-slate-200 rounded flex flex-col justify-between min-h-[110px]">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-wider">Checkout Starts</span>
                  <MousePointerClick className="w-4 h-4 text-sky-500" />
                </div>
                <div className="mt-2 font-mono">
                  <span className="text-2xl font-bold text-slate-900">{stats.checkoutIntents.toLocaleString()}</span>
                  <span className="text-[9px] text-indigo-650 font-semibold block mt-0.5">{checkoutRate}% CHECKOUT RATE</span>
                </div>
              </div>

              <div className="bg-white p-5 border border-slate-200 rounded flex flex-col justify-between min-h-[110px]">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-wider">Completed Sales</span>
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="mt-2 font-mono">
                  <span className="text-2xl font-bold text-slate-900">{stats.purchases.toLocaleString()}</span>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">{overallConversion}% NET CR</span>
                </div>
              </div>

              <div className="bg-white p-5 border border-slate-200 rounded flex flex-col justify-between min-h-[110px] col-span-2 lg:col-span-1">
                <div className="flex items-center justify-between text-slate-450">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-wider">Net Revenue</span>
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="mt-2 font-mono">
                  <span className="text-2xl font-bold text-slate-900">${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">ROI: +{roi}%</span>
                </div>
              </div>
            </div>

            {/* Funnel Drops & Campaign ROI */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
              
              {/* Funnel drops chart */}
              <div className="lg:col-span-7 bg-white p-6 border border-slate-200 rounded space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                    E-COMMERCE FUNNEL CONVERSION DROPS
                  </h3>
                  <span className="text-[10px] text-[#4648d4] font-bold flex items-center space-x-1 font-mono uppercase">
                    <TrendingUp className="w-3 h-3" />
                    <span>Active Tracking</span>
                  </span>
                </div>

                <div className="relative pt-2 font-mono">
                  {/* Step 1: Visitors */}
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>1. TOTAL AD VISITORS</span>
                      <span className="text-slate-900">{stats.visitors} (100%)</span>
                    </div>
                    <div className="h-6 w-full bg-slate-50 border border-slate-150 rounded overflow-hidden relative">
                      <div className="h-full bg-[#4648d4] transition-all duration-700" style={{ width: '100%' }}></div>
                    </div>
                  </div>

                  {/* Step 2: Theme Clicks */}
                  <div className="space-y-1.5 mb-4 pl-3 border-l border-slate-200">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>2. PRODUCT DETAIL VIEWS</span>
                      <span className="text-slate-900">{stats.themeViews} ({clickThroughRate}%)</span>
                    </div>
                    <div className="h-6 w-full bg-slate-50 border border-slate-150 rounded overflow-hidden relative">
                      <div className="h-full bg-[#4648d4]/80 transition-all duration-700" style={{ width: `${clickThroughRate}%` }}></div>
                      <span className="absolute right-2 top-0.5 text-[9px] text-rose-500 font-bold uppercase">↓ {100 - parseFloat(clickThroughRate)}% DROP</span>
                    </div>
                  </div>

                  {/* Step 3: Checkout Intents */}
                  <div className="space-y-1.5 mb-4 pl-6 border-l-2 border-slate-200">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>3. CHECKOUT INTENT STEPS</span>
                      <span className="text-slate-900">{stats.checkoutIntents} ({((stats.checkoutIntents/stats.visitors)*100).toFixed(1)}%)</span>
                    </div>
                    <div className="h-6 w-full bg-slate-50 border border-slate-150 rounded overflow-hidden relative">
                      <div className="h-full bg-[#4648d4]/65 transition-all duration-700" style={{ width: `${(stats.checkoutIntents/stats.visitors)*100}%` }}></div>
                      <span className="absolute right-2 top-0.5 text-[9px] text-rose-500 font-bold uppercase">↓ {100 - parseFloat(checkoutRate)}% DROP</span>
                    </div>
                  </div>

                  {/* Step 4: Completed Purchases */}
                  <div className="space-y-1.5 pl-9 border-l border-slate-300">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span>4. COMPLETED TRANSACTIONS</span>
                      <span className="text-slate-900">{stats.purchases} ({overallConversion}%)</span>
                    </div>
                    <div className="h-6 w-full bg-slate-50 border border-slate-150 rounded overflow-hidden relative">
                      <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${(stats.purchases/stats.visitors)*100}%` }}></div>
                      <span className="absolute right-2 top-0.5 text-[9px] text-rose-500 font-bold uppercase">↓ {100 - parseFloat(purchaseRate)}% DROP</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Traffic Sources */}
              <div className="lg:col-span-5 bg-white p-6 border border-slate-200 rounded space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                    TRAFFIC CHANNELS
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold uppercase font-mono">Paid Share</span>
                </div>

                {/* SVG Donut Chart */}
                <div className="flex items-center justify-center py-2">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#4648d4" strokeWidth="3.5" 
                      strokeDasharray="42 58" strokeDashoffset="100" />
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#6366f1" strokeWidth="3.5" 
                      strokeDasharray="31 69" strokeDashoffset="58" />
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0ea5e9" strokeWidth="3.5" 
                      strokeDasharray="15 85" strokeDashoffset="27" />
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="3.5" 
                      strokeDasharray="12 88" strokeDashoffset="12" />
                  </svg>
                </div>

                {/* Donut Legend */}
                <div className="grid grid-cols-2 gap-3.5 text-[10px] font-mono font-semibold">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#4648d4] shrink-0"></div>
                    <span className="text-slate-600">META ADS: {stats.trafficSources.meta}%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-sm bg-[#6366f1] shrink-0"></div>
                    <span className="text-slate-600">GOOGLE SEARCH: {stats.trafficSources.google}%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-sm bg-sky-500 shrink-0"></div>
                    <span className="text-slate-600">LINKEDIN B2B: {stats.trafficSources.linkedin}%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500 shrink-0"></div>
                    <span className="text-slate-600">ORGANIC REFS: {stats.trafficSources.organic}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ad Campaign Performance & Real-Time Traffic Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
              
              {/* Campaign Manager Table */}
              <div className="lg:col-span-7 bg-white p-6 border border-slate-200 rounded space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
                    PAID ACQUISITION CHANNELS
                  </h3>
                  <span className="text-[10px] bg-emerald-55 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded font-bold font-mono">
                    3 CHANNELS ACTIVE
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left font-mono">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider">
                        <th className="pb-3 pt-1">Campaign</th>
                        <th className="pb-3 pt-1 text-center">Channel</th>
                        <th className="pb-3 pt-1 text-right">Spend</th>
                        <th className="pb-3 pt-1 text-right">Clicks</th>
                        <th className="pb-3 pt-1 text-right">Sales</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {stats.campaigns.map((camp: any) => (
                        <tr key={camp.id} className="text-slate-600 hover:bg-slate-50/50 transition-colors">
                          <td className="py-3 flex items-center space-x-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                            <span className="text-slate-900 font-semibold uppercase">{camp.name}</span>
                          </td>
                          <td className="py-3 text-center text-[#4648d4] font-bold">{camp.channel}</td>
                          <td className="py-3 text-right">₹{camp.spend.toLocaleString()}</td>
                          <td className="py-3 text-right">{camp.clicks.toLocaleString()}</td>
                          <td className="py-3 text-right text-emerald-600 font-bold">{camp.sales}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Real-time traffic log stream */}
              <div className="lg:col-span-5 bg-white p-6 border border-slate-200 rounded flex flex-col h-[260px]">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4 shrink-0">
                  <h3 className="text-slate-900 font-bold text-xs uppercase font-mono tracking-wider flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                    <span>LIVE EVENTS FEED</span>
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono">AUTOMATED</span>
                </div>

                <div className="flex-grow overflow-y-auto space-y-2.5 pr-1.5 no-scrollbar font-mono text-[10px] leading-relaxed">
                  {recentEvents.length > 0 ? (
                    recentEvents.map(event => (
                      <div key={event.id} className="flex justify-between items-start space-x-2 pb-2 border-b border-slate-100">
                        <span className={`shrink-0 uppercase text-[8px] px-1.5 py-0.5 rounded font-bold ${
                          event.type === 'purchase' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                          event.type === 'checkout' ? 'bg-sky-55 text-sky-600 border border-sky-100' :
                          'bg-indigo-50 text-[#4648d4] border border-indigo-100'
                        }`}>
                          {event.type}
                        </span>
                        <span className="text-slate-600 flex-grow text-left">{event.details}</span>
                        <span className="text-slate-400 text-[9px] whitespace-nowrap shrink-0">{event.time}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center text-slate-400 py-8">
                      NO EVENTS RECORDED
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer (Stitch replica) */}
      <footer className="mt-auto bg-white border-t border-slate-200">
        <div className="w-full py-12 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-xs font-bold font-mono text-slate-900 uppercase tracking-widest">FLUXX STORE</span>
            <p className="text-xs text-slate-500 text-center md:text-left">© 2026 Fluxx Store. Built for Shopify Architects.</p>
          </div>
          <div className="flex space-x-6 text-xs font-mono font-medium">
            <span className="text-slate-400 cursor-not-allowed">Documentation</span>
            <span className="text-slate-400 cursor-not-allowed">API Reference</span>
            <span className="text-slate-400 cursor-not-allowed">Support</span>
          </div>
          <div className="flex space-x-4 text-slate-400">
            <Terminal className="w-4 h-4 cursor-pointer hover:text-[#4648d4] transition-colors" />
            <Database className="w-4 h-4 cursor-pointer hover:text-[#4648d4] transition-colors" />
            <Server className="w-4 h-4 cursor-pointer hover:text-[#4648d4] transition-colors" />
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Fullscreen Simulator Preview - Disabled */}
    </div>
  );
}
