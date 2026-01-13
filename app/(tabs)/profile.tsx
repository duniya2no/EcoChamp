import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { Card } from '../../components/common/Card';
import { useStore } from '../../store/useStore';
import { LevelDisplay } from '../../components/gamification/LevelDisplay';
import { StreakDisplay } from '../../components/gamification/StreakDisplay';
import { Badges, Levels } from '../../constants/Constants';
import { formatCarbon, formatNumber } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, dailyCarbon, weeklyCarbon, monthlyCarbon, initializeUser, logout } =
    useStore();

  React.useEffect(() => {
    if (!user) {
      initializeUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const userBadges = user?.badges || [];
  const unlockedBadges = Badges.filter((badge) =>
    userBadges.includes(badge.id)
  );
  const lockedBadges = Badges.filter((badge) => !userBadges.includes(badge.id));

  const currentLevel = Levels.find((l) => l.level === user?.level) || Levels[0];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/login');
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Profile Header */}
      <Card style={styles.profileHeader} variant="elevated">
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {(user?.name || 'U')[0].toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={styles.name}>{user?.name || 'Eco Warrior'}</Text>
        <Text style={styles.email}>{user?.email || 'user@ecochamp.app'}</Text>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>Level {user?.level || 1}</Text>
          <Text style={styles.levelName}>{currentLevel.name}</Text>
        </View>
      </Card>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Ionicons name="leaf" size={24} color={Colors.success} />
          <Text style={styles.statValue}>{formatCarbon(dailyCarbon)}</Text>
          <Text style={styles.statLabel}>Today</Text>
        </Card>
        <Card style={styles.statCard}>
          <Ionicons name="calendar" size={24} color={Colors.primary} />
          <Text style={styles.statValue}>{formatCarbon(weeklyCarbon)}</Text>
          <Text style={styles.statLabel}>This Week</Text>
        </Card>
        <Card style={styles.statCard}>
          <Ionicons name="stats-chart" size={24} color={Colors.accent} />
          <Text style={styles.statValue}>{formatCarbon(monthlyCarbon)}</Text>
          <Text style={styles.statLabel}>This Month</Text>
        </Card>
      </View>

      {/* Gamification Section */}
      <View style={styles.section}>
        <LevelDisplay />
        <View style={styles.streakCard}>
          <StreakDisplay />
        </View>
        <Card style={styles.pointsCard}>
          <View style={styles.pointsContainer}>
            <Ionicons name="star" size={32} color={Colors.secondary} />
            <View style={styles.pointsInfo}>
              <Text style={styles.pointsValue}>
                {formatNumber(user?.points || 0)}
              </Text>
              <Text style={styles.pointsLabel}>EcoPoints</Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Badges Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Achievements</Text>
        <Text style={styles.sectionSubtitle}>
          {unlockedBadges.length} of {Badges.length} badges unlocked
        </Text>

        {unlockedBadges.length > 0 && (
          <Card style={styles.badgesCard}>
            <Text style={styles.badgesSubtitle}>Unlocked</Text>
            <View style={styles.badgesGrid}>
              {unlockedBadges.map((badge) => (
                <View key={badge.id} style={styles.badgeItem}>
                  <View style={styles.badgeIconContainer}>
                    <Ionicons
                      name={badge.icon as any}
                      size={32}
                      color={Colors.secondary}
                    />
                  </View>
                  <Text style={styles.badgeName}>{badge.name}</Text>
                </View>
              ))}
            </View>
          </Card>
        )}

        {lockedBadges.length > 0 && (
          <Card style={styles.badgesCard}>
            <Text style={styles.badgesSubtitle}>Locked</Text>
            <View style={styles.badgesGrid}>
              {lockedBadges.slice(0, 6).map((badge) => (
                <View key={badge.id} style={styles.badgeItem}>
                  <View
                    style={[
                      styles.badgeIconContainer,
                      styles.badgeIconLocked,
                    ]}
                  >
                    <Ionicons
                      name={badge.icon as any}
                      size={32}
                      color={Colors.gray[300]}
                    />
                  </View>
                  <Text style={[styles.badgeName, styles.badgeNameLocked]}>
                    {badge.name}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        )}
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <Card>
          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="notifications-outline" size={24} color={Colors.gray[700]} />
            <Text style={styles.settingText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="location-outline" size={24} color={Colors.gray[700]} />
            <Text style={styles.settingText}>Location Tracking</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="people-outline" size={24} color={Colors.gray[700]} />
            <Text style={styles.settingText}>Friends</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="help-circle-outline" size={24} color={Colors.gray[700]} />
            <Text style={styles.settingText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
          </TouchableOpacity>
          
          {/* Logout Button */}
          <TouchableOpacity 
            style={[styles.settingItem, styles.logoutItem]} 
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={24} color={Colors.error} />
            <Text style={[styles.settingText, styles.logoutText]}>Logout</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
          </TouchableOpacity>
        </Card>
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
  profileHeader: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  avatarContainer: {
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...Typography.h1,
    color: Colors.white,
    fontWeight: '700',
  },
  name: {
    ...Typography.h2,
    color: Colors.gray[900],
    marginBottom: Spacing.xs,
  },
  email: {
    ...Typography.body,
    color: Colors.gray[600],
    marginBottom: Spacing.md,
  },
  levelBadge: {
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.primary + '15',
    borderRadius: 20,
  },
  levelText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  levelName: {
    ...Typography.small,
    color: Colors.primary,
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
  statValue: {
    ...Typography.h3,
    color: Colors.gray[900],
    fontWeight: '700',
    marginTop: Spacing.xs,
    marginBottom: 4,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: Spacing.xs,
  },
  sectionSubtitle: {
    ...Typography.caption,
    color: Colors.gray[600],
    marginBottom: Spacing.md,
  },
  streakCard: {
    marginVertical: Spacing.md,
  },
  pointsCard: {
    marginTop: Spacing.md,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  pointsInfo: {
    flex: 1,
  },
  pointsValue: {
    ...Typography.h1,
    color: Colors.secondary,
    fontWeight: '700',
  },
  pointsLabel: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
  badgesCard: {
    marginBottom: Spacing.md,
  },
  badgesSubtitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.gray[700],
    marginBottom: Spacing.md,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  badgeItem: {
    alignItems: 'center',
    width: '30%',
  },
  badgeIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.secondary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  badgeIconLocked: {
    backgroundColor: Colors.gray[100],
  },
  badgeName: {
    ...Typography.caption,
    color: Colors.gray[900],
    textAlign: 'center',
    fontSize: 11,
  },
  badgeNameLocked: {
    color: Colors.gray[400],
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
    gap: Spacing.md,
  },
  settingText: {
    ...Typography.body,
    color: Colors.gray[900],
    flex: 1,
  },
  logoutItem: {
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    marginTop: Spacing.xs,
  },
  logoutText: {
    color: Colors.error,
    fontWeight: '600',
  },
});
