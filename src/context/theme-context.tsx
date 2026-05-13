import { COLOR_THEMES } from "@/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

type ThemeColors = typeof COLOR_THEMES.light | typeof COLOR_THEMES.dark;

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  colors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const saved = await AsyncStorage.getItem("theme_preference");
        if (saved === "dark") {
          setIsDarkMode(true);
        } else if (saved === "light") {
          setIsDarkMode(false);
        }
      } catch {

      }
    };

    loadThemePreference();
  }, []);

  const toggleTheme = async () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    try {
      await AsyncStorage.setItem(
        "theme_preference",
        newValue ? "dark" : "light",
      );
    } catch {

    }
  };

  const colors = isDarkMode ? COLOR_THEMES.dark : COLOR_THEMES.light;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
