import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Dumbbell, 
  Newspaper, 
  Settings, 
  Bell, 
  Award,
  CircleDot
} from 'lucide-react';

import { ScheduleItem, WorkoutState, NewsArticle, AppSettings } from './types';
import { initialSchedule, initialWorkout, initialArticles, initialSettings } from './data';

// Component imports
import HomeView from './components/HomeView';
import TrainingView from './components/TrainingView';
import NewsView from './components/NewsView';
import SettingsView from './components/SettingsView';

export default function App() {
  // Navigation active state
  const [activeTab, setActiveTab] = useState<'home' | 'training' | 'news' | 'settings'>('home');

  // Core model state
  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem('dayframe_schedule');
    return saved ? JSON.parse(saved) : initialSchedule;
  });

  const [workout, setWorkout] = useState<WorkoutState>(() => {
    const saved = localStorage.getItem('dayframe_workout');
    return saved ? JSON.parse(saved) : initialWorkout;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('dayframe_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [articles, setArticles] = useState<NewsArticle[]>(initialArticles);
  const [selectedArticleOverlay, setSelectedArticleOverlay] = useState<NewsArticle | null>(null);

  // Notifications bell simulation toggle
  const [hasNotification, setHasNotification] = useState(true);
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem('dayframe_schedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem('dayframe_workout', JSON.stringify(workout));
  }, [workout]);

  useEffect(() => {
    localStorage.setItem('dayframe_settings', JSON.stringify(settings));
    
    // Apply layout background theme manually to root
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // Handle schedule toggles
  const handleToggleScheduleItem = (id: string) => {
    setSchedule(prev => 
      prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item)
    );
  };

  // Add new schedule task
  const handleAddScheduleItem = (item: Omit<ScheduleItem, 'id'>) => {
    const newItem: ScheduleItem = {
      ...item,
      id: `task_${Date.now()}`
    };
    setSchedule(prev => [newItem, ...prev]);
  };

  // Profile icon pointer depends on view
  const profileAvatarHome = "https://lh3.googleusercontent.com/aida-public/AB6AXuCEGP0Lt5tLEn5hs9hpVJiiFCxaUbOC9C36STrQsX_uarIqY01EaFtfyu5gxFrTyDWyuR--QNNZTvfTxWPbsj6K4SKeC4P5g1edqtSEnAekHHYQwicDbvB9g7RtdPJxOanWpEx0VJphx9RWvCy_mqpfLD9M_HtK_fzDUzlmYjPAQqpjFKNQDv_yP6odEpTHTUt-71y7kAuG_NNYFCn-Qm5snEQGvm2mSuA6GFzaqoqFF7w-SCT4StV59SXjHHaMrXESIJytfhAwgEFD";
  const profileAvatarTraining = "https://lh3.googleusercontent.com/aida-public/AB6AXuAAfdMuu7e3iLNQEXf0yrQPBs43R-y_pck2DgW6Vdz4x43nvU9ig8v6_4aaHZIm2hS-Nv4WcC4v7yGpLkD5YkyHwP6SeUIVBjQbIZWSI1izNLBkw_EEul_5dBbzEcAx7miYguIbHAG1a1qPT0mJ66pa86rR1hWgZMAOL4J__tsgyIs7r6qaIPusOxzb20jvQJg8zcbk1SAW3ohXhOtGmqajzcPFl2RyS5R54DNQGGFZlp5ZuW5BPDSrdZFzBAj39dYP7IMeuixT-Dy1";

  // Navigation tab switcher index mapping passed downward
  const handleNavigateToTab = (index: number) => {
    const tabs: ('home' | 'training' | 'news' | 'settings')[] = ['home', 'training', 'news', 'settings'];
    setActiveTab(tabs[index]);
  };

  return (
    <div className="min-h-screen text-slate-100 dark:text-slate-100 flex flex-col relative transition-colors duration-500 overflow-x-hidden bg-gradient-to-br from-[#0b1c30] via-[#07006c]/30 to-[#0b1c30] font-sans">
      
      {/* Top Banner App Bar */}
      <header className="fixed top-0 inset-x-0 h-16 bg-slate-950/40 backdrop-blur-xl border-b border-white/5 z-50 flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-slate-800 border border-indigo-500/30 overflow-hidden flex items-center justify-center">
            <img 
              alt="Avatar Profile" 
              className="w-full h-full object-cover" 
              src={activeTab === 'training' ? profileAvatarTraining : profileAvatarHome} 
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-lg font-black tracking-tight bg-gradient-to-r from-indigo-300 to-white bg-clip-text text-transparent">
            DayFrame
          </h1>
        </div>

        <button 
          onClick={() => {
            setShowNotificationModal(true);
            setHasNotification(false);
          }}
          className="relative p-2 rounded-full hover:bg-white/5 transition-all text-indigo-400 active:scale-95"
        >
          <Bell className="w-5 h-5" />
          {hasNotification && (
            <span className="absolute top-1 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-bounce" />
          )}
        </button>
      </header>

      {/* Main Container contents */}
      <main className="flex-1 mt-16 pb-28 px-5 pt-5 max-w-lg mx-auto w-full">
        {activeTab === 'home' && (
          <HomeView 
            schedule={schedule}
            workout={workout}
            featuredArticle={articles[0]}
            onToggleScheduleItem={handleToggleScheduleItem}
            onNavigateToTab={handleNavigateToTab}
            onOpenArticle={(art) => {
              setSelectedArticleOverlay(art);
              setActiveTab('news');
            }}
            onAddScheduleItem={handleAddScheduleItem}
          />
        )}

        {activeTab === 'training' && (
          <TrainingView 
            workout={workout}
            onUpdateWorkout={setWorkout}
          />
        )}

        {activeTab === 'news' && (
          <NewsView 
            articles={articles}
            featuredArticle={articles[2]}
            onOpenArticle={setSelectedArticleOverlay}
            selectedArticleForOverlay={selectedArticleOverlay}
            onCloseArticleOverlay={() => setSelectedArticleOverlay(null)}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView 
            settings={settings}
            onUpdateSettings={setSettings}
          />
        )}
      </main>

      {/* Persistent notifications overlay modal */}
      {showNotificationModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card inner-glow w-full max-w-sm rounded-2xl p-5 border border-white/10 space-y-3 animate-in zoom-in duration-250 text-left">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#ffb95f]" /> System Notifications
              </h3>
              <button 
                onClick={() => setShowNotificationModal(false)}
                className="text-xs text-slate-400 font-bold bg-white/5 px-2.5 py-1 rounded"
              >
                Close
              </button>
            </div>
            <div className="space-y-2.5 divide-y divide-white/5">
              <div className="pt-2 text-xs text-slate-300">
                <span className="font-bold text-white block mb-0.5">Workout Streak Achievement</span>
                You completed 3 barbell sets early today. Core metabolic yield increased.
              </div>
              <div className="pt-2 text-xs text-slate-300">
                <span className="font-bold text-white block mb-0.5">New study released</span>
                Gemini compiled key takeaways about the Mars Colony expansion.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fixed bottom navigation controller overlaying screen */}
      <nav className="fixed bottom-0 inset-x-0 h-20 bg-slate-950/80 backdrop-blur-3xl border-t border-white/5 z-40 flex items-center justify-around pb-safet">
        
        {/* Home */}
        <button 
          onClick={() => {
            setSelectedArticleOverlay(null);
            setActiveTab('home');
          }}
          className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all duration-300 focus:outline-none ${
            activeTab === 'home' 
              ? 'text-[#6063ee]' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-extrabold mt-1 tracking-wider uppercase">Home</span>
        </button>

        {/* Training */}
        <button 
          onClick={() => {
            setSelectedArticleOverlay(null);
            setActiveTab('training');
          }}
          className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all duration-300 focus:outline-none ${
            activeTab === 'training' 
              ? 'text-[#6264ee]' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Dumbbell className="w-5 h-5 animate-pulse-slow" />
          <span className="text-[10px] font-extrabold mt-1 tracking-wider uppercase">Training</span>
        </button>

        {/* News */}
        <button 
          onClick={() => {
            setSelectedArticleOverlay(null);
            setActiveTab('news');
          }}
          className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all duration-300 focus:outline-none ${
            activeTab === 'news' 
              ? 'text-[#6063ee]' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Newspaper className="w-5 h-5" />
          <span className="text-[10px] font-extrabold mt-1 tracking-wider uppercase">News</span>
        </button>

        {/* Settings */}
        <button 
          onClick={() => {
            setSelectedArticleOverlay(null);
            setActiveTab('settings');
          }}
          className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all duration-300 focus:outline-none ${
            activeTab === 'settings' 
              ? 'text-[#6063ee]' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px] font-extrabold mt-1 tracking-wider uppercase">Settings</span>
        </button>

      </nav>

    </div>
  );
}
