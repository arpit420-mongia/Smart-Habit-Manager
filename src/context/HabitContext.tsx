import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

import {
    loadHabits,
    loadQuoteSetting,
    removeAllHabits,
    saveHabits,
    saveQuoteSetting,
} from "../services/storageService";

import type { Habit } from "../types/habit";
import { getTodayKey } from "../utils/date";

type NewHabitInput = Omit<
  Habit,
  | "id"
  | "completedDates"
  | "createdAt"
  | "notificationId"
>;

type HabitUpdates = Partial<
  Omit<Habit, "id" | "createdAt" | "notificationId">
>;

interface HabitContextValue {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;
  showQuotes: boolean;

  addHabit: (habit: NewHabitInput) => void;

  updateHabit: (
    habitId: string,
    updates: HabitUpdates
  ) => void;

  deleteHabit: (habitId: string) => void;

  toggleHabit: (habitId: string) => void;

  clearHabits: () => Promise<void>;

  changeQuoteSetting: (
    shouldShowQuotes: boolean
  ) => Promise<void>;
}

interface HabitProviderProps {
  children: ReactNode;
}

const HabitContext =
  createContext<HabitContextValue | undefined>(undefined);

function createHabitId(): string {
  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export function HabitProvider({
  children,
}: HabitProviderProps) {
  const [habits, setHabits] = useState<Habit[]>([]);

  const [isLoading, setIsLoading] =
    useState<boolean>(true);

  const [error, setError] = useState<string | null>(
    null
  );

  const [showQuotes, setShowQuotes] =
    useState<boolean>(true);

  const [hasLoaded, setHasLoaded] =
    useState<boolean>(false);

  useEffect(() => {
    async function loadStoredData(): Promise<void> {
      try {
        setIsLoading(true);
        setError(null);

        const [storedHabits, storedQuoteSetting] =
          await Promise.all([
            loadHabits(),
            loadQuoteSetting(),
          ]);

        setHabits(storedHabits);
        setShowQuotes(storedQuoteSetting);
      } catch (loadError) {
        console.error(
          "Failed to load saved application data:",
          loadError
        );

        setError(
          "Your saved habits could not be loaded."
        );
      } finally {
        setHasLoaded(true);
        setIsLoading(false);
      }
    }

    void loadStoredData();
  }, []);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }

    async function persistHabits(): Promise<void> {
      try {
        await saveHabits(habits);
      } catch (saveError) {
        console.error(
          "Failed to save habits:",
          saveError
        );

        setError(
          "Your latest habit changes could not be saved."
        );
      }
    }

    void persistHabits();
  }, [habits, hasLoaded]);

  function addHabit(input: NewHabitInput): void {
    setError(null);

    const newHabit: Habit = {
      ...input,
      id: createHabitId(),
      completedDates: [],
      createdAt: new Date().toISOString(),
      notificationId: undefined,
    };

    setHabits((currentHabits) => [
      ...currentHabits,
      newHabit,
    ]);
  }

  function updateHabit(
    habitId: string,
    updates: HabitUpdates
  ): void {
    setError(null);

    const foundHabit = habits.find(
      (habit) => habit.id === habitId
    );

    if (!foundHabit) {
      setError(
        "The selected habit could not be found."
      );

      return;
    }

    setHabits((currentHabits) =>
      currentHabits.map((habit) => {
        if (habit.id !== habitId) {
          return habit;
        }

        return {
          ...habit,
          ...updates,
          id: habit.id,
          createdAt: habit.createdAt,
          notificationId: habit.notificationId,
        };
      })
    );
  }

  function deleteHabit(habitId: string): void {
    setError(null);

    const habitExists = habits.some(
      (habit) => habit.id === habitId
    );

    if (!habitExists) {
      setError(
        "The selected habit could not be found."
      );

      return;
    }

    setHabits((currentHabits) =>
      currentHabits.filter(
        (habit) => habit.id !== habitId
      )
    );
  }

  function toggleHabit(habitId: string): void {
    setError(null);

    const today = getTodayKey();

    setHabits((currentHabits) =>
      currentHabits.map((habit) => {
        if (habit.id !== habitId) {
          return habit;
        }

        const isCompletedToday =
          habit.completedDates.includes(today);

        return {
          ...habit,
          completedDates: isCompletedToday
            ? habit.completedDates.filter(
                (date) => date !== today
              )
            : [...habit.completedDates, today],
        };
      })
    );
  }

  async function clearHabits(): Promise<void> {
    try {
      setError(null);

      await removeAllHabits();

      setHabits([]);
    } catch (clearError) {
      console.error(
        "Failed to delete all habits:",
        clearError
      );

      setError(
        "Your habits could not be deleted."
      );

      throw clearError;
    }
  }

  async function changeQuoteSetting(
    shouldShowQuotes: boolean
  ): Promise<void> {
    const previousSetting = showQuotes;

    try {
      setError(null);
      setShowQuotes(shouldShowQuotes);

      await saveQuoteSetting(shouldShowQuotes);
    } catch (settingError) {
      console.error(
        "Failed to save quote setting:",
        settingError
      );

      setShowQuotes(previousSetting);

      setError(
        "The motivational quote setting could not be saved."
      );

      throw settingError;
    }
  }

  return (
    <HabitContext.Provider
      value={{
        habits,
        isLoading,
        error,
        showQuotes,
        addHabit,
        updateHabit,
        deleteHabit,
        toggleHabit,
        clearHabits,
        changeQuoteSetting,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits(): HabitContextValue {
  const context = useContext(HabitContext);

  if (!context) {
    throw new Error(
      "useHabits must be used inside HabitProvider."
    );
  }

  return context;
}