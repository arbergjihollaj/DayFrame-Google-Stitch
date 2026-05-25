import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Calendar, 
  Bell, 
  Plus, 
  Play, 
  CheckCircle2, 
  Clock, 
  Volume2, 
  Activity, 
  ArrowRight,
  Sparkle
} from 'lucide-react';
import { ScheduleItem, WorkoutState, NewsArticle } from '../types';

interface HomeViewProps {
  schedule: ScheduleItem[];
  workout: WorkoutState;
  featuredArticle: NewsArticle;
  onToggleScheduleItem: (id: string) => void;
  onNavigateToTab: (index: number) => void;
  onOpenArticle: (article: NewsArticle) => void;
  onAddScheduleItem: (item: Omit<ScheduleItem, 'id'>) => void;
}

export default function HomeView({
  schedule,
  workout,
  featuredArticle,
  onToggleScheduleItem,
  onNavigateToTab,
  onOpenArticle,
  onAddScheduleItem
}: HomeViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTimeStart, setNewTimeStart] = useState('09:00');
  const [newTimeEnd, setNewTimeEnd] = useState('10:00');
  const [newCategory, setNewCategory] = useState('work');

  // Focus mode interactive state
  const [focusActive, setFocusActive] = useState(false);
  const [focusSeconds, setFocusSeconds] = useState(1500); // 25 Minutes Default
  const [focusIntervalId, setFocusIntervalId] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (focusActive) {
      const id = setInterval(() => {
        setFocusSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(id);
            setFocusActive(false);
            return 1500;
          }
          return prev - 1;
        });
      }, 1000);
      setFocusIntervalId(id);
    } else {
      if (focusIntervalId) {
        clearInterval(focusIntervalId);
      }
    }
    return () => {
      if (focusIntervalId) clearInterval(focusIntervalId);
    };
  }, [focusActive]);

  const formatFocusTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleFocus = () => {
    setFocusActive(!focusActive);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Convert times to AM/PM format
    const formatTimeStr = (t: string) => {
      const [h, m] = t.split(':').map(Number);
      const ampm = h >= 12 ? 'PM' : 'AM';
      const hours12 = h % 12 || 12;
      return `${hours12.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')} ${ampm}`;
    };

    onAddScheduleItem({
      title: newTitle,
      time: `${formatTimeStr(newTimeStart)} - ${formatTimeStr(newTimeEnd)}`,
      completed: false,
      category: newCategory
    });

    setNewTitle('');
    setShowAddModal(false);
  };

  // Calculate workout sets left
  const totalSets = workout.exercises.reduce((acc, current) => acc + current.sets.length, 0);
  const completedSets = workout.exercises.reduce((acc, curr) => 
    acc + curr.sets.filter(s => s.completed).length, 0
  );
  const setsRemaining = totalSets - completedSets;
  const setPercent = totalSets > 0 ? (completedSets / totalSets) * 100 : 0;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Title Grid */}
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-widest text-[#ffb95f] font-bold">
          Good afternoon, Alex
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-white leading-tight">
          Ready for your morning flow?
        </h2>
      </div>

      {/* Weather Panel */}
      <div className="glass-card inner-glow rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 text-[#c0c1ff]">
            <Sun className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">72°F</h3>
            <p className="text-xs text-slate-300">Clear skies • San Francisco</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 mr-1 inline-block animate-pulse">
            AQI: 24
          </span>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">High: 78°</p>
        </div>
      </div>

      {/* Schedule Panel */}
      <div className="glass-card inner-glow rounded-2xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Schedule</h3>
          <Calendar className="w-5 h-5 text-indigo-400" />
        </div>

        <div className="space-y-3">
          {schedule.map((item) => (
            <div 
              key={item.id}
              onClick={() => onToggleScheduleItem(item.id)}
              className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                item.completed 
                  ? 'bg-slate-900/40 border-slate-800 opacity-60' 
                  : 'bg-indigo-500/5 border-white/5 hover:border-indigo-500/30 hover:bg-indigo-500/[0.08]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-1.5 h-10 rounded-full ${
                  item.category === 'yoga' ? 'bg-[#6063ee]' : 
                  item.category === 'fitness' ? 'bg-[#ffb95f]' : 
                  item.category === 'mind' ? 'bg-[#4edea3]' : 'bg-[#6cf8bb]'
                }`} />
                <div>
                  <p className={`font-semibold text-sm ${item.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">{item.time}</p>
                </div>
              </div>
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10">
                {item.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Play className="w-4 h-4 text-indigo-400 ml-0.5" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Tech News Headline Card */}
      <div 
        onClick={() => onOpenArticle(featuredArticle)}
        className="glass-card rounded-2xl overflow-hidden relative cursor-pointer group active:scale-[0.99] transition-all border border-white/10"
      >
        <div className="h-48 w-full relative">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2080&auto=format&fit=crop" // fallback beautifully
            ref={(img) => {
              if (img && featuredArticle.image) {
                img.src = featuredArticle.image;
              }
            }}
            alt="Skyline background" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 p-4 w-full text-left space-y-1.5">
          <span className="bg-amber-500 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded text-slate-950 inline-block font-sans">
            GLOBAL TECH
          </span>
          <h4 className="font-bold text-white text-base leading-snug group-hover:text-indigo-300 transition-colors line-clamp-2">
            {featuredArticle.title}
          </h4>
          <p className="text-[10px] text-slate-300 font-medium">
            {featuredArticle.readTime} • {featuredArticle.source}
          </p>
        </div>
      </div>

      {/* Bento Grid training & focus */}
      <div className="grid grid-cols-2 gap-4">
        {/* Training */}
        <div 
          onClick={() => onNavigateToTab(1)}
          className="glass-card inner-glow rounded-2xl p-4 flex flex-col justify-between h-36 cursor-pointer hover:border-indigo-500/40 hover:bg-white/[0.06] transition-all"
        >
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#c0c1ff] font-extrabold block">
              TRAINING
            </span>
            <div className="mt-2 text-2xl font-extrabold text-white flex items-baseline gap-1">
              {setsRemaining} <span className="text-xs font-semibold text-slate-300">sets left</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#10b981] rounded-full transition-all duration-500"
                style={{ width: `${setPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
              View target groups <ArrowRight className="w-3 h-3" />
            </p>
          </div>
        </div>

        {/* Focus Mode */}
        <div 
          className={`glass-card inner-glow rounded-2xl p-4 flex flex-col justify-between h-36 border transition-all duration-300 ${
            focusActive 
              ? 'border-emerald-500/40 bg-emerald-500/5' 
              : 'border-white/5 hover:border-indigo-500/40 hover:bg-white/[0.06]'
          }`}
        >
          <div className="flex justify-between items-start">
            <span className="text-[10px] uppercase tracking-widest text-slate-300 font-extrabold block">
              FOCUS MODE
            </span>
            <Clock className={`w-4 h-4 ${focusActive ? 'text-emerald-400 animate-spin-slow' : 'text-indigo-400'}`} />
          </div>

          <div 
            onClick={handleToggleFocus}
            className="cursor-pointer group select-none text-left"
          >
            <p className="text-2xl font-extrabold text-white tracking-widest">
              {formatFocusTime(focusSeconds)}
            </p>
            <p className={`text-[10px] mt-1 font-bold uppercase tracking-wider flex items-center gap-1 ${
              focusActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-white'
            }`}>
              {focusActive ? 'PAUSE TIMER' : 'START SESSION'} <Sparkle className="w-3 h-3 animate-pulse" />
            </p>
          </div>
        </div>
      </div>

      {/* FAB Plus click handler */}
      <button 
        id="home-fab-plus"
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 right-5 w-14 h-14 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full shadow-lg flex items-center justify-center z-40 transition-all hover:scale-105 active:scale-95 border border-indigo-400/30"
      >
        <Plus className="w-7 h-7" />
      </button>

      {/* Add Task Modal overlay */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card inner-glow w-full max-w-sm rounded-2xl p-5 border border-white/10 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center">
              <h4 className="text-lg font-bold text-white">Add Schedule Task</h4>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-xs text-slate-400 bg-white/5 px-2.5 py-1 rounded"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="text-[10px] text-slate-300 font-extrabold uppercase block mb-1">Task Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Virtual Meeting"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-300 font-extrabold uppercase block mb-1">Start Time</label>
                  <input 
                    type="time" 
                    value={newTimeStart}
                    onChange={(e) => setNewTimeStart(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-300 font-extrabold uppercase block mb-1">End Time</label>
                  <input 
                    type="time" 
                    value={newTimeEnd}
                    onChange={(e) => setNewTimeEnd(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-300 font-extrabold uppercase block mb-1">Category</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { val: 'yoga', lbl: 'Yoga' },
                    { val: 'work', lbl: 'Work' },
                    { val: 'fitness', lbl: 'Fitness' }
                  ].map((c) => (
                    <button
                      key={c.val}
                      type="button"
                      onClick={() => setNewCategory(c.val)}
                      className={`py-1.5 text-xs rounded-lg font-semibold transition-all ${
                        newCategory === c.val 
                          ? 'bg-indigo-600 text-white border border-indigo-400' 
                          : 'bg-white/5 text-slate-300 border border-transparent'
                      }`}
                    >
                      {c.lbl}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 font-bold rounded-xl text-white text-sm tracking-wide transition-all shadow-md mt-2"
              >
                Create Task
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
