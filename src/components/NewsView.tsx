import React, { useState } from 'react';
import { 
  Search, 
  Sparkle, 
  Bookmark, 
  ArrowLeft, 
  Clock, 
  Heart, 
  Share2, 
  Terminal,
  BrainCircuit,
  CornerDownRight
} from 'lucide-react';
import { NewsArticle } from '../types';

interface NewsViewProps {
  articles: NewsArticle[];
  featuredArticle: NewsArticle;
  onOpenArticle: (article: NewsArticle) => void;
  selectedArticleForOverlay: NewsArticle | null;
  onCloseArticleOverlay: () => void;
}

export default function NewsView({
  articles,
  featuredArticle,
  onOpenArticle,
  selectedArticleForOverlay,
  onCloseArticleOverlay
}: NewsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // AI Insights simulation or real loading states
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string[] | null>(null);

  const categories = ['All', 'Tech', 'Science', 'Health', 'Business'];

  const filteredArticles = articles.filter((art) => {
    // Search filter
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    // Category filter
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    
    return matchesSearch && matchesCat;
  });

  const generateAIInsight = (title: string) => {
    setAiLoading(true);
    setAiResponse(null);

    // Simulate an AI pipeline summarizing with specific bullets
    setTimeout(() => {
      setAiLoading(false);
      setAiResponse([
        'Critical Infrastructure Impact: Shifts global strategic threat vectors by modernizing computational defense ratios.',
        'Accelerated Integration curve: Recommends proactive alignment migrations inside 12-month organizational timelines.',
        'Risk Mitigation priority: Minimizes downstream zero-day occurrences by deploying autonomic self-correcting safety grids.'
      ]);
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* If an article is open in a full screen detail overlay */}
      {selectedArticleForOverlay ? (
        <div className="space-y-6 pt-2 animate-in slide-in-from-right duration-300">
          <button 
            onClick={() => {
              setAiResponse(null);
              onCloseArticleOverlay();
            }}
            className="flex items-center gap-2 text-sm text-indigo-300 font-bold bg-white/5 px-4 py-2 rounded-xl hover:bg-white/10 transition-all border border-white/5 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" /> Back to News
          </button>

          {/* Article Header Photo Banner */}
          <div className="relative rounded-2xl overflow-hidden h-60 border border-white/10">
            <img 
              className="w-full h-full object-cover" 
              src={selectedArticleForOverlay.image} 
              alt={selectedArticleForOverlay.title} 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
            <div className="absolute top-4 left-4 flex gap-1.5">
              <span className="bg-indigo-600 font-extrabold text-[10px] text-white uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-400/30">
                {selectedArticleForOverlay.category}
              </span>
              <span className="bg-emerald-600/80 font-extrabold text-[10px] text-white uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur">
                Verified News
              </span>
            </div>
          </div>

          {/* Title and stats */}
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white leading-tight">
              {selectedArticleForOverlay.title}
            </h2>
            <div className="flex justify-between items-center text-xs text-slate-400 font-bold tracking-wide border-b border-white/5 pb-3">
              <span>By {selectedArticleForOverlay.source}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-400" /> {selectedArticleForOverlay.readTime}
              </span>
            </div>
          </div>

          {/* Core Body text */}
          <div className="text-sm text-slate-300 leading-relaxed font-sans space-y-4 whitespace-pre-wrap select-text">
            {selectedArticleForOverlay.content || selectedArticleForOverlay.summary}
          </div>

          {/* AI GEMINI INTEGRATION SECTION (High visual fidelity) */}
          <div className="glass-card rounded-2xl p-4.5 border border-indigo-500/20 space-y-3 bg-gradient-to-br from-indigo-500/[0.03] to-purple-500/[0.03]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-indigo-400 animate-pulse" />
                <h4 className="text-sm font-extrabold text-white">Smart Gemini Insights</h4>
              </div>
              <span className="text-[9px] font-bold text-slate-400 uppercase bg-white/5 px-2 py-0.5 rounded">
                v1.5 Flash
              </span>
            </div>

            <p className="text-xs text-slate-400">
              Need a rapid breakdown? Prompt Gemini to synthesize standard action vectors directly matching this study.
            </p>

            {aiLoading ? (
              <div className="bg-slate-950/40 rounded-xl p-4 flex items-center justify-center gap-3 animate-pulse border border-white/5">
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce" />
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce delay-100" />
                <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce delay-200" />
                <span className="text-xs text-slate-300 font-bold uppercase tracking-wider">Sythesizing data...</span>
              </div>
            ) : aiResponse ? (
              <div className="bg-slate-950/60 rounded-xl p-4 border border-[#6063ee]/20 space-y-3.5 animate-in fade-in duration-300">
                <div className="text-xs font-semibold text-indigo-300 flex items-center gap-1 uppercase tracking-wider">
                  <Terminal className="w-3.5 h-3.5" /> Core Takeaways:
                </div>
                <div className="space-y-3">
                  {aiResponse.map((insight, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-200">
                      <CornerDownRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <p>{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <button 
                onClick={() => generateAIInsight(selectedArticleForOverlay.title)}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition-all text-white font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 border border-indigo-400/30 font-sans shadow-md"
              >
                <Sparkle className="w-4 h-4 text-emerald-400 animate-pulse" /> Analyze with Gemini
              </button>
            )}
          </div>

          {/* Social interact buttons */}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 py-3.5 bg-white/5 rounded-xl text-xs font-bold text-slate-200 flex items-center justify-center gap-2 border border-white/5">
              <Bookmark className="w-4 h-4" /> Save Article
            </button>
            <button className="flex-1 py-3.5 bg-white/5 rounded-xl text-xs font-bold text-slate-200 flex items-center justify-center gap-2 border border-white/5">
              <Share2 className="w-4 h-4" /> Share Link
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Main search bar */}
          <section className="relative">
            <div className="glass-card rounded-xl px-3.5 py-3 flex items-center gap-3 border border-white/10">
              <Search className="w-5 h-5 text-slate-400" />
              <input 
                className="bg-transparent border-none text-sm text-white w-full placeholder-slate-400/60 outline-none focus:ring-0" 
                placeholder="Search news topics..." 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </section>

          {/* Categories Horizontal Slider Chips */}
          <section className="flex gap-2 overflow-x-auto hide-scrollbar -mx-4 px-4">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full whitespace-nowrap text-xs font-extrabold tracking-wide transition-all ${
                  selectedCategory === cat 
                    ? 'bg-indigo-600 text-white shadow-md active-glow border border-indigo-400' 
                    : 'glass-card text-slate-300 hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </section>

          {/* Featured News */}
          <section className="space-y-3">
            <h2 className="text-base font-extrabold text-white tracking-widest uppercase pl-1">Featured News</h2>
            <div 
              onClick={() => onOpenArticle(featuredArticle)}
              className="glass-card rounded-2xl overflow-hidden relative group cursor-pointer border border-white/10 active:scale-[0.99] transition-transform"
            >
              <div className="h-60 w-full relative">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={featuredArticle.image} 
                  alt={featuredArticle.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 p-5 w-full text-left space-y-2">
                <div className="flex items-center gap-2">
                  <span className="bg-indigo-600 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded text-white border border-indigo-400/20">
                    Special Report
                  </span>
                  <span className="text-slate-300 text-[10px] font-bold">• {featuredArticle.readTime}</span>
                </div>
                <h3 className="text-base md:text-lg font-extrabold text-white leading-snug line-clamp-2">
                  {featuredArticle.title}
                </h3>
                <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold pt-1 border-t border-white/5">
                  <span>{featuredArticle.source}</span>
                  <span>{featuredArticle.timeAgo}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Reading List horizontal carousel */}
          <section className="space-y-3">
            <div className="flex justify-between items-end px-1">
              <h2 className="text-xs font-extrabold text-slate-400 tracking-widest uppercase">Reading List</h2>
              <button className="text-indigo-400 font-bold text-xs">See all</button>
            </div>
            
            <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-1">
              {articles.slice(1, 4).map((art) => (
                <div 
                  key={art.id}
                  onClick={() => onOpenArticle(art)}
                  className="min-w-[210px] max-w-[210px] glass-card rounded-2xl p-2.5 flex flex-col gap-2.5 cursor-pointer hover:border-indigo-500/30 transition-all active:scale-[0.98] shrink-0 border border-white/5"
                >
                  <div className="h-28 rounded-xl overflow-hidden relative">
                    <img 
                      className="w-full h-full object-cover" 
                      src={art.image} 
                      alt={art.title} 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-1 text-left px-0.5">
                    <h4 className="font-extrabold text-xs text-white line-clamp-2 leading-snug">
                      {art.title}
                    </h4>
                    <span className="text-[10px] font-bold text-slate-400 block pt-1">
                      {art.source}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Latest Headlines list stack vertical */}
          <section className="space-y-3 pb-6">
            <h2 className="text-xs font-extrabold text-slate-400 tracking-widest uppercase pl-1">Latest Headlines</h2>
            
            <div className="space-y-3">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-400">
                  No headlines found matching search criterion.
                </div>
              ) : (
                filteredArticles.map((art) => (
                  <div 
                    key={art.id}
                    onClick={() => onOpenArticle(art)}
                    className="glass-card p-3 rounded-xl flex gap-3.5 items-center group cursor-pointer border border-white/5 active:scale-[0.99] transition-transform text-left"
                  >
                    <div className="w-18 h-18 shrink-0 rounded-lg overflow-hidden border border-white/5">
                      <img 
                        className="w-full h-full object-cover" 
                        src={art.image} 
                        alt={art.title} 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between h-18 py-0.5">
                      <h4 className="font-extrabold text-xs text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-2 leading-snug">
                        {art.title}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400">
                        <span>{art.source}</span>
                        <span>{art.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

    </div>
  );
}
