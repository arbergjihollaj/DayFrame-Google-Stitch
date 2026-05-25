import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Bolt, 
  Flame, 
  CheckCircle2, 
  PlayCircle, 
  Plus, 
  Smile, 
  Dumbbell, 
  ChevronRight, 
  TrendingUp, 
  X,
  Heart
} from 'lucide-react';
import { WorkoutState, Exercise, WorkoutSet } from '../types';

interface TrainingViewProps {
  workout: WorkoutState;
  onUpdateWorkout: (workout: WorkoutState) => void;
}

export default function TrainingView({
  workout,
  onUpdateWorkout
}: TrainingViewProps) {
  // State for muscle description modal
  const [selectedMuscle, setSelectedMuscle] = useState<string | null>(null);

  // Box breathing animated state
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'In' | 'Hold In' | 'Out' | 'Hold Out'>('In');
  const [breathingTimer, setBreathingTimer] = useState(4);

  // Core volume and sets stats state
  const fontAnatomySrc = "https://lh3.googleusercontent.com/aida-public/AB6AXuC5Psj45mzb1nTRSrRr7vNuGp47IC8PAfU8SnMU8DjWvn6n6Up8Ne8fKJUnAPFUVyQErKCf5AzJkWQSb7VP5E_MbEf3zbbXkGOQeLexKdlwkejbW2RG7zWJx0qkL65PVjaq8NTxj5pUiiKcsaezNw3eUjd-17yyeNjqn5WoSRNIWsnGIJYqw8fwdfN99dOSwN6Ms9ljRrSe6LWtc_FGS3tklmgC68Jk5X1Cy3vRse22iv0lw-gNvqIgN6g8dg1HHEenUiyuqwrpTohe";
  const backAnatomySrc = "https://lh3.googleusercontent.com/aida-public/AB6AXuBg9R37RVS9lSK0vgdEt0I4AD7OLGoVWHmvCsOpLnM6inwTChKvZsandXbN6rK6O6rPP5QmhCcSGqZcfoFHITn9JLLbWrtELYjDNtM4Vu2ivz7QsQ5x5sxBc_8oSzfjx-DgQneBXWaBe-_Wwxop43jhVg5g9vTlSxFKZNCrV143MFJk3CVCaGy2VOcnYiSuuofLVHZWfi0hrwCs0K88zOEzIF4BAj95qb0avGsNenBU3-nQhv8BRhwuaKJaydk1lt4X_jCd8c1YDUcI";

  // Warmup checklist state
  const [warmupCompleted, setWarmupCompleted] = useState(true);

  // Breathing loop logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreathingTimer((prev) => {
          if (prev <= 1) {
            // Shift Phase
            setBreathingPhase((currentPhase) => {
              switch (currentPhase) {
                case 'In': return 'Hold In';
                case 'Hold In': return 'Out';
                case 'Out': return 'Hold Out';
                case 'Hold Out': return 'In';
              }
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [breathingActive]);

  const toggleSetCompleted = (exerciseId: string, setNumber: number) => {
    const updatedExercises = workout.exercises.map((ex) => {
      if (ex.id === exerciseId) {
        const updatedSets = ex.sets.map((set) => {
          if (set.setNumber === setNumber) {
            return { ...set, completed: !set.completed };
          }
          return set;
        });
        return { ...ex, sets: updatedSets };
      }
      return ex;
    });
    onUpdateWorkout({ ...workout, exercises: updatedExercises });
  };

  const addSetToExercise = (exerciseId: string) => {
    const updatedExercises = workout.exercises.map((ex) => {
      if (ex.id === exerciseId) {
        const nextSetNum = ex.sets.length + 1;
        const lastSet = ex.sets[ex.sets.length - 1];
        const newSet: WorkoutSet = {
          setNumber: nextSetNum,
          weight: lastSet ? lastSet.weight : 70,
          reps: lastSet ? lastSet.reps : 10,
          completed: false
        };
        return { ...ex, sets: [...ex.sets, newSet] };
      }
      return ex;
    });
    onUpdateWorkout({ ...workout, exercises: updatedExercises });
  };

  const updateSetValues = (exerciseId: string, setNumber: number, field: 'weight' | 'reps', value: number) => {
    const updatedExercises = workout.exercises.map((ex) => {
      if (ex.id === exerciseId) {
        const updatedSets = ex.sets.map((set) => {
          if (set.setNumber === setNumber) {
            return { ...set, [field]: value };
          }
          return set;
        });
        return { ...ex, sets: updatedSets };
      }
      return ex;
    });
    onUpdateWorkout({ ...workout, exercises: updatedExercises });
  };

  // Compute live stats based on sets checked
  const totalSets = workout.exercises.reduce((acc, curr) => acc + curr.sets.length, 0);
  const completedSetsCount = workout.exercises.reduce((acc, curr) => 
    acc + curr.sets.filter(s => s.completed).length, 0
  );
  const dynamicKcal = 120 + completedSetsCount * 45; // custom increment 
  const dynamicDuration = 10 + completedSetsCount * 5; 

  // Calculate live volume
  const liveVolume = workout.exercises.reduce((totalVol, ex) => {
    return totalVol + ex.sets.reduce((setVol, s) => {
      if (s.completed && typeof s.reps === 'number') {
        return setVol + (s.weight * s.reps);
      }
      return setVol;
    }, 0);
  }, 0);

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Motivating Workout Dashboard Header Card */}
      <section className="glass-card inner-glow rounded-2xl p-4.5 space-y-4 border border-white/10">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-extrabold text-white">{workout.name}</h2>
            <p className="text-xs text-slate-400 font-bold tracking-wider">{workout.date}</p>
          </div>
          <span className="bg-[#6063ee]/20 text-[#c0c1ff] px-3.5 py-1 rounded-full text-xs font-bold border border-[#6063ee]/30 animate-pulse">
            Active
          </span>
        </div>

        {/* Tags */}
        <div className="flex gap-2.5">
          <div className="glass-card bg-white/5 border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#ffb95f]" />
            <span className="text-xs font-bold text-slate-200">45 min</span>
          </div>
          <div className="glass-card bg-white/5 border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2">
            <Bolt className="w-4 h-4 text-[#4edea3]" />
            <span className="text-xs font-bold text-slate-200">Hypertrophy</span>
          </div>
        </div>

        {/* Progression tracker slider */}
        <div className="space-y-2 pt-1">
          <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-[#4648d4] rounded-full transition-all duration-700 shadow-[0_0_12px_rgba(70,72,212,0.6)]"
              style={{ width: `${(dynamicDuration / 45) * 100}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-xs text-slate-300">
            <span className="flex items-center gap-1 text-[#ffb95f] font-semibold">
              <Flame className="w-3.5 h-3.5" />
              {dynamicKcal} kcal burned
            </span>
            <span className="text-indigo-300 font-semibold">{dynamicDuration} of 45 min</span>
          </div>
        </div>
      </section>

      {/* Body Highlighter anatomical section */}
      <section className="grid grid-cols-2 gap-4">
        {/* Front */}
        <div 
          onClick={() => setSelectedMuscle('chest')}
          className="glass-card inner-glow rounded-2xl p-4 flex flex-col items-center cursor-pointer group hover:border-[#6063ee]/60 transition-all text-center border border-white/5"
        >
          <p className="text-[10px] text-slate-400 font-extrabold uppercase mb-2">Primary Focus</p>
          <div className="w-full aspect-[3/4] relative flex items-center justify-center bg-slate-950/40 rounded-xl overflow-hidden p-2">
            <img 
              className="h-full object-contain opacity-40 grayscale group-hover:opacity-60 transition-opacity" 
              src={fontAnatomySrc} 
              alt="Anatomy Front" 
              referrerPolicy="no-referrer"
            />
            {/* Glowing neon purple target over chest */}
            <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#6063ee] rounded-full active-glow border-2 border-white animate-ping" />
            <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#6063ee] rounded-full active-glow border-2 border-white" />
            
            <div className="absolute inset-x-0 bottom-2 flex items-center justify-center">
              <span className="bg-[#6063ee]/80 text-white font-bold text-[10px] px-2 py-0.5 rounded shadow backdrop-blur-sm">
                Chest & Triceps
              </span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div 
          onClick={() => setSelectedMuscle('core')}
          className="glass-card inner-glow rounded-2xl p-4 flex flex-col items-center cursor-pointer group hover:border-[#4edea3]/60 transition-all text-center border border-white/5"
        >
          <p className="text-[10px] text-slate-400 font-extrabold uppercase mb-2">Secondary Focus</p>
          <div className="w-full aspect-[3/4] relative flex items-center justify-center bg-slate-950/40 rounded-xl overflow-hidden p-2">
            <img 
              className="h-full object-contain opacity-40 grayscale group-hover:opacity-60 transition-opacity" 
              src={backAnatomySrc} 
              alt="Anatomy Back" 
              referrerPolicy="no-referrer"
            />
            {/* Glowing neon cyan target over back */}
            <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#4edea3] rounded-full border-2 border-white animate-ping" />
            <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#4edea3] rounded-full border-2 border-white shadow-[0_0_10px_rgba(78,222,163,0.8)]" />
            
            <div className="absolute inset-x-0 bottom-2 flex items-center justify-center">
              <span className="bg-[#4edea3]/80 text-white font-bold text-[10px] px-2 py-0.5 rounded shadow backdrop-blur-sm">
                Core Stability
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Muscle highlights descriptions modal */}
      {selectedMuscle && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card inner-glow w-full max-w-sm rounded-2xl p-5 border border-white/10 space-y-3 animate-in zoom-in duration-200">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-indigo-400" />
                {selectedMuscle === 'chest' ? 'Chest & Triceps Targeting' : 'Core & Lower Back'}
              </h3>
              <button 
                onClick={() => setSelectedMuscle(null)}
                className="p-1.5 rounded-full bg-white/5 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedMuscle === 'chest' 
                ? 'Your primary movements cover hypertrophic fibers of the pectoralis major and triceps brachii lateral head. Focus on dynamic extension speeds, squeezing at the maximum contraction peak of each bench press repetition.'
                : 'Your stabilization sequence actively secures correct spinal alignment using the transversus abdominis and erector spinae structure. High-definition static hold ratios safely neutralize modern rotational stress.'
              }
            </p>
            <div className="bg-white/5 rounded-xl p-3 text-[11px] text-slate-400 flex justify-between">
              <span>Estimated Intensity: <strong className="text-emerald-400">Optimal</strong></span>
              <span>Reconstructed: <strong className="text-indigo-400">High Recovery</strong></span>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section Recent stats carousel horizontal */}
      <section className="space-y-2">
        <h3 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest pl-1">Recent Stats</h3>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
          <div className="glass-card inner-glow rounded-xl p-4 min-w-[140px] flex-1 flex-shrink-0">
            <p className="text-[10px] font-extrabold text-slate-400 uppercase">Volume</p>
            <p className="text-lg font-extrabold text-[#c0c1ff] mt-1">
              {liveVolume > 0 ? liveVolume.toLocaleString('en-US') : '12,450'} <span className="text-xs font-semibold text-slate-400">kg</span>
            </p>
          </div>
          <div className="glass-card inner-glow rounded-xl p-4 min-w-[140px] flex-1 flex-shrink-0">
            <p className="text-[10px] font-extrabold text-slate-400 uppercase">Duration</p>
            <p className="text-lg font-extrabold text-[#4edea3] mt-1">
              5.2 <span className="text-xs font-semibold text-slate-400">hrs/wk</span>
            </p>
          </div>
          <div className="glass-card inner-glow rounded-xl p-4 min-w-[140px] flex-1 flex-shrink-0">
            <p className="text-[10px] font-extrabold text-slate-400 uppercase">Intensity</p>
            <p className="text-lg font-extrabold text-[#ffb95f] mt-1">
              84<span className="text-xs font-semibold text-slate-400">%</span>
            </p>
          </div>
        </div>
      </section>

      {/* Workout Sections: Warm-up -> Exercises -> Cooldown */}
      <div className="space-y-5">
        
        {/* Warm-up */}
        <section className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Warm-up</h3>
            <span className={`text-xs font-bold transition-colors ${warmupCompleted ? 'text-[#4edea3]' : 'text-slate-400'}`}>
              {warmupCompleted ? 'Completed' : 'Skipped'}
            </span>
          </div>
          <div 
            onClick={() => setWarmupCompleted(!warmupCompleted)}
            className={`glass-card inner-glow rounded-xl p-3.5 flex items-center gap-4 cursor-pointer transition-opacity duration-300 ${
              warmupCompleted ? 'opacity-50' : 'hover:border-indigo-500/30'
            }`}
          >
            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
              <CheckCircle2 className={`w-6 h-6 ${warmupCompleted ? 'text-emerald-400 fill-emerald-500/10' : 'text-slate-500'}`} />
            </div>
            <div>
              <p className={`font-bold text-sm ${warmupCompleted ? 'line-through text-slate-400' : 'text-white'}`}>
                Dynamic Stretching
              </p>
              <p className="text-xs text-slate-400 mt-0.5">5 minutes • Mobility Focus</p>
            </div>
          </div>
        </section>

        {/* Current Exercises */}
        <section className="space-y-3">
          <h3 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest px-1">Current Exercises</h3>
          
          {workout.exercises.map((exercise, exIndex) => (
            <div 
              key={exercise.id}
              className="glass-card inner-glow border-white/5 rounded-xl overflow-hidden shadow-md"
            >
              {/* Exercise Header */}
              <div className="p-4 bg-white/[0.02] flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-indigo-600 font-extrabold text-white text-xs flex items-center justify-center">
                    {exIndex + 1}
                  </span>
                  <p className="font-extrabold text-sm text-white">{exercise.name}</p>
                </div>
                <PlayCircle className="w-5 h-5 text-indigo-400 cursor-pointer" />
              </div>

              {/* Workout Sets Table */}
              <div className="p-4 space-y-3">
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">
                  <div>Set</div>
                  <div>Weight</div>
                  <div>Reps</div>
                  <div>Status</div>
                </div>

                {exercise.sets.map((set) => (
                  <div 
                    key={set.setNumber}
                    className={`grid grid-cols-4 gap-2 items-center text-center p-1.5 rounded-lg border transition-all duration-300 ${
                      set.completed 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                        : 'bg-white/5 border-transparent text-slate-300'
                    }`}
                  >
                    <div className="font-extrabold text-xs">Set {set.setNumber}</div>
                    
                    {/* Interactive Weight adjuster */}
                    <div className="flex items-center justify-center gap-1">
                      <input 
                        type="number" 
                        value={set.weight}
                        disabled={set.completed}
                        onChange={(e) => updateSetValues(exercise.id, set.setNumber, 'weight', Number(e.target.value))}
                        className="w-12 bg-transparent text-center font-bold text-xs focus:ring-0 focus:outline-none disabled:opacity-80"
                      />
                      <span className="text-[9px] text-slate-400">kg</span>
                    </div>

                    {/* Interactive Rep adjuster */}
                    <div className="flex items-center justify-center gap-1">
                      <input 
                        type="text" 
                        value={set.reps}
                        disabled={set.completed}
                        onChange={(e) => updateSetValues(exercise.id, set.setNumber, 'reps', e.target.value)}
                        className="w-8 bg-transparent text-center font-bold text-xs focus:ring-0 focus:outline-none disabled:opacity-80"
                      />
                    </div>

                    {/* Click set to mark completed */}
                    <div>
                      <button 
                        onClick={() => toggleSetCompleted(exercise.id, set.setNumber)}
                        className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full transition-all uppercase tracking-wide cursor-pointer ${
                          set.completed 
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                            : 'bg-white/10 text-slate-300 border border-white/5 hover:bg-white/20'
                        }`}
                      >
                        {set.completed ? 'Done' : 'Complete'}
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add new set indicator */}
                <button 
                  onClick={() => addSetToExercise(exercise.id)}
                  className="w-full py-1.5 border border-dashed border-white/10 rounded-lg text-slate-400 hover:text-white hover:border-white/20 text-xs font-bold flex items-center justify-center gap-1.5 transition-all mt-2"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Set
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Guided Box Breathing Cooldown */}
        <section className="space-y-2">
          <h3 className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest px-1">Cooldown</h3>
          <div className="glass-card inner-glow rounded-xl p-4.5 space-y-4 border border-white/5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
                  <Smile className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <p className="font-extrabold text-sm text-white">Box Breathing Recovery</p>
                  <p className="text-xs text-slate-400 mt-0.5">3 minutes • Deep Resonant Recovery</p>
                </div>
              </div>
              <button 
                onClick={() => setBreathingActive(!breathingActive)}
                className={`text-xs font-extrabold px-3 py-1.5 rounded-full transition-all uppercase tracking-wider ${
                  breathingActive 
                    ? 'bg-rose-600 hover:bg-rose-500 text-white shadow' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                }`}
              >
                {breathingActive ? 'Stop' : 'Start'}
              </button>
            </div>

            {/* Guided visual breathing canvas widget */}
            {breathingActive && (
              <div className="bg-slate-950/60 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-4 animate-in slide-in-from-top duration-300 border border-white/5">
                
                {/* Visual Circle expanding and contracting depending on breath phase */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <div 
                    className={`absolute rounded-full border border-indigo-500/20 bg-indigo-600/10 transition-all duration-1000 flex items-center justify-center ${
                      breathingPhase === 'In' ? 'w-28 h-28 opacity-100' :
                      breathingPhase === 'Hold In' ? 'w-28 h-28 scale-105 opacity-100 bg-emerald-500/10 border-emerald-500/30' :
                      breathingPhase === 'Out' ? 'w-16 h-16 opacity-60' :
                      'w-16 h-16 scale-95 opacity-50 bg-[#ffb95f]/10 border-[#ffb95f]/30'
                    }`}
                  />
                  <div className="z-10 text-center">
                    <p className={`text-sm font-extrabold uppercase tracking-widest ${
                      breathingPhase.startsWith('Hold') ? 'text-amber-400' : 'text-indigo-300'
                    }`}>
                      {breathingPhase}
                    </p>
                    <p className="text-2xl font-extrabold text-white mt-1">
                      {breathingTimer}s
                    </p>
                  </div>
                </div>

                <p className="text-[10px] text-slate-400 leading-relaxed max-w-xs italic leading-tight">
                  {breathingPhase === 'In' && 'Steadily expand your lower lungs...'}
                  {breathingPhase === 'Hold In' && 'Sustain static cellular oxygen load...'}
                  {breathingPhase === 'Out' && 'Actively empty residual core volume...'}
                  {breathingPhase === 'Hold Out' && 'Relax in peaceful carbon equilibrium...'}
                </p>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
