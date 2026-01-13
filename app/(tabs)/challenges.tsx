import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/ProgressBar';
import { useStore } from '../../store/useStore';
import { formatCarbon } from '../../utils/formatters';
import { Ionicons } from '@expo/vector-icons';

export default function ChallengesScreen() {
  const { challenges, loadChallenges } = useStore();
  
  React.useEffect(() => {
    loadChallenges();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sample challenges
  const sampleChallenges = [
    {
      id: '1',
      name: 'Green Week',
      description: 'Reduce your carbon footprint by 50kg this week',
      targetKgCO2: 50,
      progress: 25,
      participants: 124,
      endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      rewardPoints: 500,
    },
    {
      id: '2',
      name: 'Bike to Work',
      description: 'Bike to work for 5 days straight',
      targetKgCO2: 10,
      progress: 6,
      participants: 89,
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      rewardPoints: 200,
    },
    {
      id: '3',
      name: 'Meatless Monday',
      description: 'Go vegetarian for a week',
      targetKgCO2: 15,
      progress: 8,
      participants: 156,
      endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      rewardPoints: 300,
    },
  ];

  const activeChallenges = challenges.length > 0 ? challenges : sampleChallenges;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Challenges</Text>
        <Text style={styles.subtitle}>
          Join community challenges and compete with friends
        </Text>
      </View>

      {/* Leaderboard Preview */}
      <Card style={styles.leaderboardCard} variant="elevated">
        <View style={styles.leaderboardHeader}>
          <Ionicons name="trophy" size={24} color={Colors.secondary} />
          <Text style={styles.leaderboardTitle}>Neighborhood Leaderboard</Text>
        </View>
        <View style={styles.leaderboardList}>
          {[1, 2, 3].map((rank) => (
            <View key={rank} style={styles.leaderboardItem}>
              <View style={styles.rankContainer}>
                <Text style={styles.rank}>{rank}</Text>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {rank === 1 ? '👑' : rank === 2 ? '🥈' : '🥉'}
                  </Text>
                </View>
              </View>
              <View style={styles.leaderboardInfo}>
                <Text style={styles.leaderboardName}>User {rank}</Text>
                <Text style={styles.leaderboardPoints}>
                  {1000 - rank * 100} EcoPoints
                </Text>
              </View>
            </View>
          ))}
        </View>
        <Button
          title="View Full Leaderboard"
          onPress={() => {}}
          variant="outline"
          size="small"
          style={styles.leaderboardButton}
        />
      </Card>

      {/* Active Challenges */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Active Challenges</Text>
        {activeChallenges.map((challenge) => {
          // Calculate progress - use progress property if available, otherwise default to 0
          const progress = 'progress' in challenge ? (challenge as any).progress : 0;
          const progressPercent = (progress / challenge.targetKgCO2) * 100;
          // Handle participants - can be array (from store) or number (from samples)
          const participantCount = Array.isArray(challenge.participants) 
            ? challenge.participants.length 
            : (challenge as any).participants || 0;
          const daysLeft = Math.ceil(
            (challenge.endDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
          );

          return (
            <Card key={challenge.id} style={styles.challengeCard}>
              <View style={styles.challengeHeader}>
                <View style={styles.challengeIcon}>
                  <Ionicons name="flag" size={24} color={Colors.primary} />
                </View>
                <View style={styles.challengeInfo}>
                  <Text style={styles.challengeName}>{challenge.name}</Text>
                  <Text style={styles.challengeDescription}>
                    {challenge.description}
                  </Text>
                </View>
              </View>

              <View style={styles.challengeStats}>
                <View style={styles.statItem}>
                  <Ionicons name="people" size={16} color={Colors.gray[600]} />
                  <Text style={styles.statText}>
                    {participantCount} participants
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="time" size={16} color={Colors.gray[600]} />
                  <Text style={styles.statText}>{daysLeft} days left</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="trophy" size={16} color={Colors.secondary} />
                  <Text style={styles.statText}>
                    {challenge.rewardPoints} pts
                  </Text>
                </View>
              </View>

              <View style={styles.challengeProgress}>
                <ProgressBar
                  progress={progressPercent}
                  current={progress}
                  total={challenge.targetKgCO2}
                  label={`${formatCarbon(progress)} / ${formatCarbon(challenge.targetKgCO2)}`}
                />
              </View>

              <Button
                title="Join Challenge"
                onPress={() => {}}
                size="small"
                style={styles.joinButton}
              />
            </Card>
          );
        })}
      </View>

      {/* Create Challenge */}
      <Card style={styles.createChallengeCard}>
        <Ionicons name="add-circle" size={48} color={Colors.primary} />
        <Text style={styles.createChallengeTitle}>Create Your Own Challenge</Text>
        <Text style={styles.createChallengeText}>
          Invite friends and compete together
        </Text>
        <Button
          title="Create Challenge"
          onPress={() => {}}
          variant="outline"
          style={styles.createButton}
        />
      </Card>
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
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.h1,
    color: Colors.gray[900],
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.gray[600],
  },
  leaderboardCard: {
    marginBottom: Spacing.xl,
  },
  leaderboardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  leaderboardTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
  },
  leaderboardList: {
    marginBottom: Spacing.md,
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  rankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    width: 80,
  },
  rank: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.gray[600],
    width: 24,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.gray[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.gray[900],
  },
  leaderboardPoints: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
  leaderboardButton: {
    marginTop: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: Spacing.md,
  },
  challengeCard: {
    marginBottom: Spacing.md,
  },
  challengeHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  challengeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  challengeInfo: {
    flex: 1,
  },
  challengeName: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  challengeDescription: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
  challengeStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
  challengeProgress: {
    marginBottom: Spacing.md,
  },
  joinButton: {
    marginTop: Spacing.sm,
  },
  createChallengeCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  createChallengeTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  createChallengeText: {
    ...Typography.body,
    color: Colors.gray[600],
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  createButton: {
    marginTop: Spacing.sm,
  },
});
