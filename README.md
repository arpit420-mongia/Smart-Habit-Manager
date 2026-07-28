<<<<<<< HEAD
# Smart Habit Manager

A modern mobile application developed using **React Native**, **Expo**, and **TypeScript** to help users build and maintain positive daily habits. The application allows users to create, manage, and track habits while monitoring their daily progress through an attractive and responsive user interface.

---

## Student Information

**Student Name:** Arpit

**Module:** Advanced Mobile Development

**Project:** Final Practical Project

---

# Project Overview

Smart Habit Manager is designed to help users stay organised and productive by managing their daily habits in one place. Users can create habits, mark them as completed, monitor their progress, customise application settings, and stay motivated with inspirational quotes.

The application demonstrates modern mobile development practices including navigation, state management, local storage, API integration, responsive design, and reusable components.

---

# Features

- Create new habits
- Edit existing habits
- Delete habits
- Mark habits as completed
- Track daily progress
- Progress dashboard
- Motivational quote integration
- Light and Dark theme support
- Profile screen
- Settings screen
- Notification settings page
- Animated background
- Responsive UI
- Loading states
- Error handling
- Local data persistence

---

# Technologies Used

- React Native
- Expo SDK
- Expo Router
- TypeScript
- React Context API
- AsyncStorage
- REST API
- Android Studio
- Visual Studio Code

---

# Project Structure

```
src
│
├── app
│   ├── index.tsx
│   ├── add-habit.tsx
│   ├── progress.tsx
│   ├── settings.tsx
│   ├── profile.tsx
│   ├── notifications.tsx
│   ├── _layout.tsx
│   └── habit
│       └── [id].tsx
│
├── components
│   └── AnimatedBackground.tsx
│
├── constants
│   └── theme.ts
│
├── context
│   ├── HabitContext.tsx
│   └── ThemeContext.tsx
│
├── services
│   ├── storageService.ts
│   ├── quoteService.ts
│   └── notificationService.ts
│
├── types
│
└── utils
```

---

# Screens

## Home

- Dashboard
- Daily progress
- Today's habits
- Quick actions
- Motivational quote

## Add Habit

- Create new habit
- Select category
- Set reminder time
- Choose icon

## Habit Details

- View habit information
- Update habit
- Delete habit

## Progress

- Daily completion
- Habit statistics
- Overall progress

## Profile

- User statistics
- Habit summary

## Settings

- Theme selection
- Application preferences
- Quote settings

## Notifications

- Reminder preferences
- Notification settings

---

# Architecture

The application follows a component-based architecture.

- UI Components
- Context API for global state
- AsyncStorage for persistence
- Services for business logic
- Reusable utility functions
- Theme management
- Modular folder structure

---

# State Management

Global application state is managed using the React Context API.

The Habit Context manages:

- Habit list
- Add habit
- Edit habit
- Delete habit
- Toggle completion
- Progress calculation
- Error handling

Theme settings are managed using a dedicated Theme Context.

---

# Local Storage

The application stores data locally using AsyncStorage.

Stored data includes:

- Habits
- User settings
- Theme preference
- Quote settings

Data automatically loads when the application starts.

---

# External API

The application integrates a motivational quote REST API.

Features include:

- Random motivational quote
- Loading state
- Error handling
- Retry support

---

# User Interface

The application includes a modern user interface featuring:

- Premium card layout
- Rounded corners
- Animated background
- Responsive design
- Floating Action Button
- Light theme
- Dark theme
- Smooth navigation

---

# Error Handling

The application includes:

- Input validation
- Loading indicators
- Error messages
- API fallback
- AsyncStorage exception handling

---

# Testing

The following features were successfully tested:

- Habit creation
- Habit editing
- Habit deletion
- Habit completion
- Theme switching
- Navigation
- AsyncStorage persistence
- Quote API integration
- Progress calculation

---

# Future Improvements

Future enhancements may include:

- User authentication
- Cloud synchronization
- Push notifications
- Habit streak tracking
- Calendar integration
- Weekly reports
- Monthly analytics
- Achievement badges
- AI habit recommendations

---

# How to Run

## Install Dependencies

```bash
npm install
```

## Start the Project

```bash
npx expo start
```

To run on Android:

```bash
a
```

To run on iOS:

```bash
i
```

---

# Learning Outcomes

This project demonstrates:

- Mobile application development using React Native
- TypeScript programming
- Expo Router navigation
- React Context API
- AsyncStorage persistence
- REST API integration
- Responsive mobile UI design
- Component-based architecture
- State management
- Error handling
- Modern application design principles

---

# Conclusion

Smart Habit Manager is a complete habit-tracking application that demonstrates modern mobile application development using React Native and Expo. The project successfully implements navigation, state management, local storage, API integration, responsive design, reusable components, and clean architecture. It provides users with an intuitive interface for managing daily habits while demonstrating the practical application of current mobile development technologies.

---

**Student:** Arpit

**Project:** Smart Habit Manager

**Framework:** React Native with Expo

**Language:** TypeScript

**Status:** Completed
=======
# Smart-Habit-Manager
>>>>>>> 14c6cc212dd33ad664437a020bf6b879c6ab0204
