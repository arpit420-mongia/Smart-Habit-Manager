import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { Appearance } from "react-native";

import {
    darkTheme,
    lightTheme,
    type AppTheme,
    type AppThemeMode,
} from "../constants/theme";

interface ThemeContextValue {
  theme: AppTheme;
  themeMode: AppThemeMode;
  setThemeMode: (
    mode: AppThemeMode
  ) => Promise<void>;
  toggleTheme: () => Promise<void>;
  isThemeLoading: boolean;
}

interface ThemeProviderProps {
  children: ReactNode;
}

const THEME_STORAGE_KEY =
  "@smart_habit_manager_theme";

const ThemeContext =
  createContext<ThemeContextValue | undefined>(
    undefined
  );

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const deviceTheme = Appearance.getColorScheme();

  const [themeMode, setThemeModeState] =
    useState<AppThemeMode>(
      deviceTheme === "dark"
        ? "dark"
        : "light"
    );

  const [isThemeLoading, setIsThemeLoading] =
    useState(true);

  useEffect(() => {
    async function loadStoredTheme(): Promise<void> {
      try {
        const storedTheme =
          await AsyncStorage.getItem(
            THEME_STORAGE_KEY
          );

        if (
          storedTheme === "light" ||
          storedTheme === "dark"
        ) {
          setThemeModeState(storedTheme);
        }
      } catch (error) {
        console.error(
          "Unable to load theme:",
          error
        );
      } finally {
        setIsThemeLoading(false);
      }
    }

    void loadStoredTheme();
  }, []);

  async function setThemeMode(
    mode: AppThemeMode
  ): Promise<void> {
    try {
      setThemeModeState(mode);

      await AsyncStorage.setItem(
        THEME_STORAGE_KEY,
        mode
      );
    } catch (error) {
      console.error(
        "Unable to save theme:",
        error
      );
    }
  }

  async function toggleTheme(): Promise<void> {
    const nextTheme =
      themeMode === "light"
        ? "dark"
        : "light";

    await setThemeMode(nextTheme);
  }

  const theme =
    themeMode === "dark"
      ? darkTheme
      : lightTheme;

  const value = useMemo(
    () => ({
      theme,
      themeMode,
      setThemeMode,
      toggleTheme,
      isThemeLoading,
    }),
    [theme, themeMode, isThemeLoading]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useAppTheme must be used inside ThemeProvider"
    );
  }

  return context;
}