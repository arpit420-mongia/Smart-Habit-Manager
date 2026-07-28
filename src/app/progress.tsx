import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useHabits } from "../context/HabitContext";
import { getTodayKey } from "../utils/date";

interface DayProgress {
  dateKey: string;
  dayLabel: string;
  dateLabel: string;
  completed: number;
  total: number;
  percentage: number;
}

function createLocalDateKey(date: Date): string {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(
    2,
    "0"
  );

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function ProgressScreen() {
  const { habits } = useHabits();

  const today = getTodayKey();

  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(today)
  ).length;

  const todayPercentage =
    habits.length === 0
      ? 0
      : Math.round(
          (completedToday / habits.length) * 100
        );

  const totalCompletions = habits.reduce(
    (total, habit) =>
      total + habit.completedDates.length,
    0
  );

  const mostConsistentHabit =
    habits.length === 0
      ? null
      : [...habits].sort(
          (firstHabit, secondHabit) =>
            secondHabit.completedDates.length -
            firstHabit.completedDates.length
        )[0];

  const lastSevenDays: DayProgress[] = Array.from(
    { length: 7 },
    (_, index) => {
      const date = new Date();

      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() - (6 - index));

      const dateKey = createLocalDateKey(date);

      const completed = habits.filter((habit) =>
        habit.completedDates.includes(dateKey)
      ).length;

      const percentage =
        habits.length === 0
          ? 0
          : Math.round(
              (completed / habits.length) * 100
            );

      return {
        dateKey,
        dayLabel: date.toLocaleDateString(undefined, {
          weekday: "short",
        }),
        dateLabel: date.toLocaleDateString(undefined, {
          day: "2-digit",
          month: "short",
        }),
        completed,
        total: habits.length,
        percentage,
      };
    }
  );

  const weeklyCompleted = lastSevenDays.reduce(
    (total, day) => total + day.completed,
    0
  );

  const possibleWeeklyCompletions =
    habits.length * lastSevenDays.length;

  const weeklyPercentage =
    possibleWeeklyCompletions === 0
      ? 0
      : Math.round(
          (weeklyCompleted /
            possibleWeeklyCompletions) *
            100
        );

  if (habits.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            No progress yet
          </Text>

          <Text style={styles.emptyText}>
            Create your first habit and complete it to see
            your progress statistics here.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Your Progress
        </Text>

        <Text style={styles.subtitle}>
          Review your recent activity and keep building
          consistency.
        </Text>

        <View style={styles.todayCard}>
          <View style={styles.todayHeader}>
            <View>
              <Text style={styles.todayLabel}>
                Today&apos;s completion
              </Text>

              <Text style={styles.todayDescription}>
                {completedToday} of {habits.length} habits
              </Text>
            </View>

            <Text style={styles.todayPercentage}>
              {todayPercentage}%
            </Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${todayPercentage}%`,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.statisticsRow}>
          <View style={styles.statisticCard}>
            <Text style={styles.statisticNumber}>
              {habits.length}
            </Text>

            <Text style={styles.statisticLabel}>
              Total habits
            </Text>
          </View>

          <View style={styles.statisticCard}>
            <Text style={styles.statisticNumber}>
              {totalCompletions}
            </Text>

            <Text style={styles.statisticLabel}>
              All completions
            </Text>
          </View>
        </View>

        <View style={styles.statisticsRow}>
          <View style={styles.statisticCard}>
            <Text style={styles.statisticNumber}>
              {weeklyCompleted}
            </Text>

            <Text style={styles.statisticLabel}>
              Last 7 days
            </Text>
          </View>

          <View style={styles.statisticCard}>
            <Text style={styles.statisticNumber}>
              {weeklyPercentage}%
            </Text>

            <Text style={styles.statisticLabel}>
              Weekly rate
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Last seven days
        </Text>

        <View style={styles.weekCard}>
          {lastSevenDays.map((day, index) => (
            <View
              key={day.dateKey}
              style={[
                styles.dayRow,
                index < lastSevenDays.length - 1 &&
                  styles.dayRowBorder,
              ]}
            >
              <View style={styles.dayInformation}>
                <Text style={styles.dayName}>
                  {day.dayLabel}
                </Text>

                <Text style={styles.dayDate}>
                  {day.dateLabel}
                </Text>
              </View>

              <View style={styles.dayProgressArea}>
                <View style={styles.smallProgressBackground}>
                  <View
                    style={[
                      styles.smallProgressFill,
                      {
                        width: `${day.percentage}%`,
                      },
                    ]}
                  />
                </View>

                <Text style={styles.dayResult}>
                  {day.completed}/{day.total}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>
          Most consistent habit
        </Text>

        <View style={styles.bestHabitCard}>
          <Text style={styles.bestHabitCategory}>
            {mostConsistentHabit?.category}
          </Text>

          <Text style={styles.bestHabitName}>
            {mostConsistentHabit?.name}
          </Text>

          <Text style={styles.bestHabitResult}>
            {mostConsistentHabit?.completedDates.length ??
              0}{" "}
            total completions
          </Text>

          <Text style={styles.bestHabitMessage}>
            Keep showing up each day. Consistent small
            actions create long-term results.
          </Text>
        </View>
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

  title: {
    color: "#111827",
    fontSize: 29,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 7,
    marginBottom: 20,
  },

  todayCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
  },

  todayHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  todayLabel: {
    color: "#111827",
    fontSize: 17,
    fontWeight: "700",
  },

  todayDescription: {
    color: "#6B7280",
    fontSize: 14,
    marginTop: 5,
  },

  todayPercentage: {
    color: "#5B5FEF",
    fontSize: 32,
    fontWeight: "bold",
  },

  progressBackground: {
    height: 11,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 18,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#5B5FEF",
    borderRadius: 10,
  },

  statisticsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },

  statisticCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 17,
  },

  statisticNumber: {
    color: "#5B5FEF",
    fontSize: 27,
    fontWeight: "bold",
  },

  statisticLabel: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 5,
  },

  sectionTitle: {
    color: "#111827",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 12,
  },

  weekCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 17,
  },

  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },

  dayRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  dayInformation: {
    width: 75,
  },

  dayName: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "700",
  },

  dayDate: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 3,
  },

  dayProgressArea: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  smallProgressBackground: {
    flex: 1,
    height: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
    overflow: "hidden",
  },

  smallProgressFill: {
    height: "100%",
    backgroundColor: "#16A34A",
    borderRadius: 8,
  },

  dayResult: {
    width: 45,
    color: "#4B5563",
    fontSize: 13,
    fontWeight: "600",
    textAlign: "right",
  },

  bestHabitCard: {
    backgroundColor: "#EEF2FF",
    borderRadius: 18,
    padding: 20,
  },

  bestHabitCategory: {
    color: "#6366F1",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
  },

  bestHabitName: {
    color: "#111827",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 7,
  },

  bestHabitResult: {
    color: "#4F46E5",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 7,
  },

  bestHabitMessage: {
    color: "#6B7280",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 12,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
  },

  emptyTitle: {
    color: "#111827",
    fontSize: 24,
    fontWeight: "bold",
  },

  emptyText: {
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 10,
  },
});