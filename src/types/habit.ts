export type HabitCategory =
  | "Health"
  | "Study"
  | "Fitness"
  | "Sleep"
  | "Personal";

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  reminderHour?: number;
  reminderMinute?: number;
  notificationId?: string;
  completedDates: string[];
  createdAt: string;
}

export interface Quote {
  id: number;
  quote: string;
  author: string;
}
