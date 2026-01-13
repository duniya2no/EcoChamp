import { Platform } from 'react-native';

const FIRST_LAUNCH_KEY = 'ecochamp_first_launch';

// Platform-aware storage helper
const getStorage = () => {
  const isNative = Platform.OS === 'ios' || Platform.OS === 'android';
  
  if (isNative) {
    try {
      const SecureStore = require('expo-secure-store');
      return {
        getItem: async (key: string) => {
          try {
            return await SecureStore.getItemAsync(key);
          } catch (error) {
            console.warn('SecureStore getItem error:', error);
            return null;
          }
        },
        setItem: async (key: string, value: string) => {
          try {
            await SecureStore.setItemAsync(key, value);
          } catch (error) {
            console.warn('SecureStore setItem error:', error);
          }
        },
      };
    } catch (error) {
      console.warn('Failed to load expo-secure-store, using fallback:', error);
    }
  }
  
  // Fallback for web and Node.js
  if (typeof window !== 'undefined' && window.localStorage) {
    return {
      getItem: async (key: string) => {
        try {
          return window.localStorage.getItem(key);
        } catch (error) {
          console.warn('localStorage getItem error:', error);
          return null;
        }
      },
      setItem: async (key: string, value: string) => {
        try {
          window.localStorage.setItem(key, value);
        } catch (error) {
          console.warn('localStorage setItem error:', error);
        }
      },
    };
  }
  
  // In-memory fallback for Node.js
  const memoryStore: Record<string, string> = {};
  return {
    getItem: async (key: string) => memoryStore[key] || null,
    setItem: async (key: string, value: string) => {
      memoryStore[key] = value;
    },
  };
};

export const firstLaunchService = {
  async isFirstLaunch(): Promise<boolean> {
    try {
      const storage = getStorage();
      const value = await storage.getItem(FIRST_LAUNCH_KEY);
      return value === null;
    } catch (error) {
      console.error('Error checking first launch:', error);
      return true; // Default to first launch if error
    }
  },

  async setFirstLaunchComplete(): Promise<void> {
    try {
      const storage = getStorage();
      await storage.setItem(FIRST_LAUNCH_KEY, 'false');
    } catch (error) {
      console.error('Error setting first launch:', error);
    }
  },
};
