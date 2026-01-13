// Activity Types
export enum ActivityType {
  COMMUTE_CAR = 'commute_car',
  COMMUTE_PUBLIC = 'commute_public',
  COMMUTE_BIKE = 'commute_bike',
  COMMUTE_WALK = 'commute_walk',
  MEAL_VEGAN = 'meal_vegan',
  MEAL_VEGETARIAN = 'meal_vegetarian',
  MEAL_MEAT = 'meal_meat',
  FLIGHT_SHORT = 'flight_short', // < 3 hours
  FLIGHT_MEDIUM = 'flight_medium', // 3-6 hours
  FLIGHT_LONG = 'flight_long', // > 6 hours
  ELECTRICITY = 'electricity',
  GAS = 'gas',
}

// Carbon Emission Factors (kg CO2 per unit)
export const CarbonFactors = {
  [ActivityType.COMMUTE_CAR]: 0.21, // kg CO2 per km
  [ActivityType.COMMUTE_PUBLIC]: 0.04, // kg CO2 per km
  [ActivityType.COMMUTE_BIKE]: 0,
  [ActivityType.COMMUTE_WALK]: 0,
  [ActivityType.MEAL_VEGAN]: 0.5, // kg CO2 per meal
  [ActivityType.MEAL_VEGETARIAN]: 1.2,
  [ActivityType.MEAL_MEAT]: 3.5,
  [ActivityType.FLIGHT_SHORT]: 150, // kg CO2 per flight
  [ActivityType.FLIGHT_MEDIUM]: 350,
  [ActivityType.FLIGHT_LONG]: 700,
  [ActivityType.ELECTRICITY]: 0.5, // kg CO2 per kWh
  [ActivityType.GAS]: 2.0, // kg CO2 per therm
};

// Gamification Constants
export const PointsPerKgCO2Saved = 10; // Points per kg of CO2 saved
export const DailyGoalKgCO2 = 20; // Daily target (kg CO2)

// Badge Definitions
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: string;
}

export const Badges: Badge[] = [
  {
    id: 'green_commuter',
    name: 'Green Commuter',
    description: '7 consecutive days of biking/walking',
    icon: 'bicycle',
    requirement: '7_day_streak_eco_commute',
  },
  {
    id: 'energy_saver',
    name: 'Energy Saver',
    description: '10% reduction in energy usage',
    icon: 'flash',
    requirement: '10_percent_energy_reduction',
  },
  {
    id: 'local_hero',
    name: 'Local Hero',
    description: 'Shop locally for 30 days',
    icon: 'store',
    requirement: '30_day_local_shopping',
  },
  {
    id: 'streak_master',
    name: 'Streak Master',
    description: '30 day activity streak',
    icon: 'flame',
    requirement: '30_day_streak',
  },
  {
    id: 'carbon_champion',
    name: 'Carbon Champion',
    description: 'Save 100kg CO2 in a month',
    icon: 'trophy',
    requirement: '100kg_month',
  },
];

// Level System
export interface Level {
  level: number;
  name: string;
  pointsRequired: number;
  features: string[];
}

export const Levels: Level[] = [
  {
    level: 1,
    name: 'Eco Novice',
    pointsRequired: 0,
    features: ['Basic tracking', 'Daily stats'],
  },
  {
    level: 2,
    name: 'Green Starter',
    pointsRequired: 100,
    features: ['Challenges', 'Badges'],
  },
  {
    level: 3,
    name: 'Eco Warrior',
    pointsRequired: 500,
    features: ['Leaderboards', 'Friends'],
  },
  {
    level: 4,
    name: 'Green Guardian',
    pointsRequired: 1000,
    features: ['AR Visualizations', 'Advanced stats'],
  },
  {
    level: 5,
    name: 'Climate Champion',
    pointsRequired: 2500,
    features: ['Create challenges', 'Team leader'],
  },
  {
    level: 6,
    name: 'Planet Protector',
    pointsRequired: 5000,
    features: ['All features', 'Mentor status'],
  },
];
