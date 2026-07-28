export interface HabitReminderInput {
  habitId: string;
  habitName: string;
  reminderTime: string;
}

export async function configureNotifications(): Promise<void> {
  return;
}

export async function requestNotificationPermission(): Promise<boolean> {
  return false;
}

export async function scheduleHabitReminder(
  _input: HabitReminderInput
): Promise<string | null> {
  return null;
}

export async function cancelHabitReminder(
  _notificationId?: string | null
): Promise<void> {
  return;
}

export async function replaceHabitReminder(
  _existingNotificationId: string | null | undefined,
  _input: HabitReminderInput
): Promise<string | null> {
  return null;
}

export async function cancelAllHabitReminders(): Promise<void> {
  return;
}

export async function sendTestNotification(): Promise<void> {
  throw new Error(
    "Notifications are temporarily unavailable in Expo Go."
  );
}