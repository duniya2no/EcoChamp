import * as Location from 'expo-location';
import { ActivityType } from '../constants/Constants';

export interface LocationData {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface CommuteDetected {
  type: ActivityType;
  distance: number; // in km
  duration: number; // in minutes
}

/**
 * Request location permissions
 */
export async function requestLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false;
  }
}

/**
 * Request background location permissions
 */
export async function requestBackgroundLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.requestBackgroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting background location permission:', error);
    return false;
  }
}

/**
 * Get current location
 */
export async function getCurrentLocation(): Promise<LocationData | null> {
  try {
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      return null;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      timestamp: location.timestamp,
    };
  } catch (error) {
    console.error('Error getting location:', error);
    return null;
  }
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Detect transportation mode based on speed and movement patterns
 * This is a simplified version - in production, you'd use ML models
 */
export function detectTransportationMode(
  distance: number,
  duration: number,
  avgSpeed: number
): ActivityType {
  const speedKmh = (distance / duration) * 60; // Convert to km/h

  if (speedKmh < 2) {
    return ActivityType.COMMUTE_WALK;
  } else if (speedKmh < 15) {
    return ActivityType.COMMUTE_BIKE;
  } else if (speedKmh < 50) {
    // Could be car in city traffic or public transport
    // In a real app, you'd use more sophisticated detection
    return ActivityType.COMMUTE_CAR;
  } else {
    // Highway speeds - likely car
    return ActivityType.COMMUTE_CAR;
  }
}

/**
 * Start tracking commute
 */
export async function startCommuteTracking(): Promise<boolean> {
  try {
    const hasPermission = await requestBackgroundLocationPermission();
    if (!hasPermission) {
      return false;
    }

    // In a real implementation, you'd set up a background task
    // to continuously track location and detect when user starts/stops moving
    // For MVP, we'll use a simplified approach
    
    return true;
  } catch (error) {
    console.error('Error starting commute tracking:', error);
    return false;
  }
}

/**
 * Stop tracking commute and return detected commute
 */
export async function stopCommuteTracking(): Promise<CommuteDetected | null> {
  // In production, this would analyze the collected location points
  // and return the detected commute type and distance
  // For MVP, return null (user will manually enter)
  return null;
}
