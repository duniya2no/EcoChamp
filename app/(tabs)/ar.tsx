import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { Card } from '../../components/common/Card';
import { useStore } from '../../store/useStore';
import { formatCarbon } from '../../utils/formatters';
import { getCarbonEquivalents } from '../../utils/carbonCalculator';
import { Ionicons } from '@expo/vector-icons';
const { width } = Dimensions.get('window');

export default function ARScreen() {
  const { dailyCarbon, user } = useStore();


  const equivalents = getCarbonEquivalents(dailyCarbon);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>AR Visualization</Text>
        <Text style={styles.subtitle}>
          Visualize your carbon impact in the real world
        </Text>
      </View>

      {/* Carbon Shadow Visualization */}
      <Card style={styles.visualizationCard} variant="elevated">
        <Text style={styles.visualizationTitle}>Your Carbon Shadow</Text>
        <View style={styles.carbonShadowContainer}>
          <View
            style={[
              styles.carbonShadow,
              {
                width: Math.min(width - 80, 200 + dailyCarbon * 10),
                height: Math.min(width - 80, 200 + dailyCarbon * 10),
                opacity: Math.min(0.8, 0.3 + dailyCarbon / 100),
              },
            ]}
          />
          <View style={styles.centerContent}>
            <Ionicons name="leaf" size={64} color={Colors.success} />
            <Text style={styles.carbonValue}>{formatCarbon(dailyCarbon)}</Text>
            <Text style={styles.carbonLabel}>CO₂ Today</Text>
          </View>
        </View>
        <Text style={styles.visualizationDescription}>
          The larger the shadow, the higher your carbon footprint. Aim to keep it small!
        </Text>
      </Card>

      {/* Tree Equivalent */}
      <Card style={styles.equivalentCard}>
        <View style={styles.equivalentHeader}>
          <Ionicons name="leaf-outline" size={32} color={Colors.success} />
          <View style={styles.equivalentInfo}>
            <Text style={styles.equivalentTitle}>Tree Equivalent</Text>
            <Text style={styles.equivalentValue}>
              {equivalents.treesPlanted} trees
            </Text>
            <Text style={styles.equivalentDescription}>
              This is how many trees would be needed to offset today&apos;s carbon
            </Text>
          </View>
        </View>
        <View style={styles.treeVisualization}>
          {Array.from({ length: Math.min(10, equivalents.treesPlanted) }).map(
            (_, i) => (
              <Ionicons
                key={i}
                name="leaf"
                size={32}
                color={Colors.success}
                style={styles.treeIcon}
              />
            )
          )}
          {equivalents.treesPlanted > 10 && (
            <Text style={styles.moreTrees}>
              +{equivalents.treesPlanted - 10} more
            </Text>
          )}
        </View>
      </Card>

      {/* Car Miles Equivalent */}
      <Card style={styles.equivalentCard}>
        <View style={styles.equivalentHeader}>
          <Ionicons name="car-outline" size={32} color={Colors.error} />
          <View style={styles.equivalentInfo}>
            <Text style={styles.equivalentTitle}>Miles Driven</Text>
            <Text style={styles.equivalentValue}>
              {equivalents.milesDriven} miles
            </Text>
            <Text style={styles.equivalentDescription}>
              Equivalent to driving this many miles in an average car
            </Text>
          </View>
        </View>
        <View style={styles.carVisualization}>
          <View style={styles.road}>
            <Ionicons name="car" size={48} color={Colors.primary} />
            <View
              style={[
                styles.mileMarker,
                {
                  width: `${Math.min(100, (parseFloat(equivalents.milesDriven) / 50) * 100)}%`,
                },
              ]}
            />
          </View>
        </View>
      </Card>

      {/* Tips for Improvement */}
      <Card style={styles.tipsCard}>
        <Text style={styles.tipsTitle}>Reduce Your Shadow</Text>
        <View style={styles.tip}>
          <Ionicons name="bicycle" size={24} color={Colors.primary} />
          <Text style={styles.tipText}>
            Bike or walk instead of driving for short trips
          </Text>
        </View>
        <View style={styles.tip}>
          <Ionicons name="restaurant" size={24} color={Colors.success} />
          <Text style={styles.tipText}>
            Choose plant-based meals when possible
          </Text>
        </View>
        <View style={styles.tip}>
          <Ionicons name="bulb" size={24} color={Colors.secondary} />
          <Text style={styles.tipText}>
            Turn off lights and electronics when not in use
          </Text>
        </View>
        <View style={styles.tip}>
          <Ionicons name="bus" size={24} color={Colors.accent} />
          <Text style={styles.tipText}>
            Use public transportation for daily commutes
          </Text>
        </View>
      </Card>

      {/* Coming Soon - Full AR */}
      <Card style={styles.comingSoonCard}>
        <Ionicons name="cube-outline" size={48} color={Colors.primary} />
        <Text style={styles.comingSoonTitle}>Full AR Coming Soon!</Text>
        <Text style={styles.comingSoonText}>
          Point your camera at your surroundings to see a real-time 3D visualization of your carbon impact in augmented reality.
        </Text>
        {user && user.level < 4 && (
          <Text style={styles.levelRequirement}>
            Unlock at Level 4 (Green Guardian)
          </Text>
        )}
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
  visualizationCard: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
    padding: Spacing.lg,
  },
  visualizationTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: Spacing.md,
  },
  carbonShadowContainer: {
    width: width - 80,
    height: width - 80,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.lg,
    position: 'relative',
  },
  carbonShadow: {
    position: 'absolute',
    borderRadius: (width - 80) / 2,
    backgroundColor: Colors.error + '40',
    borderWidth: 4,
    borderColor: Colors.error + '60',
  },
  centerContent: {
    alignItems: 'center',
    zIndex: 1,
  },
  carbonValue: {
    ...Typography.h1,
    color: Colors.gray[900],
    fontWeight: '700',
    marginTop: Spacing.sm,
  },
  carbonLabel: {
    ...Typography.caption,
    color: Colors.gray[600],
    marginTop: 4,
  },
  visualizationDescription: {
    ...Typography.body,
    color: Colors.gray[700],
    textAlign: 'center',
    marginTop: Spacing.md,
  },
  equivalentCard: {
    marginBottom: Spacing.lg,
  },
  equivalentHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  equivalentInfo: {
    flex: 1,
  },
  equivalentTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: 4,
  },
  equivalentValue: {
    ...Typography.h2,
    color: Colors.primary,
    fontWeight: '700',
    marginBottom: 4,
  },
  equivalentDescription: {
    ...Typography.caption,
    color: Colors.gray[600],
  },
  treeVisualization: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
  },
  treeIcon: {
    margin: 4,
  },
  moreTrees: {
    ...Typography.body,
    color: Colors.gray[600],
    marginLeft: Spacing.sm,
  },
  carVisualization: {
    marginTop: Spacing.md,
  },
  road: {
    height: 60,
    backgroundColor: Colors.gray[300],
    borderRadius: 8,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.md,
    overflow: 'hidden',
  },
  mileMarker: {
    position: 'absolute',
    height: '100%',
    backgroundColor: Colors.primary + '30',
    left: 0,
  },
  tipsCard: {
    marginBottom: Spacing.lg,
  },
  tipsTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: Spacing.md,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  tipText: {
    ...Typography.body,
    color: Colors.gray[700],
    flex: 1,
  },
  comingSoonCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  comingSoonTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  comingSoonText: {
    ...Typography.body,
    color: Colors.gray[600],
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  levelRequirement: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
});
