import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { useRouter, useSegments } from "expo-router";
import { useStore } from "../store/useStore";
import { authService } from "../services/auth";
import { firstLaunchService } from "../utils/firstLaunch";
import * as SplashScreen from "expo-splash-screen";

// Keep splash screen visible
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const { user, setUser, isAuthenticated } = useStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Check initial auth state and route accordingly
    const checkAuth = async () => {
      try {
        const isFirstLaunch = await firstLaunchService.isFirstLaunch();
        
        if (isFirstLaunch) {
          // Show splash screen on first launch
          router.replace('/splash');
        } else {
          // Skip splash - check auth and route directly
          await SplashScreen.hideAsync();
          
          const { user: currentUser, error } = await authService.getCurrentUser();
          if (currentUser && !error) {
            setUser(currentUser);
            router.replace('/(tabs)');
          } else {
            router.replace('/login');
          }
        }
      } catch (error) {
        console.error("Auth check error:", error);
        router.replace('/login');
        await SplashScreen.hideAsync();
      } finally {
        setIsReady(true);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const inAuthGroup = segments[0] === "(tabs)";
    const isOnAuthScreen = segments[0] === "login" || segments[0] === "signup" || segments[0] === "splash" || segments[0] === "verify-otp";

    if (!isAuthenticated && inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace("/login");
    } else if (isAuthenticated && !inAuthGroup && !isOnAuthScreen) {
      // Redirect to tabs if authenticated (but not if on splash/login/signup)
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, segments, isReady]);

  // Set up auth state listener
  useEffect(() => {
    let subscription: any = null;
    
    const setupListener = async () => {
      const result = await authService.onAuthStateChange((user) => {
        if (user) {
          setUser(user);
        } else {
          setUser(null);
          const currentSegment = segments[0];
          if (currentSegment !== "splash" && currentSegment !== "login" && currentSegment !== "signup" && currentSegment !== "verify-otp") {
            router.replace("/login");
          }
        }
      });
      subscription = result.data.subscription;
    };

    setupListener();

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  if (!isReady) {
    return null; // Splash screen will be shown
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="splash" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
      <Stack.Screen name="verify-otp" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
