import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import {
  DEFAULT_THEME_PRESET_ID,
  HERO_UI_THEME_PRESETS,
} from "../data/hero-theme-preset";

export const ThemeContext = createContext(null);

const PRESET_IDS = new Set(HERO_UI_THEME_PRESETS.map((p) => p.id));

// Validate theme preset
export function isValidThemePreset(presetId) {
  return PRESET_IDS.has(presetId);
}

// Apply theme preset to the document
export function applyThemePresetToDocument(presetId) {
  const id = isValidThemePreset(presetId) ? presetId : DEFAULT_THEME_PRESET_ID;

  document.documentElement.setAttribute("data-theme-preset", id);
}

// Get system theme preference
function getSystemTheme() {
  if (typeof window === "undefined") return "light";

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

// Read stored theme
function readStoredTheme() {
  const theme = localStorage.getItem("theme");

  return theme === "light" || theme === "dark" ? theme : null;
}

// Apply light/dark mode to the document
function applyDomTheme(theme) {
  const root = document.documentElement;

  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
}

// Read stored theme preset
function readStoredThemePreset() {
  const themePreset = localStorage.getItem("theme-preset");

  return isValidThemePreset(themePreset)
    ? themePreset
    : DEFAULT_THEME_PRESET_ID;
}

// Theme Provider
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => readStoredTheme() ?? getSystemTheme(),
  );

  const [themePreset, setThemePresetState] = useState(readStoredThemePreset);

  // Apply light/dark mode before browser paint
  useLayoutEffect(() => {
    applyDomTheme(theme);
  }, [theme]);

  // Apply theme preset before browser paint
  useLayoutEffect(() => {
    applyThemePresetToDocument(themePreset);
  }, [themePreset]);

  // Persist theme and theme preset
  useEffect(() => {
    localStorage.setItem("theme", theme);
    localStorage.setItem("theme-preset", themePreset);
  }, [theme, themePreset]);

  // Toggle between light and dark mode
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Update theme preset with validation
  const setThemePreset = (next) => {
    setThemePresetState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;

      return isValidThemePreset(resolved) ? resolved : DEFAULT_THEME_PRESET_ID;
    });
  };

  const value = {
    theme,
    setTheme,
    toggleTheme,
    themePreset,
    setThemePreset,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// Custom hook
export function useTheme() {
  const ctx = useContext(ThemeContext);

  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return ctx;
}
