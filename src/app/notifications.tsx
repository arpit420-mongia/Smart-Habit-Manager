import { MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { AppThemeColors } from "../constants/theme";
import { useHabits } from "../context/HabitContext";
import { useAppTheme } from "../context/ThemeContext";
import { sendTestNotification } from "../services/notificationService";

const NOTIFICATION_SETTINGS_KEY =
  "@smart_habit_manager_notification_settings";

type NotificationSettings = {
  habitReminders: boolean;
  dailySummary: boolean;
  motivationalMessages: boolean;
  completionCelebrations: boolean;
};

const DEFAULT_SETTINGS: NotificationSettings = {
  habitReminders: true,
  dailySummary: true,
  motivationalMessages: true,
  completionCelebrations: true,
};

export default function NotificationsScreen() {
  const { habits } = useHabits();
  const { theme } = useAppTheme();

  const { colors, isDark } = theme;

  const styles = useMemo(
    () => createStyles(colors, isDark),
    [colors, isDark]
  );

  const [settings, setSettings] =
    useState<NotificationSettings>(DEFAULT_SETTINGS);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);

  const habitsWithReminders = habits.filter(
    (habit) =>
      typeof habit.reminderHour === "number" &&
      typeof habit.reminderMinute === "number"
  ).length;

  useEffect(() => {
    void loadNotificationSettings();
  }, []);

  async function loadNotificationSettings(): Promise<void> {
    try {
      const storedSettings = await AsyncStorage.getItem(
        NOTIFICATION_SETTINGS_KEY
      );

      if (storedSettings) {
        const parsedSettings = JSON.parse(
          storedSettings
        ) as Partial<NotificationSettings>;

        setSettings({
          ...DEFAULT_SETTINGS,
          ...parsedSettings,
        });
      }
    } catch {
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setIsLoading(false);
    }
  }

  async function saveNotificationSettings(
    newSettings: NotificationSettings
  ): Promise<void> {
    setSettings(newSettings);
    setIsSaving(true);

    try {
      await AsyncStorage.setItem(
        NOTIFICATION_SETTINGS_KEY,
        JSON.stringify(newSettings)
      );
    } finally {
      setIsSaving(false);
    }
  }

  function updateSetting(
    key: keyof NotificationSettings,
    value: boolean
  ): void {
    const newSettings = {
      ...settings,
      [key]: value,
    };

    void saveNotificationSettings(newSettings);
  }

  function goBack(): void {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/");
  }

  function openAddHabit(): void {
    router.push("/add-habit");
  }

  async function handleTestNotification(): Promise<void> {
    if (isTesting) {
      return;
    }

    try {
      setIsTesting(true);
      await sendTestNotification();

      Alert.alert(
        "Test notification scheduled",
        "Minimise the app. The notification should arrive in about 5 seconds."
      );
    } catch (error) {
      console.error("Test notification failed:", error);

      Alert.alert(
        "Notification failed",
        "The test notification could not be scheduled. Check the notification permission for Expo Go and try again."
      );
    } finally {
      setIsTesting(false);
    }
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
            Loading notification settings...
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

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>
            Notifications
          </Text>

          {isSaving ? (
            <Text style={styles.savingText}>
              Saving...
            </Text>
          ) : null}
        </View>

        <View style={styles.headerButtonPlaceholder} />
      </View>

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <View style={styles.introDecorationOne} />
          <View style={styles.introDecorationTwo} />

          <View style={styles.introIcon}>
            <MaterialCommunityIcons
              name="bell-ring-outline"
              size={31}
              color={colors.primary}
            />
          </View>

          <View style={styles.introContent}>
            <Text style={styles.introTitle}>
              Stay on track
            </Text>

            <Text style={styles.introDescription}>
              Choose which reminders and updates you
              receive from Smart Habit Manager.
            </Text>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <MaterialCommunityIcons
              name="clock-check-outline"
              size={26}
              color={colors.info}
            />
          </View>

          <View style={styles.summaryContent}>
            <Text style={styles.summaryValue}>
              {habitsWithReminders}
            </Text>

            <Text style={styles.summaryLabel}>
              {habitsWithReminders === 1
                ? "habit currently has a reminder"
                : "habits currently have reminders"}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add a habit reminder"
            onPress={openAddHabit}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
            ]}
          >
            <MaterialCommunityIcons
              name="plus"
              size={20}
              color="#FFFFFF"
            />
          </Pressable>
        </View>

        <Text style={styles.sectionLabel}>
          HABIT NOTIFICATIONS
        </Text>

        <View style={styles.settingsCard}>
          <NotificationSettingRow
            icon="alarm"
            iconColor={colors.primary}
            iconBackground={colors.primaryLight}
            title="Habit Reminders"
            description="Receive reminders at the time selected for each habit."
            value={settings.habitReminders}
            onValueChange={(value) =>
              updateSetting("habitReminders", value)
            }
            colors={colors}
            styles={styles}
          />

          <View style={styles.divider} />

          <NotificationSettingRow
            icon="calendar-check-outline"
            iconColor={colors.info}
            iconBackground={colors.infoLight}
            title="Daily Summary"
            description="Get a daily overview of completed and remaining habits."
            value={settings.dailySummary}
            onValueChange={(value) =>
              updateSetting("dailySummary", value)
            }
            colors={colors}
            styles={styles}
          />
        </View>

        <Text style={styles.sectionLabel}>
          MOTIVATION
        </Text>

        <View style={styles.settingsCard}>
          <NotificationSettingRow
            icon="lightbulb-on-outline"
            iconColor={colors.warning}
            iconBackground={colors.warningLight}
            title="Motivational Messages"
            description="Receive encouraging messages to help you stay consistent."
            value={settings.motivationalMessages}
            onValueChange={(value) =>
              updateSetting(
                "motivationalMessages",
                value
              )
            }
            colors={colors}
            styles={styles}
          />

          <View style={styles.divider} />

          <NotificationSettingRow
            icon="party-popper"
            iconColor={colors.success}
            iconBackground={colors.successLight}
            title="Completion Celebrations"
            description="Celebrate when you complete habits and reach daily goals."
            value={settings.completionCelebrations}
            onValueChange={(value) =>
              updateSetting(
                "completionCelebrations",
                value
              )
            }
            colors={colors}
            styles={styles}
          />
        </View>

        <Text style={styles.sectionLabel}>
          REMINDER STATUS
        </Text>

        <View style={styles.statusCard}>
          <View
            style={[
              styles.statusIcon,
              {
                backgroundColor:
                  settings.habitReminders
                    ? colors.successLight
                    : colors.surfaceSecondary,
              },
            ]}
          >
            <MaterialCommunityIcons
              name={
                settings.habitReminders
                  ? "bell-check-outline"
                  : "bell-off-outline"
              }
              size={27}
              color={
                settings.habitReminders
                  ? colors.success
                  : colors.textMuted
              }
            />
          </View>

          <View style={styles.statusContent}>
            <Text style={styles.statusTitle}>
              {settings.habitReminders
                ? "Habit reminders are active"
                : "Habit reminders are paused"}
            </Text>

            <Text style={styles.statusDescription}>
              {settings.habitReminders
                ? "You will receive reminders for habits that have a reminder time."
                : "Turn on Habit Reminders to receive scheduled habit alerts."}
            </Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              settings.habitReminders
                ? styles.activeStatusBadge
                : styles.inactiveStatusBadge,
            ]}
          >
            <Text
              style={[
                styles.statusBadgeText,
                {
                  color: settings.habitReminders
                    ? colors.success
                    : colors.textMuted,
                },
              ]}
            >
              {settings.habitReminders
                ? "Active"
                : "Paused"}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Send a test notification"
          accessibilityState={{ disabled: isTesting }}
          disabled={isTesting}
          onPress={() => void handleTestNotification()}
          style={({ pressed }) => [
            styles.testButton,
            isTesting && styles.testButtonDisabled,
            pressed && !isTesting && styles.pressed,
          ]}
        >
          {isTesting ? (
            <ActivityIndicator
              size="small"
              color="#FFFFFF"
            />
          ) : (
            <MaterialCommunityIcons
              name="bell-ring"
              size={20}
              color="#FFFFFF"
            />
          )}

          <Text style={styles.testButtonText}>
            {isTesting
              ? "Scheduling test..."
              : "Send test notification"}
          </Text>
        </Pressable>

        <View style={styles.informationCard}>
          <MaterialCommunityIcons
            name="information-outline"
            size={22}
            color={colors.info}
          />

          <Text style={styles.informationText}>
            Reminder times are configured individually
            when creating or editing a habit.
          </Text>
        </View>

        <Text style={styles.footerText}>
          Your notification preferences are saved
          automatically.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

type NotificationSettingRowProps = {
  icon: React.ComponentProps<
    typeof MaterialCommunityIcons
  >["name"];
  iconColor: string;
  iconBackground: string;
  title: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  colors: AppThemeColors;
  styles: ReturnType<typeof createStyles>;
};

function NotificationSettingRow({
  icon,
  iconColor,
  iconBackground,
  title,
  description,
  value,
  onValueChange,
  colors,
  styles,
}: NotificationSettingRowProps) {
  return (
    <View style={styles.settingRow}>
      <View
        style={[
          styles.settingIcon,
          {
            backgroundColor: iconBackground,
          },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={24}
          color={iconColor}
        />
      </View>

      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>
          {title}
        </Text>

        <Text style={styles.settingDescription}>
          {description}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: colors.disabled,
          true: colors.primary,
        }}
        thumbColor="#FFFFFF"
        ios_backgroundColor={colors.disabled}
      />
    </View>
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

    headerButtonPlaceholder: {
      width: 42,
      height: 42,
    },

    headerTitleContainer: {
      alignItems: "center",
    },

    headerTitle: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    savingText: {
      marginTop: 2,
      fontSize: 9,
      fontWeight: "600",
      color: colors.textMuted,
    },

    content: {
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 40,
    },

    introCard: {
      position: "relative",
      overflow: "hidden",
      flexDirection: "row",
      alignItems: "center",
      minHeight: 130,
      padding: 19,
      borderRadius: 24,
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

    introDecorationOne: {
      position: "absolute",
      width: 125,
      height: 125,
      borderRadius: 63,
      right: -48,
      top: -61,
      backgroundColor: colors.quoteEnd,
    },

    introDecorationTwo: {
      position: "absolute",
      width: 72,
      height: 72,
      borderRadius: 36,
      left: -30,
      bottom: -42,
      backgroundColor: colors.primaryLight,
    },

    introIcon: {
      width: 62,
      height: 62,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
      borderWidth: 1,
      borderColor: colors.border,
    },

    introContent: {
      flex: 1,
      marginLeft: 15,
    },

    introTitle: {
      fontSize: 20,
      fontWeight: "900",
      color: colors.textPrimary,
    },

    introDescription: {
      marginTop: 6,
      fontSize: 12,
      lineHeight: 18,
      color: colors.textSecondary,
    },

    summaryCard: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 14,
      padding: 15,
      borderRadius: 20,
      backgroundColor: colors.infoLight,
      borderWidth: 1,
      borderColor: colors.border,
    },

    summaryIcon: {
      width: 50,
      height: 50,
      borderRadius: 16,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
    },

    summaryContent: {
      flex: 1,
      marginHorizontal: 13,
    },

    summaryValue: {
      fontSize: 21,
      fontWeight: "900",
      color: colors.textPrimary,
    },

    summaryLabel: {
      marginTop: 2,
      fontSize: 11,
      lineHeight: 16,
      color: colors.textSecondary,
    },

    addButton: {
      width: 40,
      height: 40,
      borderRadius: 13,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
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

    settingsCard: {
      overflow: "hidden",
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    settingRow: {
      minHeight: 96,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 15,
      paddingVertical: 14,
    },

    settingIcon: {
      width: 48,
      height: 48,
      borderRadius: 15,
      alignItems: "center",
      justifyContent: "center",
    },

    settingContent: {
      flex: 1,
      minWidth: 0,
      marginHorizontal: 13,
    },

    settingTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    settingDescription: {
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

    statusCard: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    statusIcon: {
      width: 52,
      height: 52,
      borderRadius: 17,
      alignItems: "center",
      justifyContent: "center",
    },

    statusContent: {
      flex: 1,
      marginHorizontal: 13,
    },

    statusTitle: {
      fontSize: 14,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    statusDescription: {
      marginTop: 4,
      fontSize: 10,
      lineHeight: 15,
      color: colors.textSecondary,
    },

    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 10,
    },

    activeStatusBadge: {
      backgroundColor: colors.successLight,
    },

    inactiveStatusBadge: {
      backgroundColor: colors.surfaceSecondary,
    },

    statusBadgeText: {
      fontSize: 10,
      fontWeight: "800",
    },

    testButton: {
      minHeight: 54,
      marginTop: 16,
      borderRadius: 17,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 9,
      paddingHorizontal: 18,
      backgroundColor: colors.primary,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: isDark ? 0.25 : 0.14,
      shadowRadius: 10,
      elevation: 4,
    },

    testButtonDisabled: {
      opacity: 0.6,
    },

    testButtonText: {
      fontSize: 14,
      fontWeight: "800",
      color: "#FFFFFF",
    },

    informationCard: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      marginTop: 14,
      padding: 14,
      borderRadius: 17,
      backgroundColor: colors.infoLight,
      borderWidth: 1,
      borderColor: colors.border,
    },

    informationText: {
      flex: 1,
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