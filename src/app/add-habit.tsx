import { router, Stack, type Href } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useHabits } from "../context/HabitContext";
import type {
  Habit,
  HabitCategory,
} from "../types/habit";

const categories: HabitCategory[] = [
  "Health",
  "Study",
  "Fitness",
  "Sleep",
  "Personal",
];

export default function AddHabitScreen() {
  const { addHabit } = useHabits();

  const [name, setName] = useState("");
  const [category, setCategory] =
    useState<HabitCategory>("Personal");

  const [reminderHour, setReminderHour] =
    useState("18");

  const [reminderMinute, setReminderMinute] =
    useState("00");

  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function handleSave(): void {
    setError("");

    const cleanName = name.trim();

    if (cleanName.length === 0) {
      setError("Please enter a habit name.");
      return;
    }

    if (cleanName.length < 2) {
      setError(
        "The habit name must contain at least 2 characters."
      );
      return;
    }

    const hour = Number(reminderHour);
    const minute = Number(reminderMinute);

    if (
      reminderHour.trim() === "" ||
      Number.isNaN(hour) ||
      hour < 0 ||
      hour > 23
    ) {
      setError("Enter a valid hour between 0 and 23.");
      return;
    }

    if (
      reminderMinute.trim() === "" ||
      Number.isNaN(minute) ||
      minute < 0 ||
      minute > 59
    ) {
      setError("Enter a valid minute between 0 and 59.");
      return;
    }

    try {
      setIsSaving(true);

      const newHabit: Habit = {
        id: Date.now().toString(),
        name: cleanName,
        category,
        reminderHour: hour,
        reminderMinute: minute,
        completedDates: [],
        createdAt: new Date().toISOString(),
      };

      addHabit(newHabit);

      Alert.alert(
        "Habit created",
        `"${cleanName}" was added successfully.`,
        [
          {
            text: "OK",
            onPress: () => {
              router.replace("/" as Href);
            },
          },
        ]
      );
    } catch (saveError) {
      console.error("Error creating habit:", saveError);

      setError(
        "The habit could not be created. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  }

  function handleCancel(): void {
    router.back();
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: "Add Habit",
          headerBackTitle: "Back",
        }}
      />

      <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === "ios" ? "padding" : undefined
        }
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>
            Create a New Habit
          </Text>

          <Text style={styles.subtitle}>
            Add a small daily routine that you want to
            complete consistently.
          </Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>
                {error}
              </Text>
            </View>
          ) : null}

          <View style={styles.formCard}>
            <Text style={styles.label}>
              Habit name
            </Text>

            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="For example: Drink water"
              placeholderTextColor="#9CA3AF"
              maxLength={50}
              autoCapitalize="sentences"
              returnKeyType="done"
            />

            <Text style={styles.characterCount}>
              {name.length}/50
            </Text>

            <Text style={styles.label}>
              Category
            </Text>

            <View style={styles.categoryContainer}>
              {categories.map((item) => {
                const isSelected = category === item;

                return (
                  <Pressable
                    key={item}
                    style={[
                      styles.categoryButton,
                      isSelected &&
                        styles.selectedCategoryButton,
                    ]}
                    onPress={() => setCategory(item)}
                  >
                    <Text
                      style={[
                        styles.categoryButtonText,
                        isSelected &&
                          styles.selectedCategoryText,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>
              Daily reminder time
            </Text>

            <Text style={styles.helperText}>
              Use the 24-hour time format.
            </Text>

            <View style={styles.timeRow}>
              <View style={styles.timeInputContainer}>
                <Text style={styles.timeLabel}>
                  Hour
                </Text>

                <TextInput
                  style={styles.timeInput}
                  value={reminderHour}
                  onChangeText={(value) =>
                    setReminderHour(
                      value.replace(/[^0-9]/g, "")
                    )
                  }
                  placeholder="18"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>

              <Text style={styles.timeSeparator}>
                :
              </Text>

              <View style={styles.timeInputContainer}>
                <Text style={styles.timeLabel}>
                  Minute
                </Text>

                <TextInput
                  style={styles.timeInput}
                  value={reminderMinute}
                  onChangeText={(value) =>
                    setReminderMinute(
                      value.replace(/[^0-9]/g, "")
                    )
                  }
                  placeholder="00"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="number-pad"
                  maxLength={2}
                />
              </View>
            </View>

            <View style={styles.previewBox}>
              <Text style={styles.previewTitle}>
                Habit preview
              </Text>

              <Text style={styles.previewName}>
                {name.trim() || "Your habit name"}
              </Text>

              <Text style={styles.previewDetails}>
                {category} • Reminder at{" "}
                {reminderHour.padStart(2, "0")}:
                {reminderMinute.padStart(2, "0")}
              </Text>
            </View>
          </View>

          <Pressable
            style={[
              styles.saveButton,
              isSaving && styles.disabledButton,
            ]}
            onPress={handleSave}
            disabled={isSaving}
          >
            <Text style={styles.saveButtonText}>
              {isSaving
                ? "Saving..."
                : "Save Habit"}
            </Text>
          </Pressable>

          <Pressable
            style={styles.cancelButton}
            onPress={handleCancel}
            disabled={isSaving}
          >
            <Text style={styles.cancelButtonText}>
              Cancel
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },

  keyboardContainer: {
    flex: 1,
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    color: "#111827",
    fontSize: 29,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#6B7280",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 7,
    marginBottom: 20,
  },

  errorBox: {
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },

  errorText: {
    color: "#B91C1C",
    fontSize: 14,
    fontWeight: "500",
  },

  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },

  label: {
    color: "#111827",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 8,
  },

  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    color: "#111827",
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },

  characterCount: {
    color: "#9CA3AF",
    fontSize: 12,
    textAlign: "right",
    marginTop: 5,
    marginBottom: 14,
  },

  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginBottom: 17,
  },

  categoryButton: {
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  selectedCategoryButton: {
    backgroundColor: "#5B5FEF",
    borderColor: "#5B5FEF",
  },

  categoryButtonText: {
    color: "#4B5563",
    fontSize: 14,
    fontWeight: "500",
  },

  selectedCategoryText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  helperText: {
    color: "#9CA3AF",
    fontSize: 13,
    marginTop: -3,
    marginBottom: 12,
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 20,
  },

  timeInputContainer: {
    flex: 1,
  },

  timeLabel: {
    color: "#6B7280",
    fontSize: 13,
    marginBottom: 6,
  },

  timeInput: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    color: "#111827",
    fontSize: 20,
    textAlign: "center",
    paddingVertical: 12,
  },

  timeSeparator: {
    color: "#111827",
    fontSize: 27,
    fontWeight: "bold",
    marginHorizontal: 12,
    marginBottom: 10,
  },

  previewBox: {
    backgroundColor: "#EEF2FF",
    borderRadius: 14,
    padding: 15,
  },

  previewTitle: {
    color: "#6366F1",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 7,
  },

  previewName: {
    color: "#111827",
    fontSize: 17,
    fontWeight: "bold",
  },

  previewDetails: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 5,
  },

  saveButton: {
    backgroundColor: "#5B5FEF",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  cancelButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 11,
  },

  cancelButtonText: {
 color: "#4B5563",
    fontSize: 16,
    fontWeight: "600",
  },
});