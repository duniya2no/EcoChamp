import { ActivityType, CarbonFactors } from '../constants/Constants';

export interface ActivityInput {
  type: ActivityType;
  amount: number; // distance in km for commute, quantity for meals/energy, 1 for flights
}

/**
 * Calculate carbon emissions for an activity
 */
export function calculateCarbonEmission(activity: ActivityInput): number {
  const factor = CarbonFactors[activity.type];
  if (factor === undefined) {
    return 0;
  }
  return factor * activity.amount;
}

/**
 * Calculate total carbon for multiple activities
 */
export function calculateTotalCarbon(activities: ActivityInput[]): number {
  return activities.reduce((total, activity) => {
    return total + calculateCarbonEmission(activity);
  }, 0);
}

/**
 * Convert kg CO2 to equivalent metrics
 */
export function getCarbonEquivalents(kgCO2: number) {
  return {
    treesPlanted: Math.round(kgCO2 / 21), // 1 tree absorbs ~21 kg CO2 per year
    carsOffRoad: (kgCO2 / 4600).toFixed(2), // Average car emits 4.6 tons/year
    gallonsOfGas: (kgCO2 / 8.9).toFixed(2), // 1 gallon = 8.9 kg CO2
    milesDriven: (kgCO2 / 0.411).toFixed(2), // Average 0.411 kg CO2 per mile
  };
}

/**
 * Calculate daily carbon score (0-100)
 */
export function calculateCarbonScore(dailyCarbon: number, goal: number = 20): number {
  if (dailyCarbon <= 0) return 100;
  if (dailyCarbon >= goal * 2) return 0;
  
  // Score decreases as carbon increases
  const percentage = (goal * 2 - dailyCarbon) / (goal * 2);
  return Math.max(0, Math.min(100, Math.round(percentage * 100)));
}

/**
 * Calculate points earned from carbon savings
 */
export function calculatePoints(carbonSaved: number, pointsPerKg: number = 10): number {
  return Math.round(carbonSaved * pointsPerKg);
}
