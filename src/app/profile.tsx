import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import {
    ActivityIndicator,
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
import { getTodayKey } from "../utils/date";

export default function ProfileScreen() {
  const { habits, isLoading } = useHabits();
  const { theme } = useAppTheme();

  const { colors, isDark } = theme;

  const styles = useMemo(
    () => createStyles(colors, isDark),
    [colors, isDark]
  );

  const todayKey = getTodayKey();

  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(todayKey)
  ).length;

  const completionPercentage =
    habits.length === 0
      ? 0
      : Math.round(
          (completedToday / habits.length) * 100
        );

  function goBack(): void {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/");
  }

  function openProgress(): void {
    router.push("/progress");
  }

  function openSettings(): void {
    router.push("/settings");
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />

          <Text style={styles.loadingText}>
            Loading profile...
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
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={goBack}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && styles.pressed,
          ]}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={24}
            color={colors.textPrimary}
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Profile
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open settings"
          onPress={openSettings}
          style={({ pressed }) => [
            styles.headerButton,
            pressed && styles.pressed,
          ]}
        >
          <MaterialCommunityIcons
            name="cog-outline"
            size={23}
            color={colors.textPrimary}
          />
        </Pressable>
      </View>

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.profileDecorationOne} />
          <View style={styles.profileDecorationTwo} />

          <View style={styles.avatarOuter}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                A
              </Text>
            </View>

            <View style={styles.activeIndicator} />
          </View>

          <Text style={styles.profileName}>
            Arpit
          </Text>

          <Text style={styles.profileSubtitle}>
            Smart Habit Manager user
          </Text>

          <View style={styles.levelBadge}>
            <MaterialCommunityIcons
              name="star-four-points"
              size={15}
              color={colors.primary}
            />

            <Text style={styles.levelBadgeText}>
              Habit Builder
            </Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>
          TODAY'S OVERVIEW
        </Text>

        <View style={styles.statisticsRow}>
          <View style={styles.statisticCard}>
            <View
              style={[
                styles.statisticIcon,
                {
                  backgroundColor:
                    colors.primaryLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="format-list-checks"
                size={24}
                color={colors.primary}
              />
            </View>

            <Text style={styles.statisticValue}>
              {habits.length}
            </Text>

            <Text style={styles.statisticLabel}>
              Total habits
            </Text>
          </View>

          <View style={styles.statisticCard}>
            <View
              style={[
                styles.statisticIcon,
                {
                  backgroundColor:
                    colors.successLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="check-circle-outline"
                size={24}
                color={colors.success}
              />
            </View>

            <Text style={styles.statisticValue}>
              {completedToday}
            </Text>

            <Text style={styles.statisticLabel}>
              Completed
            </Text>
          </View>

          <View style={styles.statisticCard}>
            <View
              style={[
                styles.statisticIcon,
                {
                  backgroundColor:
                    colors.warningLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="chart-donut"
                size={24}
                color={colors.warning}
              />
            </View>

            <Text style={styles.statisticValue}>
              {completionPercentage}%
            </Text>

            <Text style={styles.statisticLabel}>
              Progress
            </Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.progressTitle}>
                Daily completion
              </Text>

              <Text style={styles.progressDescription}>
                Your progress for today
              </Text>
            </View>

            <View style={styles.progressPercentageBadge}>
              <Text style={styles.progressPercentageText}>
                {completionPercentage}%
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${completionPercentage}%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressFooter}>
            {completedToday} of {habits.length} habits completed
          </Text>
        </View>

        <Text style={styles.sectionLabel}>
          PROFILE
        </Text>

        <View style={styles.menuCard}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="View progress"
            onPress={openProgress}
            style={({ pressed }) => [
              styles.menuRow,
              pressed && styles.menuRowPressed,
            ]}
          >
            <View
              style={[
                styles.menuIcon,
                {
                  backgroundColor:
                    colors.infoLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="chart-line"
                size={23}
                color={colors.info}
              />
            </View>

            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>
                My Progress
              </Text>

              <Text style={styles.menuDescription}>
                View completion history and statistics
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color={colors.textMuted}
            />
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open settings"
            onPress={openSettings}
            style={({ pressed }) => [
              styles.menuRow,
              pressed && styles.menuRowPressed,
            ]}
          >
            <View
              style={[
                styles.menuIcon,
                {
                  backgroundColor:
                    colors.primaryLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="tune-variant"
                size={23}
                color={colors.primary}
              />
            </View>

            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>
                App Preferences
              </Text>

              <Text style={styles.menuDescription}>
                Manage appearance and app settings
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color={colors.textMuted}
            />
          </Pressable>
        </View>

        <Text style={styles.sectionLabel}>
          ACHIEVEMENT
        </Text>

        <View style={styles.achievementCard}>
          <View style={styles.achievementIcon}>
            <MaterialCommunityIcons
              name="trophy-outline"
              size={30}
              color={colors.warning}
            />
          </View>

          <View style={styles.achievementContent}>
            <Text style={styles.achievementTitle}>
              Consistency starts here
            </Text>

            <Text style={styles.achievementDescription}>
              Keep completing your habits each day to
              build stronger routines.
            </Text>
          </View>
        </View>

        <Text style={styles.footerText}>
          Small habits create meaningful change.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(
  colors: AppThemeColors,
  isDark: boolean
) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },

    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },

    header: {
      height: 62,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
      backgroundColor: colors.background,
    },

    headerButton: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    headerTitle: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    content: {
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 40,
    },

    profileCard: {
      position: "relative",
      overflow: "hidden",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 28,
      paddingBottom: 24,
      borderRadius: 26,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 6,
      },
      shadowOpacity: isDark ? 0.2 : 0.08,
      shadowRadius: 14,
      elevation: 4,
    },

    profileDecorationOne: {
      position: "absolute",
      width: 150,
      height: 150,
      borderRadius: 75,
      top: -95,
      right: -45,
      backgroundColor: colors.quoteEnd,
    },

    profileDecorationTwo: {
      position: "absolute",
      width: 90,
      height: 90,
      borderRadius: 45,
      bottom: -55,
      left: -25,
      backgroundColor: colors.primaryLight,
    },

    avatarOuter: {
      position: "relative",
      marginBottom: 14,
    },

    avatar: {
      width: 92,
      height: 92,
      borderRadius: 32,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
      borderWidth: 5,
      borderColor: colors.primaryLight,
    },

    avatarText: {
      fontSize: 38,
      fontWeight: "900",
      color: "#FFFFFF",
    },

    activeIndicator: {
      position: "absolute",
      right: -1,
      bottom: 4,
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: colors.success,
      borderWidth: 3,
      borderColor: colors.surface,
    },

    profileName: {
      fontSize: 24,
      fontWeight: "900",
      color: colors.textPrimary,
    },

    profileSubtitle: {
      marginTop: 5,
      fontSize: 13,
      color: colors.textSecondary,
    },

    levelBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: 14,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 12,
      backgroundColor: colors.primaryLight,
    },

    levelBadgeText: {
      fontSize: 12,
      fontWeight: "800",
      color: colors.primary,
    },

    sectionLabel: {
      marginTop: 24,
      marginBottom: 9,
      marginLeft: 4,
      fontSize: 12,
      fontWeight: "800",
      letterSpacing: 1,
      color: colors.textMuted,
    },

    statisticsRow: {
      flexDirection: "row",
      gap: 10,
    },

    statisticCard: {
      flex: 1,
      minHeight: 128,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 8,
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    statisticIcon: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 9,
    },

    statisticValue: {
      fontSize: 21,
      fontWeight: "900",
      color: colors.textPrimary,
    },

    statisticLabel: {
      marginTop: 3,
      fontSize: 10,
      fontWeight: "600",
      textAlign: "center",
      color: colors.textSecondary,
    },

    progressCard: {
      marginTop: 14,
      padding: 17,
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    progressHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    progressTitle: {
      fontSize: 16,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    progressDescription: {
      marginTop: 4,
      fontSize: 12,
      color: colors.textSecondary,
    },

    progressPercentageBadge: {
      paddingHorizontal: 11,
      paddingVertical: 7,
      borderRadius: 11,
      backgroundColor: colors.primaryLight,
    },

    progressPercentageText: {
      fontSize: 13,
      fontWeight: "900",
      color: colors.primary,
    },

    progressTrack: {
      height: 9,
      marginTop: 17,
      overflow: "hidden",
      borderRadius: 5,
      backgroundColor: colors.surfaceSecondary,
    },

    progressFill: {
      height: "100%",
      borderRadius: 5,
      backgroundColor: colors.primary,
    },

    progressFooter: {
      marginTop: 9,
      fontSize: 11,
      color: colors.textSecondary,
    },

    menuCard: {
      overflow: "hidden",
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    menuRow: {
      minHeight: 86,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 15,
      paddingVertical: 13,
    },

    menuRowPressed: {
      backgroundColor: colors.surfaceSecondary,
    },

    menuIcon: {
      width: 48,
      height: 48,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
    },

    menuContent: {
      flex: 1,
      marginHorizontal: 13,
    },

    menuTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    menuDescription: {
      marginTop: 4,
      fontSize: 11,
      lineHeight: 16,
      color: colors.textSecondary,
    },

    divider: {
      height: 1,
      marginLeft: 76,
      backgroundColor: colors.border,
    },

    achievementCard: {
      flexDirection: "row",
      alignItems: "center",
      padding: 17,
      borderRadius: 20,
      backgroundColor: colors.warningLight,
      borderWidth: 1,
      borderColor: colors.border,
    },

    achievementIcon: {
      width: 54,
      height: 54,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
    },

    achievementContent: {
      flex: 1,
      marginLeft: 14,
    },

    achievementTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    achievementDescription: {
      marginTop: 5,
      fontSize: 11,
      lineHeight: 17,
      color: colors.textSecondary,
    },

    footerText: {
      marginTop: 26,
      textAlign: "center",
      fontSize: 12,
      color: colors.textMuted,
    },

    loadingContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background,
    },

    loadingText: {
      marginTop: 12,
      fontSize: 13,
      color: colors.textSecondary,
    },

    pressed: {
      opacity: 0.68,
    },
  });
}