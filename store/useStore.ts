import { create } from 'zustand';
import { ActivityType } from '../constants/Constants';
import { calculateCarbonEmission } from '../utils/carbonCalculator';
import { activityService, userService, challengeService } from '../services/database';
import { authService } from '../services/auth';

export interface Activity {
  id: string;
  type: ActivityType;
  amount: number;
  carbonKg: number;
  timestamp: Date;
  verified: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  level: number;
  points: number;
  currentStreak: number;
  badges: string[];
  location?: string;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  targetKgCO2: number;
  startDate: Date;
  endDate: Date;
  participants: string[];
  rewardPoints: number;
}

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Activities
  activities: Activity[];
  
  // Gamification
  challenges: Challenge[];
  
  // Stats
  dailyCarbon: number;
  weeklyCarbon: number;
  monthlyCarbon: number;
  
  // Actions
  setUser: (user: User | null) => void;
  addActivity: (activity: Omit<Activity, 'id' | 'carbonKg' | 'timestamp'>) => Promise<void>;
  removeActivity: (id: string) => Promise<void>;
  updateStreak: () => Promise<void>;
  addBadge: (badgeId: string) => Promise<void>;
  addPoints: (points: number) => Promise<void>;
  updateDailyCarbon: () => void;
  loadActivities: () => Promise<void>;
  loadChallenges: () => Promise<void>;
  loadUser: () => Promise<void>;
  initializeUser: () => void;
  syncWithBackend: () => Promise<void>;
  logout: () => Promise<void>;
}

const defaultUser: User = {
  id: '1',
  name: 'Eco Warrior',
  email: 'user@ecochamp.app',
  level: 1,
  points: 0,
  currentStreak: 0,
  badges: [],
};

// Check if backend is configured
const isBackendEnabled = () => {
  const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  return supabaseUrl && supabaseUrl !== '' && supabaseUrl !== 'https://placeholder.supabase.co';
};

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isLoading: false,
  activities: [],
  challenges: [],
  dailyCarbon: 0,
  weeklyCarbon: 0,
  monthlyCarbon: 0,

  // Actions
  setUser: (user) => {
    if (user) {
      set({ user, isAuthenticated: true });
      // Sync user to backend if enabled
      if (isBackendEnabled()) {
        userService.updateUser(user.id, user).catch(console.error);
      }
    } else {
      set({ user: null, isAuthenticated: false });
    }
  },

  loadUser: async () => {
    if (!isBackendEnabled() || !get().user) return;
    
    try {
      set({ isLoading: true });
      const user = await userService.getUser(get().user!.id);
      if (user) {
        set({ user, isAuthenticated: true });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  loadActivities: async () => {
    if (!isBackendEnabled() || !get().user) return;
    
    try {
      set({ isLoading: true });
      const activities = await activityService.getActivities(get().user!.id);
      set({ activities });
      get().updateDailyCarbon();
    } catch (error) {
      console.error('Error loading activities:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  loadChallenges: async () => {
    if (!isBackendEnabled()) return;
    
    try {
      const challenges = await challengeService.getChallenges();
      set({ challenges });
    } catch (error) {
      console.error('Error loading challenges:', error);
    }
  },

  syncWithBackend: async () => {
    if (!isBackendEnabled()) return;
    
    await Promise.all([
      get().loadUser(),
      get().loadActivities(),
      get().loadChallenges(),
    ]);
  },

  addActivity: async (activityData) => {
    const carbonKg = calculateCarbonEmission({
      type: activityData.type,
      amount: activityData.amount,
    });

    const newActivity: Activity = {
      ...activityData,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      carbonKg,
      timestamp: new Date(),
      verified: activityData.verified ?? false,
    };

    // Add to local state immediately
    set((state) => ({
      activities: [newActivity, ...state.activities],
    }));

    // Update daily carbon
    get().updateDailyCarbon();
    
    // Add points if carbon was saved
    const savedCarbon = getDailyBaseline() - carbonKg;
    if (savedCarbon > 0) {
      await get().addPoints(Math.round(savedCarbon * 10));
    }

    // Check for badges and streaks
    await get().updateStreak();

    // Sync to backend if enabled
    if (isBackendEnabled() && get().user) {
      try {
        const savedActivity = await activityService.addActivity(get().user!.id, {
          type: newActivity.type,
          amount: newActivity.amount,
          carbonKg: newActivity.carbonKg,
          verified: newActivity.verified,
          timestamp: newActivity.timestamp,
        });
        // Update local ID with database ID if saved successfully
        if (savedActivity) {
          set((state) => ({
            activities: state.activities.map(a => 
              a.id === newActivity.id ? savedActivity : a
            ),
          }));
        }
      } catch (error) {
        console.error('Error saving activity to backend:', error);
      }
    }
  },

  removeActivity: async (id: string) => {
    // Remove from local state
    set((state) => ({
      activities: state.activities.filter((a) => a.id !== id),
    }));
    get().updateDailyCarbon();

    // Delete from backend if enabled
    if (isBackendEnabled()) {
      try {
        await activityService.deleteActivity(id);
      } catch (error) {
        console.error('Error deleting activity from backend:', error);
      }
    }
  },

  updateStreak: async () => {
    const { activities, user } = get();
    if (!user) return;

    // Check if user has activity today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayActivities = activities.filter((a) => {
      const activityDate = new Date(a.timestamp);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate.getTime() === today.getTime();
    });

    if (todayActivities.length > 0) {
      // Check if yesterday had activity
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      
      const yesterdayActivities = activities.filter((a) => {
        const activityDate = new Date(a.timestamp);
        activityDate.setHours(0, 0, 0, 0);
        return activityDate.getTime() === yesterday.getTime();
      });

      if (yesterdayActivities.length > 0 || user.currentStreak === 0) {
        const newStreak = user.currentStreak + 1;
        set((state) => ({
          user: state.user
            ? { ...state.user, currentStreak: newStreak }
            : null,
        }));

        // Update backend
        if (isBackendEnabled() && user) {
          userService.updateUser(user.id, { currentStreak: newStreak }).catch(console.error);
        }
      }
    }

    // Check for streak badge
    const updatedUser = get().user;
    if (updatedUser && updatedUser.currentStreak >= 30 && !updatedUser.badges.includes('streak_master')) {
      await get().addBadge('streak_master');
    }
  },

  addBadge: async (badgeId: string) => {
    const { user } = get();
    if (!user || user.badges.includes(badgeId)) return;
    
    const newBadges = [...user.badges, badgeId];
    set({
      user: {
        ...user,
        badges: newBadges,
      },
    });
    
    // Update backend
    if (isBackendEnabled()) {
      userService.updateUser(user.id, { badges: newBadges }).catch(console.error);
    }
    
    // Award points for badge
    await get().addPoints(50);
  },

  addPoints: async (points: number) => {
    const { user } = get();
    if (!user) return;
    
    const newPoints = user.points + points;
    const newLevel = calculateLevel(newPoints);
    
    set({
      user: {
        ...user,
        points: newPoints,
        level: newLevel,
      },
    });

    // Update backend
    if (isBackendEnabled()) {
      userService.updateUser(user.id, { points: newPoints, level: newLevel }).catch(console.error);
    }
  },

  updateDailyCarbon: () => {
    const { activities } = get();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayActivities = activities.filter((a) => {
      const activityDate = new Date(a.timestamp);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate.getTime() === today.getTime();
    });

    const daily = todayActivities.reduce((sum, a) => sum + a.carbonKg, 0);

    // Calculate weekly
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weeklyActivities = activities.filter((a) => a.timestamp >= weekAgo);
    const weekly = weeklyActivities.reduce((sum, a) => sum + a.carbonKg, 0);

    // Calculate monthly
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    const monthlyActivities = activities.filter((a) => a.timestamp >= monthAgo);
    const monthly = monthlyActivities.reduce((sum, a) => sum + a.carbonKg, 0);

    set({
      dailyCarbon: daily,
      weeklyCarbon: weekly,
      monthlyCarbon: monthly,
    });
  },

  initializeUser: () => {
    set({
      user: defaultUser,
      isAuthenticated: true,
    });
  },

  logout: async () => {
    try {
      // Sign out from Supabase if backend is enabled
      if (isBackendEnabled()) {
        const { error } = await authService.signOut();
        if (error) {
          console.error('Logout error:', error);
        }
      }

      // Clear local state
      set({
        user: null,
        isAuthenticated: false,
        activities: [],
        challenges: [],
        dailyCarbon: 0,
        weeklyCarbon: 0,
        monthlyCarbon: 0,
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },
}));

// Helper functions
function getDailyBaseline(): number {
  // Baseline carbon footprint per day (kg CO2)
  // Average person emits ~16 kg CO2 per day
  return 16;
}

function calculateLevel(points: number): number {
  if (points >= 5000) return 6;
  if (points >= 2500) return 5;
  if (points >= 1000) return 4;
  if (points >= 500) return 3;
  if (points >= 100) return 2;
  return 1;
}
