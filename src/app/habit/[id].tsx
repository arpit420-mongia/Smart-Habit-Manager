import { router, useLocalSearchParams } from "expo-router";
import {
    Alert,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useHabits } from "../../context/HabitContext";
import {
    formatReminderTime,
    getTodayKey,
} from "../../utils/date";

export default function HabitDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const {
    habits,
    deleteHabit,
    toggleHabit,
  } = useHabits();

  const habit = habits.find(
    (currentHabit) => currentHabit.id === id
  );

  const today = getTodayKey();

  if (!habit) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundTitle}>
            Habit not found
          </Text>

          <Text style={styles.notFoundText}>
            This habit may have been deleted or could not be
            loaded.
          </Text>

          <Pressable
            style={styles.backButton}
            onPress={() => router.replace("/")}
          >
            <Text style={styles.backButtonText}>
              Return to Home
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const habitId = habit.id;
  const habitName = habit.name;

  const isCompletedToday =
    habit.completedDates.includes(today);

  const completionCount = habit.completedDates.length;

  const reminderText = formatReminderTime(
    habit.reminderHour,
    habit.reminderMinute
  );

  const createdDate = new Date(
    habit.createdAt
  ).toLocaleDateString();

  function handleToggleCompletion(): void {
    toggleHabit(habitId);
  }

  function handleDelete(): void {
    Alert.alert(
      "Delete habit",
      `Are you sure you want to delete "${habitName}"?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteHabit(habitId);
            router.replace("/");
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerCard}>
          <Text style={styles.category}>
            {habit.category}
          </Text>

          <Text style={styles.habitName}>
            {habit.name}
          </Text>

          <View
            style={[
              styles.statusBadge,
              isCompletedToday
                ? styles.completedBadge
                : styles.pendingBadge,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isCompletedToday
                  ? styles.completedStatusText
                  : styles.pendingStatusText,
              ]}
            >
              {isCompletedToday
                ? "Completed today"
                : "Pending today"}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Habit information
        </Text>

        <View style={styles.informationCard}>
          <View style={styles.informationRow}>
            <Text style={styles.informationLabel}>
              Category
            </Text>

            <Text style={styles.informationValue}>
              {habit.category}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.informationRow}>
            <Text style={styles.informationLabel}>
              Daily reminder
            </Text>

            <Text style={styles.informationValue}>
              {reminderText}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.informationRow}>
            <Text style={styles.informationLabel}>
              Created
            </Text>

            <Text style={styles.informationValue}>
              {createdDate}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Progress
        </Text>

        <View style={styles.progressCard}>
          <Text style={styles.progressNumber}>
            {completionCount}
          </Text>

          <Text style={styles.progressLabel}>
            {completionCount === 1
              ? "day completed"
              : "days completed"}
          </Text>

          <Text style={styles.progressDescription}>
            Keep completing this habit every day to build a
            stronger routine.
          </Text>
        </View>

        <Pressable
          style={[
            styles.completeButton,
            isCompletedToday && styles.undoButton,
          ]}
          onPress={handleToggleCompletion}
        >
          <Text style={styles.completeButtonText}>
            {isCompletedToday
              ? "Undo Today's Completion"
              : "Mark as Completed Today"}
          </Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={handleDelete}
        >
          <Text style={styles.deleteButtonText}>
            Delete Habit
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 22,
    marginBottom: 26,
  },

  category: {
    color: "#5B5FEF",
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
  },

  habitName: {
    color: "#111827",
    fontSize: 29,
    fontWeight: "bold",
    marginTop: 8,
  },

  statusBadge: {
    alignSelf: "flex-start",
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginTop: 18,
  },

  completedBadge: {
    backgroundColor: "#DCFCE7",
  },

  pendingBadge: {
    backgroundColor: "#FEF3C7",
  },

  statusText: {
    fontSize: 14,
    fontWeight: "700",
  },

  completedStatusText: {
    color: "#15803D",
  },

  pendingStatusText: {
    color: "#B45309",
  },

  sectionTitle: {
    color: "#111827",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  informationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 18,
    marginBottom: 26,
  },

  informationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 17,
  },

  informationLabel: {
    color: "#6B7280",
    fontSize: 15,
  },

  informationValue: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "right",
    maxWidth: "55%",
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
  },

  progressCard: {
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    padding: 22,
    marginBottom: 20,
  },

  progressNumber: {
    color: "#5B5FEF",
    fontSize: 42,
    fontWeight: "bold",
  },

  progressLabel: {
    color: "#374151",
    fontSize: 17,
    fontWeight: "600",
    marginTop: 2,
  },

  progressDescription: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },

  completeButton: {
    backgroundColor: "#16A34A",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },

  undoButton: {
    backgroundColor: "#6B7280",
  },

  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  deleteButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FCA5A5",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 12,
  },

  deleteButtonText: {
    color: "#DC2626",
    fontSize: 16,
    fontWeight: "700",
  },

  notFoundContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  notFoundTitle: {
    color: "#111827",
    fontSize: 24,
    fontWeight: "bold",
  },

  notFoundText: {
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 10,
  },

  backButton: {
    backgroundColor: "#5B5FEF",
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 14,
    marginTop: 22,
  },

  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});