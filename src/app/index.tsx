import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, type Href } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { AppThemeColors } from "../constants/theme";
import { useHabits } from "../context/HabitContext";
import { useAppTheme } from "../context/ThemeContext";
import type { Habit } from "../types/habit";
import { getTodayKey } from "../utils/date";

const SCREEN_WIDTH = Dimensions.get("window").width;
const IS_SMALL_SCREEN = SCREEN_WIDTH < 370;

const MOTIVATIONAL_QUOTES = [
  "Success grows from the small actions you repeat every day.",
  "Stay consistent today, and your future self will thank you.",
  "You do not need perfection. You only need consistency.",
  "Small progress is still progress. Keep moving forward.",
  "Your daily habits are building the life you want.",
  "A little effort every day creates remarkable results.",
  "Focus on showing up today. The results will follow.",
];

type CategoryName =
  | "Health"
  | "Study"
  | "Fitness"
  | "Sleep"
  | "Personal";

type CategoryIconName =
  | "water"
  | "school"
  | "run"
  | "weather-night"
  | "account-heart";

type WeekDay = {
  key: string;
  dayLabel: string;
  dateLabel: string;
  isToday: boolean;
};

const CATEGORY_ICONS: Record<CategoryName, CategoryIconName> = {
  Health: "water",
  Study: "school",
  Fitness: "run",
  Sleep: "weather-night",
  Personal: "account-heart",
};

function createLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createWeekDays(): WeekDay[] {
  const today = new Date();
  const currentDay = today.getDay();
  const mondayDifference = currentDay === 0 ? -6 : 1 - currentDay;

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);

    date.setDate(today.getDate() + mondayDifference + index);

    return {
      key: createLocalDateKey(date),
      dayLabel: date
        .toLocaleDateString("en-GB", {
          weekday: "short",
        })
        .slice(0, 2),
      dateLabel: String(date.getDate()),
      isToday:
        createLocalDateKey(date) === createLocalDateKey(today),
    };
  });
}

function getGreeting(): string {
  const currentHour = new Date().getHours();

  if (currentHour < 12) {
    return "Good morning";
  }

  if (currentHour < 18) {
    return "Good afternoon";
  }

  return "Good evening";
}

function getFormattedDate(): string {
  return new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function getMotivationalQuote(): string {
  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 0);

  const millisecondsSinceStart =
    today.getTime() - startOfYear.getTime();

  const dayOfYear = Math.floor(
    millisecondsSinceStart / 86_400_000
  );

  return MOTIVATIONAL_QUOTES[
    dayOfYear % MOTIVATIONAL_QUOTES.length
  ];
}

function getCategoryName(
  category: string | undefined
): CategoryName {
  const normalisedCategory = category
    ?.trim()
    .toLowerCase();

  switch (normalisedCategory) {
    case "health":
      return "Health";

    case "study":
      return "Study";

    case "fitness":
      return "Fitness";

    case "sleep":
      return "Sleep";

    default:
      return "Personal";
  }
}

function formatReminderTime(habit: Habit): string | null {
  if (
    typeof habit.reminderHour !== "number" ||
    typeof habit.reminderMinute !== "number"
  ) {
    return null;
  }

  const hour = String(habit.reminderHour).padStart(2, "0");
  const minute = String(habit.reminderMinute).padStart(
    2,
    "0"
  );

  return `${hour}:${minute}`;
}

export default function HomeScreen() {
  const {
    habits,
    isLoading,
    error,
    toggleHabit,
  } = useHabits();

  const { theme } = useAppTheme();
  const { colors, isDark } = theme;

  const styles = useMemo(
    () => createStyles(colors, isDark),
    [colors, isDark]
  );

  const todayKey = getTodayKey();

  const weekDays = useMemo(() => createWeekDays(), []);

  const [quoteIndex, setQuoteIndex] = useState(() => {
    const initialQuote = getMotivationalQuote();
    const initialIndex =
      MOTIVATIONAL_QUOTES.indexOf(initialQuote);

    return initialIndex >= 0 ? initialIndex : 0;
  });

  const motivationalQuote =
    MOTIVATIONAL_QUOTES[quoteIndex];

  const completedHabits = habits.filter((habit) =>
    habit.completedDates.includes(todayKey)
  ).length;

  const totalHabits = habits.length;

  const remainingHabits = Math.max(
    totalHabits - completedHabits,
    0
  );

  const progressPercentage =
    totalHabits === 0
      ? 0
      : Math.round(
          (completedHabits / totalHabits) * 100
        );

  const completionMessage =
    totalHabits === 0
      ? "Create your first habit"
      : completedHabits === totalHabits
        ? "All habits completed!"
        : `${remainingHabits} ${
            remainingHabits === 1 ? "habit" : "habits"
          } remaining`;

  function openAddHabit(): void {
    router.push("/add-habit" as Href);
  }

  function openProgress(): void {
    router.push("/progress" as Href);
  }

  function openSettings(): void {
    router.push("/settings" as Href);
  }

  function openProfile(): void {
    router.push("/profile" as Href);
  }

  function openNotifications(): void {
    router.push("/notifications" as Href);
  }

  function refreshMotivationalQuote(): void {
    setQuoteIndex((currentIndex) =>
      (currentIndex + 1) %
      MOTIVATIONAL_QUOTES.length
    );
  }

  function openHabit(habitId: string): void {
    router.push(`/habit/${habitId}` as Href);
  }

  async function handleToggleHabit(
    habitId: string
  ): Promise<void> {
    try {
      await toggleHabit(habitId);
    } catch {
      // Errors are already handled by HabitContext.
    }
  }

  if (isLoading) {
    return (
      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "bottom"]}
      >
        <StatusBar style={isDark ? "light" : "dark"} />

        <View style={styles.centeredState}>
          <View style={styles.loadingIconContainer}>
            <MaterialCommunityIcons
              name="chart-timeline-variant-shimmer"
              size={34}
              color={colors.primary}
            />
          </View>

          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={styles.loadingIndicator}
          />

          <Text style={styles.loadingTitle}>
            Loading your habits
          </Text>

          <Text style={styles.loadingText}>
            Preparing your daily progress...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top", "bottom"]}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <View style={styles.headerTextContainer}>
              <Text style={styles.greetingLabel}>
                {getGreeting()},
              </Text>

              <Text
                style={styles.greetingTitle}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.88}
              >
                Arpit 👋
              </Text>

              <Text style={styles.greetingSubtitle}>
                Let&apos;s build better habits today.
              </Text>

            </View>

            <View style={styles.headerActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Open notifications"
                onPress={openNotifications}
                style={({ pressed }) => [
                  styles.profileButton,
                  pressed && styles.pressed,
                ]}
              >
                <MaterialCommunityIcons
                  name="bell-outline"
                  size={22}
                  color={colors.textPrimary}
                />

                <View style={styles.notificationDot} />
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Open profile"
                onPress={openProfile}
                style={({ pressed }) => [
                  styles.profileButton,
                  pressed && styles.pressed,
                ]}
              >
                <MaterialCommunityIcons
                  name="account-outline"
                  size={23}
                  color={colors.textPrimary}
                />
              </Pressable>
            </View>
          </View>

          <LinearGradient
            colors={
              isDark
                ? [
                    colors.surface,
                    colors.primaryLight,
                    colors.surface,
                  ]
                : [
                    "#FFFFFF",
                    "#F1EDFF",
                    "#E8E2FF",
                  ]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.weekCard}
          >
            {weekDays.map((day) => (
              <View
                key={day.key}
                style={styles.weekDayColumn}
              >
                <Text
                  style={[
                    styles.weekDayLabel,
                    day.isToday &&
                      styles.selectedWeekDayLabel,
                  ]}
                >
                  {day.dayLabel}
                </Text>

                <View
                  style={[
                    styles.weekDateCircle,
                    day.isToday &&
                      styles.selectedWeekDateCircle,
                  ]}
                >
                  <Text
                    style={[
                      styles.weekDateText,
                      day.isToday &&
                        styles.selectedWeekDateText,
                    ]}
                  >
                    {day.dateLabel}
                  </Text>
                </View>

                <View
                  style={[
                    styles.weekDayIndicator,
                    day.isToday &&
                      styles.selectedWeekDayIndicator,
                  ]}
                />
              </View>
            ))}
          </LinearGradient>

          {error ? (
            <View style={styles.errorCard}>
              <View style={styles.errorIconContainer}>
                <MaterialCommunityIcons
                  name="alert-circle-outline"
                  size={23}
                  color={colors.danger}
                />
              </View>

              <View style={styles.errorTextContainer}>
                <Text style={styles.errorTitle}>
                  Something did not load correctly
                </Text>

                <Text style={styles.errorText}>
                  {error}
                </Text>
              </View>
            </View>
          ) : null}

          <View style={styles.motivationCard}>
            <View
              style={styles.motivationDecorationLarge}
            />

            <View
              style={styles.motivationDecorationSmall}
            />

            <View style={styles.motivationContent}>
              <View style={styles.motivationHeader}>
                <View style={styles.motivationHeaderLeft}>
                  <View
                    style={styles.motivationIconContainer}
                  >
                    <MaterialCommunityIcons
                      name="lightbulb-on-outline"
                      size={21}
                      color={colors.primary}
                    />
                  </View>

                  <Text style={styles.motivationLabel}>
                    DAILY MOTIVATION
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Show another motivational quote"
                  onPress={refreshMotivationalQuote}
                  style={({ pressed }) => [
                    styles.quoteRefreshButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <MaterialCommunityIcons
                    name="refresh"
                    size={20}
                    color={colors.primary}
                  />
                </Pressable>
              </View>

              <Text style={styles.motivationText}>
                “{motivationalQuote}”
              </Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Today’s progress
              </Text>

              <Text style={styles.sectionSubtitle}>
                Keep your momentum going
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="View detailed progress"
              onPress={openProgress}
              style={({ pressed }) => [
                styles.sectionActionButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.sectionActionText}>
                View details
              </Text>

              <MaterialCommunityIcons
                name="chevron-right"
                size={18}
                color={colors.primary}
              />
            </Pressable>
          </View>

          <View style={styles.progressCard}>
            <View style={styles.progressMainContent}>
              <View style={styles.circularProgressOuter}>
                <View
                  style={styles.circularProgressMiddle}
                >
                  <View
                    style={styles.circularProgressInner}
                  >
                    <Text
                      style={styles.progressPercentage}
                    >
                      {progressPercentage}%
                    </Text>

                    <Text
                      style={styles.progressCircleLabel}
                    >
                      DONE
                    </Text>
                  </View>
                </View>

                {progressPercentage > 0 ? (
                  <View style={styles.progressMarker}>
                    <View
                      style={styles.progressMarkerInner}
                    />
                  </View>
                ) : null}
              </View>

              <View style={styles.progressDetails}>
                <Text style={styles.progressMessage}>
                  {completionMessage}
                </Text>

                <Text
                  style={styles.progressDescription}
                >
                  {totalHabits === 0
                    ? "Start with one simple habit and build your routine."
                    : completedHabits === totalHabits
                      ? "Excellent work. You completed everything planned for today."
                      : "Complete your remaining habits to reach today’s goal."}
                </Text>

                <View style={styles.progressBarTrack}>
                  <View
                    style={[
                      styles.progressBarFill,
                      {
                        width: `${progressPercentage}%`,
                      },
                    ]}
                  />
                </View>

                <Text style={styles.progressCount}>
                  {completedHabits} of {totalHabits}{" "}
                  completed
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.statisticsRow}>
            <View style={styles.statisticCard}>
              <View
                style={styles.statisticIconPrimary}
              >
                <MaterialCommunityIcons
                  name="check-bold"
                  size={20}
                  color={colors.primary}
                />
              </View>

              <Text style={styles.statisticValue}>
                {completedHabits}
              </Text>

              <Text style={styles.statisticLabel}>
                Completed
              </Text>
            </View>

            <View style={styles.statisticCard}>
              <View
                style={styles.statisticIconSecondary}
              >
                <MaterialCommunityIcons
                  name="clock-outline"
                  size={20}
                  color={colors.warning}
                />
              </View>

              <Text style={styles.statisticValue}>
                {remainingHabits}
              </Text>

              <Text style={styles.statisticLabel}>
                Remaining
              </Text>
            </View>

            <View style={styles.statisticCard}>
              <View
                style={styles.statisticIconSuccess}
              >
                <MaterialCommunityIcons
                  name="fire"
                  size={20}
                  color={colors.success}
                />
              </View>

              <Text style={styles.statisticValue}>
                {progressPercentage}%
              </Text>

              <Text style={styles.statisticLabel}>
                Daily goal
              </Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Today’s habits
              </Text>

              <Text style={styles.sectionSubtitle}>
                {totalHabits === 0
                  ? "Your daily routine will appear here"
                  : `${totalHabits} ${
                      totalHabits === 1
                        ? "habit"
                        : "habits"
                    } planned`}
              </Text>
            </View>

            {totalHabits > 0 ? (
              <View style={styles.habitCountBadge}>
                <Text style={styles.habitCountText}>
                  {totalHabits}
                </Text>
              </View>
            ) : null}
          </View>

          {habits.length === 0 ? (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIllustration}>
                <View
                  style={styles.emptyIllustrationBack}
                >
                  <MaterialCommunityIcons
                    name="sprout-outline"
                    size={47}
                    color={colors.primary}
                  />
                </View>

                <View
                  style={styles.emptyIllustrationBadge}
                >
                  <MaterialCommunityIcons
                    name="plus"
                    size={16}
                    color={colors.surface}
                  />
                </View>
              </View>

              <Text style={styles.emptyTitle}>
                Create your first habit
              </Text>

              <Text style={styles.emptyText}>
                Start small, stay consistent and watch
                your daily progress grow.
              </Text>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Create a new habit"
                onPress={openAddHabit}
                style={({ pressed }) => [
                  styles.emptyButton,
                  pressed &&
                    styles.primaryButtonPressed,
                ]}
              >
                <MaterialCommunityIcons
                  name="plus"
                  size={20}
                  color={colors.surface}
                />

                <Text style={styles.emptyButtonText}>
                  Add new habit
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.habitList}>
              {habits.map((habit) => {
                const isCompleted =
                  habit.completedDates.includes(
                    todayKey
                  );

                const categoryName =
                  getCategoryName(habit.category);

                const categoryIcon =
                  CATEGORY_ICONS[categoryName];

                const reminderTime =
                  formatReminderTime(habit);

                return (
                  <Pressable
                    key={habit.id}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ${habit.name}`}
                    onPress={() =>
                      openHabit(habit.id)
                    }
                    style={({ pressed }) => [
                      styles.habitCard,
                      isCompleted &&
                        styles.completedHabitCard,
                      pressed &&
                        styles.habitCardPressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.categoryIconContainer,
                        isCompleted &&
                          styles.completedCategoryIconContainer,
                      ]}
                    >
                      <MaterialCommunityIcons
                        name={categoryIcon}
                        size={25}
                        color={
                          isCompleted
                            ? colors.success
                            : colors.primary
                        }
                      />
                    </View>

                    <View
                      style={styles.habitInformation}
                    >
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.habitTitle,
                          isCompleted &&
                            styles.completedHabitTitle,
                        ]}
                      >
                        {habit.name}
                      </Text>

                      <View
                        style={styles.habitMetadata}
                      >
                        <View
                          style={styles.categoryBadge}
                        >
                          <Text
                            style={
                              styles.categoryBadgeText
                            }
                          >
                            {categoryName}
                          </Text>
                        </View>

                        {reminderTime ? (
                          <>
                            <View
                              style={styles.metadataDot}
                            />

                            <MaterialCommunityIcons
                              name="clock-outline"
                              size={14}
                              color={
                                colors.textSecondary
                              }
                            />

                            <Text
                              style={
                                styles.habitDetails
                              }
                            >
                              {reminderTime}
                            </Text>
                          </>
                        ) : null}
                      </View>
                    </View>

                    <Pressable
                      accessibilityRole="checkbox"
                      accessibilityState={{
                        checked: isCompleted,
                      }}
                      accessibilityLabel={
                        isCompleted
                          ? `Mark ${habit.name} as incomplete`
                          : `Mark ${habit.name} as complete`
                      }
                      hitSlop={10}
                      onPress={(event) => {
                        event.stopPropagation();

                        void handleToggleHabit(
                          habit.id
                        );
                      }}
                      style={({ pressed }) => [
                        styles.completionButton,
                        isCompleted &&
                          styles.completedCompletionButton,
                        pressed &&
                          styles.completionButtonPressed,
                      ]}
                    >
                      {isCompleted ? (
                        <MaterialCommunityIcons
                          name="check"
                          size={22}
                          color={colors.surface}
                        />
                      ) : (
                        <View
                          style={styles.incompleteCircle}
                        />
                      )}
                    </Pressable>
                  </Pressable>
                );
              })}
            </View>
          )}
        </ScrollView>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add a new habit"
          onPress={openAddHabit}
          style={({ pressed }) => [
            styles.floatingButton,
            pressed &&
              styles.floatingButtonPressed,
          ]}
        >
          <MaterialCommunityIcons
            name="plus"
            size={30}
            color={colors.surface}
          />
        </Pressable>

        <View style={styles.bottomNavigation}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Home"
            style={({ pressed }) => [
              styles.bottomNavigationItem,
              pressed && styles.pressed,
            ]}
          >
            <View
              style={styles.activeNavigationIcon}
            >
              <MaterialCommunityIcons
                name="home-variant"
                size={23}
                color={colors.primary}
              />
            </View>

            <Text
              style={styles.activeNavigationText}
            >
              Home
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Progress"
            onPress={openProgress}
            style={({ pressed }) => [
              styles.bottomNavigationItem,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.navigationIcon}>
              <MaterialCommunityIcons
                name="chart-box-outline"
                size={23}
                color={colors.textSecondary}
              />
            </View>

            <Text style={styles.navigationText}>
              Progress
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Settings"
            onPress={openSettings}
            style={({ pressed }) => [
              styles.bottomNavigationItem,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.navigationIcon}>
              <MaterialCommunityIcons
                name="cog-outline"
                size={23}
                color={colors.textSecondary}
              />
            </View>

            <Text style={styles.navigationText}>
              Settings
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

function createStyles(
  colors: AppThemeColors,
  isDark: boolean
) {
  const cardShadow = {
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: isDark ? 3 : 7,
    },
    shadowOpacity: isDark ? 0.18 : 0.08,
    shadowRadius: isDark ? 7 : 14,
    elevation: isDark ? 2 : 4,
  };

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: "transparent",
    },

    screen: {
      flex: 1,
      backgroundColor: "transparent",
    },

    scrollContent: {
      paddingHorizontal: IS_SMALL_SCREEN ? 16 : 20,
      paddingTop: 14,
      paddingBottom: 148,
    },

    header: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      marginBottom: 20,
    },

    headerTextContainer: {
      flex: 1,
      minWidth: 0,
      paddingRight: 12,
    },

    greetingLabel: {
      color: colors.textSecondary,
      fontSize: IS_SMALL_SCREEN ? 15 : 16,
      fontWeight: "700",
      letterSpacing: 0.1,
      marginBottom: 2,
    },

    greetingTitle: {
      color: colors.textPrimary,
      fontSize: IS_SMALL_SCREEN ? 26 : 30,
      fontWeight: "900",
      letterSpacing: -0.9,
      lineHeight: IS_SMALL_SCREEN ? 31 : 35,
    },

    greetingSubtitle: {
      color: colors.textSecondary,
      fontSize: IS_SMALL_SCREEN ? 12 : 13,
      fontWeight: "500",
      marginTop: 3,
    },

    dateRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: 8,
    },

    currentDate: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: "500",
    },

    headerActions: {
      flexDirection: "row",
      alignItems: "center",
      gap: 9,
      paddingTop: 2,
    },

    profileButton: {
      position: "relative",
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: isDark ? 0.24 : 0.1,
      shadowRadius: 9,
      elevation: 4,
    },

    notificationDot: {
      position: "absolute",
      top: 8,
      right: 9,
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.danger,
      borderWidth: 1.5,
      borderColor: colors.surface,
    },

    weekCard: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderColor: isDark
        ? colors.border
        : "#DDD5FF",
      borderWidth: 1,
      borderRadius: 24,
      paddingHorizontal: IS_SMALL_SCREEN ? 8 : 12,
      paddingVertical: 14,
      marginBottom: 18,
      ...cardShadow,
    },

    weekDayColumn: {
      flex: 1,
      alignItems: "center",
    },

    weekDayLabel: {
      color: colors.textSecondary,
      fontSize: 11,
      fontWeight: "700",
      textTransform: "uppercase",
      marginBottom: 7,
    },

    selectedWeekDayLabel: {
      color: colors.primary,
    },

    weekDateCircle: {
      width: IS_SMALL_SCREEN ? 34 : 38,
      height: IS_SMALL_SCREEN ? 34 : 38,
      borderRadius: IS_SMALL_SCREEN ? 17 : 19,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceSecondary,
    },

    selectedWeekDateCircle: {
      backgroundColor: colors.primary,
    },

    weekDateText: {
      color: colors.textPrimary,
      fontSize: 14,
      fontWeight: "700",
    },

    selectedWeekDateText: {
      color: colors.surface,
    },

    weekDayIndicator: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: "transparent",
      marginTop: 7,
    },

    selectedWeekDayIndicator: {
      backgroundColor: colors.primary,
    },

    errorCard: {
      flexDirection: "row",
      alignItems: "flex-start",
      backgroundColor: colors.dangerLight,
      borderColor: colors.danger,
      borderWidth: 1,
      borderRadius: 18,
      padding: 14,
      marginBottom: 18,
    },

    errorIconContainer: {
      width: 38,
      height: 38,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
      marginRight: 11,
    },

    errorTextContainer: {
      flex: 1,
    },

    errorTitle: {
      color: colors.danger,
      fontSize: 14,
      fontWeight: "800",
      marginBottom: 3,
    },

    errorText: {
      color: colors.textSecondary,
      fontSize: 12,
      lineHeight: 18,
    },

    motivationCard: {
      position: "relative",
      overflow: "hidden",
      backgroundColor: colors.quoteMiddle,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 26,
      padding: 20,
      minHeight: 150,
      marginBottom: 26,
      ...cardShadow,
    },

    motivationDecorationLarge: {
      position: "absolute",
      width: 145,
      height: 145,
      borderRadius: 73,
      right: -48,
      top: -65,
      backgroundColor: colors.quoteEnd,
    },

    motivationDecorationSmall: {
      position: "absolute",
      width: 68,
      height: 68,
      borderRadius: 34,
      right: 54,
      bottom: -37,
      backgroundColor: colors.quoteStart,
    },

    motivationContent: {
      flex: 1,
      justifyContent: "center",
      zIndex: 1,
    },

    motivationHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 14,
    },

    motivationHeaderLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      minWidth: 0,
    },

    motivationIconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      marginRight: 11,
    },

    quoteRefreshButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      marginLeft: 10,
    },

    motivationLabel: {
      flexShrink: 1,
      color: colors.primary,
      fontSize: 12,
      fontWeight: "900",
      letterSpacing: 0.8,
    },

    motivationText: {
      color: colors.textPrimary,
      fontSize: IS_SMALL_SCREEN ? 17 : 18,
      fontWeight: "800",
      lineHeight: IS_SMALL_SCREEN ? 25 : 27,
      maxWidth: "96%",
    },

    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 14,
    },

    sectionTitle: {
      color: colors.textPrimary,
      fontSize: IS_SMALL_SCREEN ? 19 : 21,
      fontWeight: "800",
      letterSpacing: -0.35,
    },

    sectionSubtitle: {
      color: colors.textSecondary,
      fontSize: 12,
      fontWeight: "500",
      marginTop: 4,
    },

    sectionActionButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 7,
      paddingLeft: 10,
    },

    sectionActionText: {
      color: colors.primary,
      fontSize: 12,
      fontWeight: "700",
    },

    progressCard: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 26,
      padding: IS_SMALL_SCREEN ? 16 : 19,
      marginBottom: 14,
      ...cardShadow,
    },

    progressMainContent: {
      flexDirection: "row",
      alignItems: "center",
    },

    circularProgressOuter: {
      position: "relative",
      width: IS_SMALL_SCREEN ? 102 : 116,
      height: IS_SMALL_SCREEN ? 102 : 116,
      borderRadius: IS_SMALL_SCREEN ? 51 : 58,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
      marginRight: IS_SMALL_SCREEN ? 15 : 20,
    },

    circularProgressMiddle: {
      width: IS_SMALL_SCREEN ? 86 : 98,
      height: IS_SMALL_SCREEN ? 86 : 98,
      borderRadius: IS_SMALL_SCREEN ? 43 : 49,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
    },

    circularProgressInner: {
      width: IS_SMALL_SCREEN ? 72 : 82,
      height: IS_SMALL_SCREEN ? 72 : 82,
      borderRadius: IS_SMALL_SCREEN ? 36 : 41,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
    },

    progressPercentage: {
      color: colors.textPrimary,
      fontSize: IS_SMALL_SCREEN ? 21 : 24,
      fontWeight: "900",
      letterSpacing: -0.7,
    },

    progressCircleLabel: {
      color: colors.textSecondary,
      fontSize: 9,
      fontWeight: "800",
      letterSpacing: 1,
      marginTop: 1,
    },

    progressMarker: {
      position: "absolute",
      width: 18,
      height: 18,
      borderRadius: 9,
      top: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.primary,
    },

    progressMarkerInner: {
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: colors.primary,
    },

    progressDetails: {
      flex: 1,
    },

    progressMessage: {
      color: colors.textPrimary,
      fontSize: IS_SMALL_SCREEN ? 15 : 17,
      fontWeight: "800",
      lineHeight: 21,
    },

    progressDescription: {
      color: colors.textSecondary,
      fontSize: IS_SMALL_SCREEN ? 11 : 12,
      lineHeight: 18,
      marginTop: 5,
    },

    progressBarTrack: {
      height: 8,
      overflow: "hidden",
      backgroundColor: colors.surfaceSecondary,
      borderRadius: 4,
      marginTop: 13,
    },

    progressBarFill: {
      height: "100%",
      minWidth: 0,
      backgroundColor: colors.primary,
      borderRadius: 4,
    },

    progressCount: {
      color: colors.textSecondary,
      fontSize: 10,
      fontWeight: "600",
      marginTop: 7,
    },

    statisticsRow: {
      flexDirection: "row",
      gap: IS_SMALL_SCREEN ? 8 : 10,
      marginBottom: 28,
    },

    statisticCard: {
      flex: 1,
      minHeight: 120,
      alignItems: "flex-start",
      justifyContent: "center",
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 20,
      padding: IS_SMALL_SCREEN ? 11 : 13,
      ...cardShadow,
    },

    statisticIconPrimary: {
      width: 34,
      height: 34,
      borderRadius: 11,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      marginBottom: 10,
    },

    statisticIconSecondary: {
      width: 34,
      height: 34,
      borderRadius: 11,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.warningLight,
      marginBottom: 10,
    },

    statisticIconSuccess: {
      width: 34,
      height: 34,
      borderRadius: 11,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.successLight,
      marginBottom: 10,
    },

    statisticValue: {
      color: colors.textPrimary,
      fontSize: IS_SMALL_SCREEN ? 19 : 21,
      fontWeight: "900",
      letterSpacing: -0.4,
    },

    statisticLabel: {
      color: colors.textSecondary,
      fontSize: IS_SMALL_SCREEN ? 10 : 11,
      fontWeight: "600",
      marginTop: 2,
    },

    habitCountBadge: {
      minWidth: 30,
      height: 30,
      paddingHorizontal: 9,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      borderWidth: 1,
      borderColor: colors.border,
    },

    habitCountText: {
      color: colors.primary,
      fontSize: 13,
      fontWeight: "800",
    },

    habitList: {
      gap: 12,
    },

    habitCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 22,
      padding: 14,
      minHeight: 82,
      ...cardShadow,
    },

    completedHabitCard: {
      backgroundColor: colors.successLight,
      borderColor: colors.success,
    },

    habitCardPressed: {
      opacity: 0.82,
      transform: [{ scale: 0.992 }],
    },

    categoryIconContainer: {
      width: 50,
      height: 50,
      borderRadius: 17,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      borderWidth: 1,
      borderColor: colors.border,
      marginRight: 13,
    },

    completedCategoryIconContainer: {
      backgroundColor: colors.surface,
      borderColor: colors.success,
    },

    habitInformation: {
      flex: 1,
      paddingRight: 10,
    },

    habitTitle: {
      color: colors.textPrimary,
      fontSize: 16,
      fontWeight: "800",
      marginBottom: 7,
    },

    completedHabitTitle: {
      color: colors.textSecondary,
      textDecorationLine: "line-through",
    },

    habitMetadata: {
      flexDirection: "row",
      alignItems: "center",
      flexWrap: "wrap",
    },

    categoryBadge: {
      backgroundColor: colors.surfaceSecondary,
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 4,
    },

    categoryBadgeText: {
      color: colors.textSecondary,
      fontSize: 10,
      fontWeight: "700",
    },

    metadataDot: {
      width: 3,
      height: 3,
      borderRadius: 2,
      backgroundColor: colors.textMuted,
      marginHorizontal: 7,
    },

    habitDetails: {
      color: colors.textSecondary,
      fontSize: 11,
      fontWeight: "600",
      marginLeft: 4,
    },

    completionButton: {
      width: 42,
      height: 42,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surfaceSecondary,
      borderWidth: 1,
      borderColor: colors.border,
    },

    completedCompletionButton: {
      backgroundColor: colors.success,
      borderColor: colors.success,
    },

    completionButtonPressed: {
      opacity: 0.68,
      transform: [{ scale: 0.94 }],
    },

    incompleteCircle: {
      width: 19,
      height: 19,
      borderRadius: 10,
      borderWidth: 2,
      borderColor: colors.textMuted,
    },

    emptyCard: {
      alignItems: "center",
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 26,
      paddingHorizontal: 24,
      paddingVertical: 30,
      ...cardShadow,
    },

    emptyIllustration: {
      position: "relative",
      marginBottom: 17,
    },

    emptyIllustrationBack: {
      width: 92,
      height: 92,
      borderRadius: 30,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      borderWidth: 1,
      borderColor: colors.border,
      transform: [{ rotate: "-4deg" }],
    },

    emptyIllustrationBadge: {
      position: "absolute",
      right: -5,
      bottom: -5,
      width: 30,
      height: 30,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
      borderWidth: 3,
      borderColor: colors.surface,
    },

    emptyTitle: {
      color: colors.textPrimary,
      fontSize: 19,
      fontWeight: "800",
      marginBottom: 7,
    },

    emptyText: {
      maxWidth: 285,
      color: colors.textSecondary,
      textAlign: "center",
      fontSize: 13,
      lineHeight: 20,
      marginBottom: 19,
    },

    emptyButton: {
      minHeight: 48,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      backgroundColor: colors.primary,
      borderRadius: 15,
      paddingHorizontal: 20,
      paddingVertical: 12,
    },

    emptyButtonText: {
      color: colors.surface,
      fontSize: 14,
      fontWeight: "800",
    },

    primaryButtonPressed: {
      opacity: 0.82,
      transform: [{ scale: 0.98 }],
    },

    floatingButton: {
      position: "absolute",
      right: IS_SMALL_SCREEN ? 18 : 22,
      bottom: 91,
      width: 60,
      height: 60,
      borderRadius: 30,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
      borderWidth: 4,
      borderColor: colors.background,
      shadowColor: colors.primary,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: isDark ? 0.45 : 0.3,
      shadowRadius: 12,
      elevation: 10,
      zIndex: 20,
    },

    floatingButtonPressed: {
      opacity: 0.85,
      transform: [{ scale: 0.94 }],
    },

    bottomNavigation: {
      position: "absolute",
      left: IS_SMALL_SCREEN ? 12 : 16,
      right: IS_SMALL_SCREEN ? 12 : 16,
      bottom: Platform.OS === "ios" ? 10 : 12,
      height: 72,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-around",
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 25,
      paddingHorizontal: 10,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: -4,
      },
      shadowOpacity: isDark ? 0.22 : 0.09,
      shadowRadius: 13,
      elevation: 10,
      zIndex: 10,
    },

    bottomNavigationItem: {
      flex: 1,
      height: 60,
      alignItems: "center",
      justifyContent: "center",
    },

    activeNavigationIcon: {
      minWidth: 42,
      height: 29,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      marginBottom: 2,
    },

    navigationIcon: {
      minWidth: 42,
      height: 29,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 2,
    },

    activeNavigationText: {
      color: colors.primary,
      fontSize: 10,
      fontWeight: "800",
    },

    navigationText: {
      color: colors.textSecondary,
      fontSize: 10,
      fontWeight: "600",
    },

    centeredState: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 30,
      backgroundColor: colors.background,
    },

    loadingIconContainer: {
      width: 76,
      height: 76,
      borderRadius: 25,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      borderWidth: 1,
      borderColor: colors.border,
    },

    loadingIndicator: {
      marginTop: 22,
    },

    loadingTitle: {
      color: colors.textPrimary,
      fontSize: 18,
      fontWeight: "800",
      marginTop: 17,
    },

    loadingText: {
      color: colors.textSecondary,
      fontSize: 13,
      textAlign: "center",
      marginTop: 6,
    },

    pressed: {
      opacity: 0.65,
    },
  });
}