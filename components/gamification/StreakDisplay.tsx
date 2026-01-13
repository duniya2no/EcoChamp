import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store/useStore';

export const StreakDisplay: React.FC = () => {
  const streak = useStore((state) => state.user?.currentStreak || 0);

  return (
    <View style={styles.container}>
      <Ionicons name="flame" size={32} color={Colors.warning} />
      <View style={styles.textContainer}>
        <Text style={styles.number}>{streak}</Text>
        <Text style={styles.label}>Day Streak</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.warning + '10',
    borderRadius: 12,
  },
  textContainer: {
    marginLeft: Spacing.md,
  },
  number: {
    ...Typography.h2,
    color: Colors.warning,
    fontWeight: '700',
  },
  label: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
});
