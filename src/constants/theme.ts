export type AppThemeMode = "light" | "dark";

export interface AppThemeColors {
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
}

export interface AppTheme {
  mode: AppThemeMode;
  isDark: boolean;
  colors: AppThemeColors;
}

export const lightTheme: AppTheme = {
  mode: "light",
  isDark: false,

  colors: {
    background: "#F8F9FF",
    surface: "#FFFFFF",
    surfaceSecondary: "#F3F4FA",

    primary: "#6657F5",
    primaryDark: "#5146DF",
    primaryLight: "#EEEAFE",

    textPrimary: "#111326",
    textSecondary: "#6E728F",
    textMuted: "#9CA0B5",

    border: "#ECEEF6",
    shadow: "#747A9A",

    success: "#31C451",
    successLight: "#EAF9EE",

    warning: "#FF7A1A",
    warningLight: "#FFF0E5",

    danger: "#D9485F",
    dangerLight: "#FFF0F2",

    info: "#3D8BFF",
    infoLight: "#E8F2FF",

    quoteStart: "#F1ECFF",
    quoteMiddle: "#E9DEFF",
    quoteEnd: "#D8C8FF",

    inputBackground: "#F9FAFD",
    disabled: "#D8DAE5",
  },
};

export const darkTheme: AppTheme = {
  mode: "dark",
  isDark: true,

  colors: {
    background: "#0F1020",
    surface: "#181A2E",
    surfaceSecondary: "#20223A",

    primary: "#7C70FF",
    primaryDark: "#6558E8",
    primaryLight: "#2B2751",

    textPrimary: "#F7F7FF",
    textSecondary: "#A9ACC4",
    textMuted: "#777B96",

    border: "#2C2F49",
    shadow: "#000000",

    success: "#48D66F",
    successLight: "#183825",

    warning: "#FF9A4D",
    warningLight: "#3A281E",

    danger: "#FF667D",
    dangerLight: "#3A1F27",

    info: "#68A9FF",
    infoLight: "#1D304A",

    quoteStart: "#292349",
    quoteMiddle: "#33285B",
    quoteEnd: "#3A2E68",

    inputBackground: "#20223A",
    disabled: "#444760",
  },
};

export const themes: Record<AppThemeMode, AppTheme> = {
  light: lightTheme,
  dark: darkTheme,
};