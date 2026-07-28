import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useMemo } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "../context/ThemeContext";

export default function SettingsScreen() {
  const {
    theme,
    themeMode,
    toggleTheme,
  } = useAppTheme();

  const { colors, isDark } = theme;

  const styles = useMemo(
    () => createStyles(colors),
    [colors]
  );

  async function handleThemeToggle(): Promise<void> {
    await toggleTheme();
  }

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["bottom"]}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introCard}>
          <View style={styles.introIcon}>
            <MaterialCommunityIcons
              name="cog-outline"
              size={30}
              color={colors.primary}
            />
          </View>

          <View style={styles.introTextContainer}>
            <Text style={styles.introTitle}>
              App Settings
            </Text>

            <Text style={styles.introDescription}>
              Customise the appearance of your
              Smart Habit Manager.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>
          APPEARANCE
        </Text>

        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View
              style={[
                styles.settingIcon,
                {
                  backgroundColor:
                    colors.primaryLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name={
                  isDark
                    ? "weather-night"
                    : "white-balance-sunny"
                }
                size={24}
                color={colors.primary}
              />
            </View>

            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>
                Dark Mode
              </Text>

              <Text
                style={styles.settingDescription}
              >
                Use a darker colour scheme throughout
                the app.
              </Text>
            </View>

            <Switch
              value={isDark}
              onValueChange={() => {
                void handleThemeToggle();
              }}
              trackColor={{
                false: colors.disabled,
                true: colors.primary,
              }}
              thumbColor="#FFFFFF"
              ios_backgroundColor={colors.disabled}
            />
          </View>
        </View>

        <Text style={styles.sectionLabel}>
          SELECT THEME
        </Text>

        <View style={styles.themeOptions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Use light theme"
            onPress={() => {
              if (themeMode !== "light") {
                void handleThemeToggle();
              }
            }}
            style={({ pressed }) => [
              styles.themeOption,
              themeMode === "light" &&
                styles.selectedThemeOption,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.lightPreview}>
              <View
                style={styles.lightPreviewHeader}
              />

              <View
                style={styles.lightPreviewContent}
              >
                <View
                  style={styles.lightPreviewCard}
                />

                <View
                  style={styles.lightPreviewCard}
                />
              </View>
            </View>

            <View style={styles.themeOptionFooter}>
              <View>
                <Text
                  style={styles.themeOptionTitle}
                >
                  Light
                </Text>

                <Text
                  style={
                    styles.themeOptionDescription
                  }
                >
                  Bright and clean
                </Text>
              </View>

              <View
                style={[
                  styles.selectionCircle,
                  themeMode === "light" &&
                    styles.selectedCircle,
                ]}
              >
                {themeMode === "light" ? (
                  <MaterialCommunityIcons
                    name="check"
                    size={15}
                    color="#FFFFFF"
                  />
                ) : null}
              </View>
            </View>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Use dark theme"
            onPress={() => {
              if (themeMode !== "dark") {
                void handleThemeToggle();
              }
            }}
            style={({ pressed }) => [
              styles.themeOption,
              themeMode === "dark" &&
                styles.selectedThemeOption,
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.darkPreview}>
              <View
                style={styles.darkPreviewHeader}
              />

              <View
                style={styles.darkPreviewContent}
              >
                <View
                  style={styles.darkPreviewCard}
                />

                <View
                  style={styles.darkPreviewCard}
                />
              </View>
            </View>

            <View style={styles.themeOptionFooter}>
              <View>
                <Text
                  style={styles.themeOptionTitle}
                >
                  Dark
                </Text>

                <Text
                  style={
                    styles.themeOptionDescription
                  }
                >
                  Comfortable at night
                </Text>
              </View>

              <View
                style={[
                  styles.selectionCircle,
                  themeMode === "dark" &&
                    styles.selectedCircle,
                ]}
              >
                {themeMode === "dark" ? (
                  <MaterialCommunityIcons
                    name="check"
                    size={15}
                    color="#FFFFFF"
                  />
                ) : null}
              </View>
            </View>
          </Pressable>
        </View>

        <View style={styles.currentThemeCard}>
          <View
            style={[
              styles.settingIcon,
              {
                backgroundColor:
                  colors.infoLight,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="palette-outline"
              size={24}
              color={colors.info}
            />
          </View>

          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>
              Current Theme
            </Text>

            <Text
              style={styles.settingDescription}
            >
              {themeMode === "dark"
                ? "Dark theme is currently active."
                : "Light theme is currently active."}
            </Text>
          </View>

          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>
              {themeMode === "dark"
                ? "Dark"
                : "Light"}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>
          ABOUT
        </Text>

        <View style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View
              style={[
                styles.settingIcon,
                {
                  backgroundColor:
                    colors.successLight,
                },
              ]}
            >
              <MaterialCommunityIcons
                name="check-decagram-outline"
                size={24}
                color={colors.success}
              />
            </View>

            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>
                Smart Habit Manager
              </Text>

              <Text
                style={styles.settingDescription}
              >
                Version 1.0.0
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.footerText}>
          Your selected theme is saved automatically.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

type ThemeColors = {
  background: string;
  surface: string;
  surfaceSecondary: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  shadow: string;
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  danger: string;
  dangerLight: string;
  info: string;
  infoLight: string;
  quoteStart: string;
  quoteMiddle: string;
  quoteEnd: string;
  inputBackground: string;
  disabled: string;
};

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },

    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },

    content: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 40,
    },

    introCard: {
      flexDirection: "row",
      alignItems: "center",
      padding: 18,
      borderRadius: 22,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },

    introIcon: {
      width: 58,
      height: 58,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primaryLight,
    },

    introTextContainer: {
      flex: 1,
      marginLeft: 14,
    },

    introTitle: {
      fontSize: 20,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    introDescription: {
      marginTop: 5,
      fontSize: 13,
      lineHeight: 19,
      color: colors.textSecondary,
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
      borderRadius: 20,
      overflow: "hidden",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    settingRow: {
      minHeight: 88,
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
      fontSize: 16,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    settingDescription: {
      marginTop: 4,
      fontSize: 12,
      lineHeight: 17,
      color: colors.textSecondary,
    },

    themeOptions: {
      flexDirection: "row",
      gap: 11,
    },

    themeOption: {
      flex: 1,
      padding: 9,
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.border,
    },

    selectedThemeOption: {
      borderColor: colors.primary,
    },

    lightPreview: {
      height: 117,
      borderRadius: 14,
      overflow: "hidden",
      backgroundColor: "#F8F9FF",
      borderWidth: 1,
      borderColor: "#E6E8F2",
    },

    lightPreviewHeader: {
      height: 28,
      backgroundColor: "#6657F5",
    },

    lightPreviewContent: {
      flex: 1,
      padding: 10,
      gap: 8,
    },

    lightPreviewCard: {
      height: 26,
      borderRadius: 7,
      backgroundColor: "#FFFFFF",
      borderWidth: 1,
      borderColor: "#ECEEF6",
    },

    darkPreview: {
      height: 117,
      borderRadius: 14,
      overflow: "hidden",
      backgroundColor: "#0F1020",
      borderWidth: 1,
      borderColor: "#2C2F49",
    },

    darkPreviewHeader: {
      height: 28,
      backgroundColor: "#7C70FF",
    },

    darkPreviewContent: {
      flex: 1,
      padding: 10,
      gap: 8,
    },

    darkPreviewCard: {
      height: 26,
      borderRadius: 7,
      backgroundColor: "#181A2E",
      borderWidth: 1,
      borderColor: "#2C2F49",
    },

    themeOptionFooter: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 4,
      paddingTop: 10,
      paddingBottom: 3,
    },

    themeOptionTitle: {
      fontSize: 14,
      fontWeight: "800",
      color: colors.textPrimary,
    },

    themeOptionDescription: {
      marginTop: 2,
      fontSize: 10,
      color: colors.textSecondary,
    },

    selectionCircle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: colors.disabled,
    },

    selectedCircle: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    },

    currentThemeCard: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 14,
      padding: 15,
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },

    activeBadge: {
      paddingHorizontal: 11,
      paddingVertical: 6,
      borderRadius: 10,
      backgroundColor: colors.primaryLight,
    },

    activeBadgeText: {
      fontSize: 11,
      fontWeight: "800",
      color: colors.primary,
    },

    footerText: {
      marginTop: 25,
      fontSize: 12,
      textAlign: "center",
      color: colors.textMuted,
    },

    pressed: {
      opacity: 0.72,
    },
  });
}