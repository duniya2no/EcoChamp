import { Platform } from 'react-native';

const SUPABASE_URL_KEY = 'ecochamp_supabase_url';
const SUPABASE_ANON_KEY = 'ecochamp_supabase_anon_key';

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
        removeItem: async (key: string) => {
          try {
            await SecureStore.deleteItemAsync(key);
          } catch (error) {
            console.warn('SecureStore removeItem error:', error);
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
      removeItem: async (key: string) => {
        try {
          window.localStorage.removeItem(key);
        } catch (error) {
          console.warn('localStorage removeItem error:', error);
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
    removeItem: async (key: string) => {
      delete memoryStore[key];
    },
  };
};

const storage = getStorage();

export const configService = {
  async getSupabaseUrl(): Promise<string | null> {
    const stored = await storage.getItem(SUPABASE_URL_KEY);
    if (stored) return stored;
    return process.env.EXPO_PUBLIC_SUPABASE_URL || null;
  },

  async getSupabaseAnonKey(): Promise<string | null> {
    const stored = await storage.getItem(SUPABASE_ANON_KEY);
    if (stored) return stored;
    return process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || null;
  },

  async setSupabaseUrl(url: string): Promise<void> {
    await storage.setItem(SUPABASE_URL_KEY, url);
  },

  async setSupabaseAnonKey(key: string): Promise<void> {
    await storage.setItem(SUPABASE_ANON_KEY, key);
  },

  async setSupabaseConfig(url: string, anonKey: string): Promise<void> {
    await storage.setItem(SUPABASE_URL_KEY, url);
    await storage.setItem(SUPABASE_ANON_KEY, anonKey);
  },

  async clearSupabaseConfig(): Promise<void> {
    await storage.removeItem(SUPABASE_URL_KEY);
    await storage.removeItem(SUPABASE_ANON_KEY);
  },

  async isConfigured(): Promise<boolean> {
    const url = await this.getSupabaseUrl();
    const key = await this.getSupabaseAnonKey();
    
    return !!(
      url && 
      url !== '' && 
      !url.includes('placeholder') &&
      key && 
      key !== '' && 
      !key.includes('placeholder')
    );
  },
};
