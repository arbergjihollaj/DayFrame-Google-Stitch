export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  completed: boolean;
  category: string;
}

export interface WorkoutSet {
  setNumber: number;
  weight: number;
  reps: number | string;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  sets: WorkoutSet[];
  completed: boolean;
}

export interface WorkoutState {
  name: string;
  date: string;
  duration: string;
  kcal: number;
  primaryFocus: string;
  secondaryFocus: string;
  exercises: Exercise[];
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  source: string;
  timeAgo: string;
  image: string;
  featured: boolean;
  content?: string;
}

export interface AppSettings {
  darkMode: boolean;
  openaiKey: string;
  dailyRhythm: {
    wakeUp: string;
    bedtime: string;
  };
  trainingIntensity: 'Beginner' | 'Adaptive' | 'Expert';
}
