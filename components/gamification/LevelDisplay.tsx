import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { ProgressBar } from '../common/ProgressBar';
import { Levels } from '../../constants/Constants';
import { useStore } from '../../store/useStore';

export const LevelDisplay: React.FC = () => {
  const user = useStore((state) => state.user);
  const points = user?.points || 0;
  const level = user?.level || 1;

  const currentLevel = Levels.find((l) => l.level === level) || Levels[0];
  const nextLevel = Levels.find((l) => l.level === level + 1);

  const pointsInCurrentLevel = points - (currentLevel?.pointsRequired || 0);
  const pointsNeededForNext = nextLevel
    ? nextLevel.pointsRequired - currentLevel.pointsRequired
    : 0;
  const progress = nextLevel
    ? (pointsInCurrentLevel / pointsNeededForNext) * 100
    : 100;

  return (
    <View style={styles.container}>
      <View style={styles.levelInfo}>
        <Text style={styles.levelLabel}>Level {level}</Text>
        <Text style={styles.levelName}>{currentLevel.name}</Text>
      </View>
      <View style={styles.progressContainer}>
        <ProgressBar
          progress={progress}
          current={pointsInCurrentLevel}
          total={pointsNeededForNext}
          showLabel={false}
          color={Colors.secondary}
        />
        {nextLevel && (
          <Text style={styles.nextLevel}>
            {pointsNeededForNext - pointsInCurrentLevel} pts to Level {level + 1}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  levelInfo: {
    marginBottom: Spacing.sm,
  },
  levelLabel: {
    ...Typography.caption,
    color: Colors.gray[600],
    marginBottom: 4,
  },
  levelName: {
    ...Typography.h2,
    color: Colors.primary,
  },
  progressContainer: {
    marginTop: Spacing.sm,
  },
  nextLevel: {
    ...Typography.small,
    color: Colors.gray[500],
    marginTop: Spacing.xs,
    textAlign: 'right',
  },
});
