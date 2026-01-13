import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../../constants/Theme';

interface ProgressBarProps {
  progress: number; // 0-100
  total?: number;
  current?: number;
  label?: string;
  color?: string;
  style?: ViewStyle;
  showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  total,
  current,
  label,
  color = Colors.primary,
  style,
  showLabel = true,
}) => {
  const clampedProgress = Math.max(0, Math.min(100, progress));
  const displayText =
    label ||
    (total !== undefined && current !== undefined
      ? `${current} / ${total}`
      : `${Math.round(clampedProgress)}%`);

  return (
    <View style={[styles.container, style]}>
      {showLabel && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{displayText}</Text>
          {total !== undefined && (
            <Text style={styles.percentage}>{Math.round(clampedProgress)}%</Text>
          )}
        </View>
      )}
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${clampedProgress}%`, backgroundColor: color },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  label: {
    ...Typography.caption,
    color: Colors.gray[700],
  },
  percentage: {
    ...Typography.caption,
    fontWeight: '600',
    color: Colors.gray[700],
  },
  progressBarContainer: {
    width: '100%',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
});
