import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { ActivityType } from '../../constants/Constants';
import { Card } from '../common/Card';
import { formatCarbon, getRelativeTime } from '../../utils/formatters';
import { Activity } from '../../store/useStore';

interface ActivityCardProps {
  activity: Activity;
  onPress?: () => void;
  onDelete?: () => void;
}

const getActivityIcon = (type: ActivityType): keyof typeof Ionicons.glyphMap => {
  switch (type) {
    case ActivityType.COMMUTE_CAR:
      return 'car';
    case ActivityType.COMMUTE_PUBLIC:
      return 'bus';
    case ActivityType.COMMUTE_BIKE:
      return 'bicycle';
    case ActivityType.COMMUTE_WALK:
      return 'walk';
    case ActivityType.MEAL_VEGAN:
    case ActivityType.MEAL_VEGETARIAN:
    case ActivityType.MEAL_MEAT:
      return 'restaurant';
    case ActivityType.FLIGHT_SHORT:
    case ActivityType.FLIGHT_MEDIUM:
    case ActivityType.FLIGHT_LONG:
      return 'airplane';
    case ActivityType.ELECTRICITY:
      return 'flash';
    case ActivityType.GAS:
      return 'flame';
    default:
      return 'leaf';
  }
};

const getActivityLabel = (type: ActivityType): string => {
  switch (type) {
    case ActivityType.COMMUTE_CAR:
      return 'Car Commute';
    case ActivityType.COMMUTE_PUBLIC:
      return 'Public Transport';
    case ActivityType.COMMUTE_BIKE:
      return 'Bike';
    case ActivityType.COMMUTE_WALK:
      return 'Walk';
    case ActivityType.MEAL_VEGAN:
      return 'Vegan Meal';
    case ActivityType.MEAL_VEGETARIAN:
      return 'Vegetarian Meal';
    case ActivityType.MEAL_MEAT:
      return 'Meat Meal';
    case ActivityType.FLIGHT_SHORT:
      return 'Short Flight';
    case ActivityType.FLIGHT_MEDIUM:
      return 'Medium Flight';
    case ActivityType.FLIGHT_LONG:
      return 'Long Flight';
    case ActivityType.ELECTRICITY:
      return 'Electricity';
    case ActivityType.GAS:
      return 'Gas';
    default:
      return 'Activity';
  }
};

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onPress,
  onDelete,
}) => {
  const icon = getActivityIcon(activity.type);
  const label = getActivityLabel(activity.type);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={styles.card}>
        <View style={styles.container}>
          <View style={styles.iconContainer}>
            <Ionicons name={icon} size={24} color={Colors.primary} />
          </View>
          <View style={styles.content}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.time}>
              {getRelativeTime(new Date(activity.timestamp))}
            </Text>
            {activity.amount > 0 && activity.type.includes('COMMUTE') && (
              <Text style={styles.amount}>{activity.amount.toFixed(1)} km</Text>
            )}
          </View>
          <View style={styles.carbonContainer}>
            <Text style={styles.carbon}>{formatCarbon(activity.carbonKg)}</Text>
            <Text style={styles.carbonLabel}>CO₂</Text>
          </View>
          {onDelete && (
            <TouchableOpacity
              onPress={onDelete}
              style={styles.deleteButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close-circle" size={20} color={Colors.error} />
            </TouchableOpacity>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.sm,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  label: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.gray[900],
    marginBottom: 4,
  },
  time: {
    ...Typography.caption,
    color: Colors.gray[500],
  },
  amount: {
    ...Typography.small,
    color: Colors.gray[600],
    marginTop: 2,
  },
  carbonContainer: {
    alignItems: 'flex-end',
    marginRight: Spacing.sm,
  },
  carbon: {
    ...Typography.h3,
    color: Colors.primary,
    fontWeight: '700',
  },
  carbonLabel: {
    ...Typography.small,
    color: Colors.gray[500],
  },
  deleteButton: {
    padding: Spacing.xs,
  },
});
