import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import { configService } from './config';

// Cache for the Supabase client instance
let supabaseClient: SupabaseClient | null = null;
let currentConfig: { url: string; key: string } | null = null;

// Platform-aware storage adapter
// Uses SecureStore on native platforms, localStorage on web, and in-memory fallback for Node.js
const createStorageAdapter = () => {
  // Check if we're in a native environment
  const isNative = Platform.OS === 'ios' || Platform.OS === 'android';
  
  if (isNative) {
    // Use SecureStore for native platforms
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
  
  // Fallback for web and Node.js environments
  if (typeof window !== 'undefined' && window.localStorage) {
    // Web environment - use localStorage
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
  
  // Fallback for Node.js environment - in-memory storage
  const memoryStore: Record<string, string> = {};
  return {
    getItem: async (key: string) => {
      return memoryStore[key] || null;
    },
    setItem: async (key: string, value: string) => {
      memoryStore[key] = value;
    },
    removeItem: async (key: string) => {
      delete memoryStore[key];
    },
  };
};

const storageAdapter = createStorageAdapter();

// Function to create Supabase client with given config
const createSupabaseClient = (url: string, key: string): SupabaseClient => {
  return createClient(url || 'https://placeholder.supabase.co', key || 'placeholder-key', {
    auth: {
      storage: storageAdapter,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
};

// Initialize Supabase client with default config (from env vars)
const defaultUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const defaultKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';
supabaseClient = createSupabaseClient(defaultUrl, defaultKey);
currentConfig = { url: defaultUrl, key: defaultKey };

// Function to get or create Supabase client with current config
export const getSupabaseClient = async (): Promise<SupabaseClient> => {
  const url = await configService.getSupabaseUrl();
  const key = await configService.getSupabaseAnonKey();
  
  const configUrl = url || process.env.EXPO_PUBLIC_SUPABASE_URL || '';
  const configKey = key || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';
  
  // If config changed, recreate the client
  if (!currentConfig || currentConfig.url !== configUrl || currentConfig.key !== configKey) {
    supabaseClient = createSupabaseClient(configUrl, configKey);
    currentConfig = { url: configUrl, key: configKey };
  }
  
  // supabaseClient is guaranteed to be non-null here since we initialize it above
  return supabaseClient!;
};

// Function to refresh Supabase client (call after updating config)
export const refreshSupabaseClient = async (): Promise<SupabaseClient> => {
  currentConfig = null; // Force recreation
  return getSupabaseClient();
};

// Default export for backward compatibility (uses env vars or cached config)
// This will be initialized with default values, so it's safe to export
export const supabase = supabaseClient!;
