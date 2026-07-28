import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  View,
} from "react-native";

import AnimatedBackground from "../components/AnimatedBackground";
import { HabitProvider } from "../context/HabitContext";
import {
  ThemeProvider,
  useAppTheme,
} from "../context/ThemeContext";

function RootNavigator() {
  const { theme } = useAppTheme();
  const { colors, isDark } = theme;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <AnimatedBackground isDark={isDark} />

      <StatusBar
        style={isDark ? "light" : "dark"}
      />

      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor:
              colors.background,
          },
          headerTintColor:
            colors.textPrimary,
          headerTitleStyle: {
            fontWeight: "800",
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: "transparent",
          },
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="add-habit"
          options={{
            title: "Add Habit",
          }}
        />

        <Stack.Screen
          name="progress"
          options={{
            title: "Progress",
          }}
        />

        <Stack.Screen
          name="settings"
          options={{
            title: "Settings",
          }}
        />

        <Stack.Screen
          name="habit/[id]"
          options={{
            title: "Habit Details",
          }}
        />
      </Stack>
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <HabitProvider>
        <RootNavigator />
      </HabitProvider>
    </ThemeProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});