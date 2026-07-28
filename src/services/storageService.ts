import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Habit } from "../types/habit";

const HABITS_KEY = "@smart_habit_manager/habits";
const QUOTE_SETTING_KEY = "@smart_habit_manager/show_quotes";

// Save all habits
export async function saveHabits(habits: Habit[]): Promise<void> {
  try {
    const habitsAsText = JSON.stringify(habits);

    await AsyncStorage.setItem(HABITS_KEY, habitsAsText);
  } catch (error) {
    console.error("Error saving habits:", error);
    throw new Error("Habits could not be saved.");
  }
}

// Load saved habits
export async function loadHabits(): Promise<Habit[]> {
  try {
    const savedHabits = await AsyncStorage.getItem(HABITS_KEY);

    if (savedHabits === null) {
      return [];
    }

    return JSON.parse(savedHabits) as Habit[];
  } catch (error) {
    console.error("Error loading habits:", error);
    throw new Error("Habits could not be loaded.");
  }
}

// Delete all saved habits
export async function removeAllHabits(): Promise<void> {
  try {
    await AsyncStorage.removeItem(HABITS_KEY);
  } catch (error) {
    console.error("Error clearing habits:", error);
    throw new Error("Habits could not be cleared.");
  }
}

// Save the quote setting
export async function saveQuoteSetting(
  showQuotes: boolean
): Promise<void> {
  try {
    await AsyncStorage.setItem(
      QUOTE_SETTING_KEY,
      JSON.stringify(showQuotes)
    );
  } catch (error) {
    console.error("Error saving quote setting:", error);
  }
}

// Load the quote setting
export async function loadQuoteSetting(): Promise<boolean> {
  try {
    const savedSetting = await AsyncStorage.getItem(
      QUOTE_SETTING_KEY
    );

    if (savedSetting === null) {
      return true;
    }

    return JSON.parse(savedSetting) as boolean;
  } catch (error) {
    console.error("Error loading quote setting:", error);
    return true;
  }
}