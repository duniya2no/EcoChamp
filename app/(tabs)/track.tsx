import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useStore } from '../../store/useStore';
import { Colors, Spacing, Typography } from '../../constants/Theme';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { ActivityCard } from '../../components/tracking/ActivityCard';
import { QuickAddButton } from '../../components/tracking/QuickAddButton';
import { ActivityType } from '../../constants/Constants';
import { Ionicons } from '@expo/vector-icons';

export default function TrackScreen() {
  const { activities, addActivity, removeActivity } = useStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<ActivityType | null>(null);
  const [amount, setAmount] = useState('');
  const [distance, setDistance] = useState('');

  const handleQuickAdd = async (type: ActivityType) => {
    // For quick adds, use default amount
    if (type === ActivityType.COMMUTE_BIKE || type === ActivityType.COMMUTE_WALK) {
      await addActivity({
        type,
        amount: 1, // Default to 1km for quick add
        verified: false,
      });
    } else {
      setSelectedType(type);
      setModalVisible(true);
    }
  };

  const handleSave = async () => {
    if (!selectedType) return;

    let activityAmount = 1;

    // For commute activities, use distance
    if (selectedType.includes('COMMUTE') && distance) {
      activityAmount = parseFloat(distance) || 0;
    } else if (amount) {
      activityAmount = parseFloat(amount) || 1;
    }

    if (activityAmount > 0) {
      await addActivity({
        type: selectedType,
        amount: activityAmount,
        verified: false,
      });
      setModalVisible(false);
      setAmount('');
      setDistance('');
      setSelectedType(null);
    }
  };

  const getActivityLabel = (type: ActivityType): string => {
    const labels: Record<ActivityType, string> = {
      [ActivityType.COMMUTE_CAR]: 'Car Commute',
      [ActivityType.COMMUTE_PUBLIC]: 'Public Transport',
      [ActivityType.COMMUTE_BIKE]: 'Bike',
      [ActivityType.COMMUTE_WALK]: 'Walk',
      [ActivityType.MEAL_VEGAN]: 'Vegan Meal',
      [ActivityType.MEAL_VEGETARIAN]: 'Vegetarian Meal',
      [ActivityType.MEAL_MEAT]: 'Meat Meal',
      [ActivityType.FLIGHT_SHORT]: 'Short Flight',
      [ActivityType.FLIGHT_MEDIUM]: 'Medium Flight',
      [ActivityType.FLIGHT_LONG]: 'Long Flight',
      [ActivityType.ELECTRICITY]: 'Electricity Usage',
      [ActivityType.GAS]: 'Gas Usage',
    };
    return labels[type] || 'Activity';
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        <Text style={styles.title}>Track Your Activities</Text>
        <Text style={styles.subtitle}>
          Log your daily activities to track your carbon footprint
        </Text>

        {/* Quick Add Buttons */}
        <View style={styles.quickAddSection}>
          <Text style={styles.sectionTitle}>Quick Add</Text>
          <View style={styles.quickAddGrid}>
            <QuickAddButton
              icon="car"
              label="Car"
              onPress={() => handleQuickAdd(ActivityType.COMMUTE_CAR)}
            />
            <QuickAddButton
              icon="bus"
              label="Public"
              onPress={() => handleQuickAdd(ActivityType.COMMUTE_PUBLIC)}
            />
            <QuickAddButton
              icon="bicycle"
              label="Bike"
              onPress={() => handleQuickAdd(ActivityType.COMMUTE_BIKE)}
            />
            <QuickAddButton
              icon="walk"
              label="Walk"
              onPress={() => handleQuickAdd(ActivityType.COMMUTE_WALK)}
            />
            <QuickAddButton
              icon="restaurant"
              label="Meal"
              onPress={() => handleQuickAdd(ActivityType.MEAL_VEGETARIAN)}
            />
            <QuickAddButton
              icon="airplane"
              label="Flight"
              onPress={() => handleQuickAdd(ActivityType.FLIGHT_SHORT)}
            />
          </View>
        </View>

        {/* Activities List */}
        <View style={styles.activitiesSection}>
          <Text style={styles.sectionTitle}>Today&apos;s Activities</Text>
          {activities.length > 0 ? (
            activities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onDelete={async () => await removeActivity(activity.id)}
              />
            ))
          ) : (
            <Card>
              <View style={styles.emptyState}>
                <Ionicons name="leaf-outline" size={48} color={Colors.gray[400]} />
                <Text style={styles.emptyText}>No activities logged today</Text>
                <Text style={styles.emptySubtext}>
                  Tap a quick add button above to get started
                </Text>
              </View>
            </Card>
          )}
        </View>
      </ScrollView>

      {/* Add Activity Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedType ? getActivityLabel(selectedType) : 'Add Activity'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors.gray[600]} />
              </TouchableOpacity>
            </View>

            {selectedType?.includes('COMMUTE') && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Distance (km)</Text>
                <TextInput
                  style={styles.input}
                  value={distance}
                  onChangeText={setDistance}
                  placeholder="Enter distance"
                  keyboardType="decimal-pad"
                />
              </View>
            )}

            {selectedType?.includes('MEAL') && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Number of Meals</Text>
                <TextInput
                  style={styles.input}
                  value={amount}
                  onChangeText={setAmount}
                  placeholder="Enter quantity"
                  keyboardType="number-pad"
                />
              </View>
            )}

            {(selectedType?.includes('FLIGHT') ||
              selectedType === ActivityType.ELECTRICITY ||
              selectedType === ActivityType.GAS) && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  {selectedType === ActivityType.ELECTRICITY
                    ? 'kWh'
                    : selectedType === ActivityType.GAS
                    ? 'Therms'
                    : 'Quantity'}
                </Text>
                <TextInput
                  style={styles.input}
                  value={amount}
                  onChangeText={setAmount}
                  placeholder="Enter amount"
                  keyboardType="decimal-pad"
                />
              </View>
            )}

            <Button title="Save Activity" onPress={handleSave} style={styles.saveButton} />
          </Card>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: Spacing.md,
  },
  title: {
    ...Typography.h1,
    color: Colors.gray[900],
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.gray[600],
    marginBottom: Spacing.lg,
  },
  quickAddSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    marginBottom: Spacing.md,
  },
  quickAddGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  activitiesSection: {
    marginBottom: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyText: {
    ...Typography.body,
    color: Colors.gray[700],
    marginTop: Spacing.md,
    fontWeight: '600',
  },
  emptySubtext: {
    ...Typography.caption,
    color: Colors.gray[500],
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: Spacing.lg,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    ...Typography.h2,
    color: Colors.gray[900],
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    ...Typography.body,
    color: Colors.gray[700],
    marginBottom: Spacing.sm,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 8,
    padding: Spacing.md,
    ...Typography.body,
    backgroundColor: Colors.white,
  },
  saveButton: {
    marginTop: Spacing.md,
  },
});
