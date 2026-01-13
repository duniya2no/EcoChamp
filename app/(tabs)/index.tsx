import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useStore } from '../../store/useStore';
import { Colors, Spacing, Typography, Shadow } from '../../constants/Theme';
import { Card } from '../../components/common/Card';
import { ProgressBar } from '../../components/common/ProgressBar';
import { LevelDisplay } from '../../components/gamification/LevelDisplay';
import { StreakDisplay } from '../../components/gamification/StreakDisplay';
import { ActivityCard } from '../../components/tracking/ActivityCard';
import { formatCarbon, formatNumber } from '../../utils/formatters';
import { calculateCarbonScore, getCarbonEquivalents } from '../../utils/carbonCalculator';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const {
    user,
    dailyCarbon,
    weeklyCarbon,
    activities,
    updateDailyCarbon,
    initializeUser,
    syncWithBackend,
  } = useStore();

  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!user) {
        initializeUser();
      } else {
        // Sync with backend if enabled
        await syncWithBackend();
      }
      updateDailyCarbon();
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await syncWithBackend();
    updateDailyCarbon();
    setTimeout(() => setRefreshing(false), 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const carbonScore = calculateCarbonScore(dailyCarbon);
  const dailyGoal = 20; // kg CO2
  const progress = Math.min(100, (dailyGoal / Math.max(dailyCarbon, dailyGoal)) * 100);
  const equivalents = getCarbonEquivalents(dailyCarbon);
  const recentActivities = activities.slice(0, 5);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello {user?.name || 'Eco Warrior'}! 👋</Text>
          <Text style={styles.subtitle}>Your Carbon Score</Text>
        </View>
        <View style={styles.scoreContainer}>
          <Text style={styles.score}>{carbonScore}</Text>
          <Text style={styles.scoreLabel}>/100</Text>
        </View>
      </View>

      {/* Carbon Score Card */}
      <Card style={styles.scoreCard} variant="elevated">
        <View style={styles.scoreCardHeader}>
          <View>
            <Text style={styles.dailyCarbonLabel}>Today&apos;s Carbon</Text>
            <Text style={styles.dailyCarbon}>{formatCarbon(dailyCarbon)} CO₂</Text>
          </View>
          <View style={styles.goalInfo}>
            <Ionicons name="leaf" size={32} color={Colors.success} />
            <Text style={styles.goalText}>Goal: {formatCarbon(dailyGoal)}</Text>
          </View>
        </View>
        <ProgressBar
          progress={progress}
          current={dailyCarbon}
          total={dailyGoal}
          color={carbonScore > 70 ? Colors.success : carbonScore > 40 ? Colors.warning : Colors.error}
        />
        <View style={styles.equivalents}>
          <View style={styles.equivalentItem}>
            <Ionicons name="leaf-outline" size={20} color={Colors.success} />
            <Text style={styles.equivalentText}>{equivalents.treesPlanted} trees</Text>
          </View>
          <View style={styles.equivalentItem}>
            <Ionicons name="car-outline" size={20} color={Colors.primary} />
            <Text style={styles.equivalentText}>{equivalents.milesDriven} mi</Text>
          </View>
        </View>
      </Card>

      {/* Gamification Section */}
      <View style={styles.gamificationSection}>
        <StreakDisplay />
        <View style={styles.levelCard}>
          <LevelDisplay />
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Weekly</Text>
          <Text style={styles.statValue}>{formatCarbon(weeklyCarbon)}</Text>
          <Text style={styles.statUnit}>CO₂</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statLabel}>Points</Text>
          <Text style={styles.statValue}>{formatNumber(user?.points || 0)}</Text>
          <Text style={styles.statUnit}>EcoPoints</Text>
        </Card>
      </View>

      {/* Recent Activities */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activities</Text>
        {recentActivities.length > 0 ? (
          recentActivities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))
        ) : (
          <Card>
            <Text style={styles.emptyText}>No activities yet. Start tracking!</Text>
          </Card>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  contentContainer: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greeting: {
    ...Typography.h2,
    color: Colors.gray[900],
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.gray[600],
    marginTop: 4,
  },
  scoreContainer: {
    alignItems: 'flex-end',
  },
  score: {
    ...Typography.h1,
    color: Colors.primary,
    fontWeight: '700',
  },
  scoreLabel: {
    ...Typography.caption,
    color: Colors.gray[500],
  },
  scoreCard: {
    marginBottom: Spacing.lg,
  },
  scoreCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  dailyCarbonLabel: {
    ...Typography.caption,
    color: Colors.gray[600],
    marginBottom: 4,
  },
  dailyCarbon: {
    ...Typography.h2,
    color: Colors.gray[900],
  },
  goalInfo: {
    alignItems: 'flex-end',
  },
  goalText: {
    ...Typography.caption,
    color: Colors.success,
    marginTop: 4,
    fontWeight: '600',
  },
  equivalents: {
    flexDirection: 'row',
    marginTop: Spacing.md,
    gap: Spacing.md,
  },
  equivalentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  equivalentText: {
    ...Typography.caption,
    color: Colors.gray[700],
  },
  gamificationSection: {
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  levelCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    ...Shadow.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.gray[600],
    marginBottom: 4,
  },
  statValue: {
    ...Typography.h3,
    color: Colors.primary,
    fontWeight: '700',
  },
  statUnit: {
    ...Typography.small,
    color: Colors.gray[500],
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: Spacing.md,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.gray[500],
    textAlign: 'center',
    padding: Spacing.lg,
  },
});
