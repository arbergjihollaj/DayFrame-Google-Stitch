import React, { useState } from 'react';
import { 
  Moon, 
  Sun, 
  Zap, 
  Sparkle, 
  Rss, 
  Calendar, 
  ChevronRight, 
  LogOut, 
  Eye, 
  EyeOff, 
  Bell,
  Heart,
  Plus,
  Trash2
} from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
}

export default function SettingsView({
  settings,
  onUpdateSettings
}: SettingsViewProps) {
  
  // Dynamic controls for toggles & inputs
  const [showApiKey, setShowApiKey] = useState(false);
  const [openaiKey, setOpenaiKey] = useState(settings.openaiKey);

  // Simulated Connected Sources states
  const [rssCount, setRssCount] = useState(12);
  const [calendars, setCalendars] = useState(['Work', 'Personal', 'Shared']);
  const [showSourcesManager, setShowSourcesManager] = useState<string | null>(null);

  const handleToggleDarkMode = () => {
    onUpdateSettings({ ...settings, darkMode: !settings.darkMode });
    
    // Toggle dark class in document
    if (!settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleChangeIntensity = (intensity: 'Beginner' | 'Adaptive' | 'Expert') => {
    onUpdateSettings({ ...settings, trainingIntensity: intensity });
  };

  const handleApiKeyChange = (val: string) => {
    setOpenaiKey(val);
    onUpdateSettings({ ...settings, openaiKey: val });
  };

  const handleTimeChange = (field: 'wakeUp' | 'bedtime', value: string) => {
    onUpdateSettings({
      ...settings,
      dailyRhythm: {
        ...settings.dailyRhythm,
        [field]: value
      }
    });
  };

  const handleSignout = () => {
    const confirm = window.confirm("Are you sure you want to sign out of DayFrame?");
    if (confirm) {
      alert("Signed out successfully (cleared dynamic states).");
      onUpdateSettings({
        darkMode: true,
        openaiKey: '',
        dailyRhythm: { wakeUp: '06:00', bedtime: '22:00' },
        trainingIntensity: 'Beginner'
      });
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Theme & Global Appearance Section */}
      <section className="glass-pane rounded-2xl p-4.5 border border-white/5 space-y-4">
        <h2 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Appearance</h2>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-indigo-400" />
            <span className="text-sm font-semibold text-white">Dark Mode</span>
          </div>
          
          {/* Custom Switch toggle knob */}
          <button 
            type="button"
            onClick={handleToggleDarkMode}
            className={`w-12 h-6 rounded-full relative transition-colors duration-300 focus:outline-none ${
              settings.darkMode ? 'bg-indigo-600' : 'bg-slate-700'
            }`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${
              settings.darkMode ? 'right-1' : 'left-1'
            }`} />
          </button>
        </div>
      </section>

      {/* API Configuration Integrations */}
      <section className="space-y-3">
        <h2 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest pl-1">AI Integrations</h2>
        
        <div className="space-y-3">
          {/* OpenAI Key field */}
          <div className="glass-pane rounded-2xl p-4.5 border border-white/5 space-y-3 text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span className="font-extrabold text-sm text-white">OpenAI API</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/20">
                ACTIVE
              </span>
            </div>

            <div className="relative">
              <input 
                type={showApiKey ? 'text' : 'password'}
                value={openaiKey}
                onChange={(e) => handleApiKeyChange(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 pr-10"
                placeholder="sk-••••••••••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3.5 top-[50%] -translate-y-1/2 text-slate-400 hover:text-white"
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Gemini & Quota progress and Reset timer */}
          <div className="glass-pane rounded-2xl p-4.5 border border-white/5 space-y-4 text-left">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkle className="w-5 h-5 text-indigo-400 animate-pulse" />
                <span className="font-extrabold text-sm text-white">Gemini Pro Summary</span>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase bg-white/5 px-2 py-0.5 rounded">
                v1.5 Flash
              </span>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-400">Monthly Quota used</span>
                <span className="text-white">68%</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-[#ffb95f] w-[68%] shadow-[0_0_10px_rgba(96,99,238,0.4)]"
                />
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Resetting in 12 days. 3,400 of 5,000 monthly study requests remaining.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sources list management */}
      <section className="glass-pane rounded-2xl p-4.5 border border-white/5 space-y-4">
        <h2 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Connected Sources</h2>
        
        <div className="space-y-3.5">
          {/* RSS Feeds */}
          <div 
            onClick={() => setShowSourcesManager('rss')}
            className="flex items-center justify-between cursor-pointer group hover:opacity-80 transition-opacity text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/20 text-[#ffb95f]">
                <Rss className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">RSS Feed Integration</p>
                <p className="text-xs text-slate-400 mt-0.5">{rssCount} active feeds tracked</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
          </div>

          {/* iCal Calendar */}
          <div 
            onClick={() => setShowSourcesManager('ical')}
            className="flex items-center justify-between cursor-pointer group hover:opacity-80 transition-opacity text-left"
          >
            <div className="flex items-center gap-3.5">
              <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-[#c0c1ff]">
                <Calendar className="w-4.5 h-4.5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">iCal Calendars</p>
                <p className="text-xs text-slate-400 mt-0.5">{calendars.join(', ')}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
          </div>
        </div>
      </section>

      {/* Source Feed Overlay Managers */}
      {showSourcesManager && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card inner-glow w-full max-w-sm rounded-2xl p-5 border border-white/10 space-y-4 animate-in zoom-in duration-200">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                {showSourcesManager === 'rss' ? 'Manage RSS Subscriptions' : 'Active Calendars'}
              </h3>
              <button 
                onClick={() => setShowSourcesManager(null)}
                className="p-1 px-2.5 bg-white/5 rounded text-xs hover:text-white"
              >
                Close
              </button>
            </div>

            {showSourcesManager === 'rss' ? (
              <div className="space-y-3 text-left">
                <div className="flex justify-between items-center p-2.5 bg-white/5 rounded-xl text-xs text-slate-300">
                  <span>Standard Feeds: {rssCount}</span>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setRssCount(prev => Math.max(0, prev - 1))}
                      className="px-2 py-0.5 bg-red-600/20 text-red-400 font-bold rounded"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => setRssCount(prev => prev + 1)}
                      className="px-2 py-0.5 bg-emerald-600/20 text-emerald-400 font-bold rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 italic">DayFrame automatically scans these sources and extracts AI context summaries inside your main news feed.</p>
              </div>
            ) : (
              <div className="space-y-2.5 text-left">
                {calendars.map((cal, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2.5 bg-white/5 rounded-xl">
                    <span className="text-xs text-slate-300 font-semibold">{cal} Calendar</span>
                    <button 
                      onClick={() => setCalendars(prev => prev.filter(c => c !== cal))}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                
                <button 
                  onClick={() => {
                    const name = prompt("Enter standard calendar label name:");
                    if (name) setCalendars(prev => [...prev, name]);
                  }}
                  className="w-full py-2 bg-indigo-600 font-bold text-xs hover:bg-indigo-500 rounded-xl flex items-center justify-center gap-1 text-white"
                >
                  <Plus className="w-4 h-4" /> Add Calendar
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Daily bedtime rhythm */}
      <section className="glass-pane rounded-2xl p-4.5 border border-white/5 space-y-4 text-left">
        <h2 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Daily Rhythm</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5Col">
            <label className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">Wake Up</label>
            <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3Odds py-2 border border-white/5">
              <Sun className="w-4 h-4 text-amber-400 shrink-0" />
              <input 
                type="time" 
                value={settings.dailyRhythm.wakeUp}
                onChange={(e) => handleTimeChange('wakeUp', e.target.value)}
                className="bg-transparent border-none text-base font-extrabold text-white w-full opacity-90 focus:ring-0 outline-none" 
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest">Bedtime</label>
            <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2 border border-white/5">
              <Moon className="w-4 h-4 text-indigo-400 shrink-0" />
              <input 
                type="time" 
                value={settings.dailyRhythm.bedtime}
                onChange={(e) => handleTimeChange('bedtime', e.target.value)}
                className="bg-transparent border-none text-base font-extrabold text-white w-full opacity-90 focus:ring-0 outline-none" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Training difficulty selection */}
      <section className="glass-pane rounded-2xl p-4.5 border border-white/5 space-y-4">
        <h2 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Training Intensity</h2>
        
        <div className="flex p-1 bg-white/5 rounded-full border border-white/10">
          {(['Beginner', 'Adaptive', 'Expert'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => handleChangeIntensity(level)}
              className={`flex-1 py-1.5 text-xs font-extrabold rounded-full transition-all focus:outline-none ${
                settings.trainingIntensity === level 
                  ? 'bg-indigo-600 text-white shadow-md active-glow border border-indigo-400/30' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        
        <p className="text-[11px] text-indigo-300 text-center italic mt-3 opacity-95">
          "Adaptive" uses AI to adjust volume based on yesterday's sleep data.
        </p>
      </section>

      {/* Destructive Logout action */}
      <button 
        onClick={handleSignout}
        className="w-full py-4 text-red-500 hover:text-red-400 font-bold text-sm flex items-center justify-center gap-2 opacity-80 hover:opacity-100 transition-opacity"
      >
        <LogOut className="w-4 h-4" /> Sign Out of DayFrame
      </button>

    </div>
  );
}
