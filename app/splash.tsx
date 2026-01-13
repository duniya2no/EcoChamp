import React, { useEffect } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Theme';
import { useRouter } from 'expo-router';
import { useStore } from '../store/useStore';
import { authService } from '../services/auth';
import { firstLaunchService } from '../utils/firstLaunch';

// Keep the splash screen visible while we check auth
SplashScreen.preventAutoHideAsync();

export default function SplashScreenComponent() {
  const router = useRouter();
  const { setUser } = useStore();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.5)).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  const [showAnimation, setShowAnimation] = React.useState(false);

  useEffect(() => {
    checkAuthAndFirstLaunch();
  }, []);

  const checkAuthAndFirstLaunch = async () => {
    try {
      const isFirstLaunch = await firstLaunchService.isFirstLaunch();
      
      if (isFirstLaunch) {
        // Show splash screen animation on first launch
        setShowAnimation(true);
        
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
          }),
          Animated.loop(
            Animated.timing(rotateAnim, {
              toValue: 1,
              duration: 2000,
              useNativeDriver: true,
            })
          ),
        ]).start();

        // Wait minimum time for splash animation
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mark first launch as complete
        await firstLaunchService.setFirstLaunchComplete();
      } else {
        // If not first launch, this screen shouldn't be shown
        // But if we're here, just route immediately
        await SplashScreen.hideAsync();
        router.replace('/login');
        return;
      }

      // Check authentication (only for first launch)
      const { user, error } = await authService.getCurrentUser();
      
      if (user && !error) {
        setUser(user);
        router.replace('/(tabs)');
      } else {
        router.replace('/login');
      }
    } catch (error) {
      console.error('Auth check error:', error);
      router.replace('/login');
    } finally {
      await SplashScreen.hideAsync();
    }
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Don't render anything if not first launch
  if (!showAnimation) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.iconContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { rotate }],
          },
        ]}
      >
        <Ionicons name="leaf" size={80} color={Colors.primary} />
      </Animated.View>
      <Animated.Text style={[styles.title, { opacity: fadeAnim }]}>
        EcoChamp
      </Animated.Text>
      <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>
        Track Your Carbon Footprint
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray[600],
  },
});
