import { create } from 'zustand';

interface ProgressEntry {
  date: string;
  weight: number;
  pushups: number;
}

interface WorkoutSession {
  id: string;
  day: string;
  name: string;
  duration: number; // minutes
  completed: boolean;
  type: 'strength' | 'cardio' | 'recovery';
}

interface AppState {
  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;

  // Progress
  progress: ProgressEntry[];
  isLoading: boolean;
  fetchProgress: () => Promise<void>;
  addProgress: (weight: number, pushups: number) => Promise<void>;

  // Schedule
  schedule: WorkoutSession[];
  toggleSessionComplete: (id: string) => void;

  // Active workout plan
  activePlan: 'titan' | 'neural';
  setActivePlan: (plan: 'titan' | 'neural') => void;
}

const defaultSchedule: WorkoutSession[] = [
  { id: '1', day: 'Mon', name: 'Upper Strength', duration: 60, completed: true, type: 'strength' },
  { id: '2', day: 'Tue', name: 'HIIT Cardio', duration: 35, completed: true, type: 'cardio' },
  { id: '3', day: 'Wed', name: 'Active Recovery', duration: 30, completed: false, type: 'recovery' },
  { id: '4', day: 'Thu', name: 'Lower Power', duration: 55, completed: false, type: 'strength' },
  { id: '5', day: 'Fri', name: 'Neural Cut', duration: 45, completed: false, type: 'cardio' },
  { id: '6', day: 'Sat', name: 'Full Body', duration: 70, completed: false, type: 'strength' },
  { id: '7', day: 'Sun', name: 'Rest Day', duration: 0, completed: false, type: 'recovery' },
];

export const useStore = create<AppState>((set) => ({
  isDarkMode: true,
  toggleTheme: () => set((state) => {
    const next = !state.isDarkMode;
    if (next) {
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
    }
    return { isDarkMode: next };
  }),

  progress: [],
  isLoading: false,
  fetchProgress: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch('/api/progress');
      const data = await response.json();
      set({ progress: data });
    } catch (error) {
      console.error('Failed to fetch progress:', error);
    } finally {
      set({ isLoading: false });
    }
  },
  addProgress: async (weight: number, pushups: number) => {
    try {
      const response = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weight, pushups }),
      });
      if (response.ok) {
        const newEntry = await response.json();
        set((state) => ({
          progress: [...state.progress, newEntry],
        }));
      }
    } catch (error) {
      console.error('Failed to add progress:', error);
    }
  },

  schedule: defaultSchedule,
  toggleSessionComplete: (id: string) => set((state) => ({
    schedule: state.schedule.map((s) =>
      s.id === id ? { ...s, completed: !s.completed } : s
    ),
  })),

  activePlan: 'titan',
  setActivePlan: (plan) => set({ activePlan: plan }),
}));
