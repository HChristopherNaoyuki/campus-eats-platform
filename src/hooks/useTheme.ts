import { useCallback, useEffect, useState } from "react";

/** A saved appearance choice, including the operating-system setting. */
export type ThemePreference = "system" | "light" | "dark";

/** The resolved theme applied to the document at the current moment. */
export type Theme = "light" | "dark";

interface ThemeSnapshot
{
  mode: ThemePreference;
  theme: Theme;
}

const STORAGE_KEY = "campus-eats-theme";
const listeners = new Set<(snapshot: ThemeSnapshot) => void>();

let currentMode: ThemePreference | null = null;
let currentTheme: Theme | null = null;

const prefersDark = (): Theme =>
  typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";

/** Reads a saved preference while treating storage failures as system mode. */
function readStoredMode(): ThemePreference
{
  try
  {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" || value === "system" ? value : "system";
  }
  catch
  {
    return "system";
  }
}

/** Applies only the resolved light or dark class to the document root. */
function applyResolvedTheme(theme: Theme): void
{
  if (typeof document !== "undefined")
  {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }
}

/** Creates the shared initial state and synchronizes the document class. */
function getSnapshot(): ThemeSnapshot
{
  if (currentMode === null)
  {
    currentMode = readStoredMode();
  }

  if (currentTheme === null)
  {
    currentTheme = currentMode === "system" ? prefersDark() : currentMode;
  }

  applyResolvedTheme(currentTheme);
  return { mode: currentMode, theme: currentTheme };
}

/** Publishes a new preference to the document, storage, and all mounted toggles. */
export function setThemePreference(mode: ThemePreference): void
{
  currentMode = mode;
  currentTheme = mode === "system" ? prefersDark() : mode;
  applyResolvedTheme(currentTheme);

  try
  {
    window.localStorage.setItem(STORAGE_KEY, mode);
  }
  catch
  {
    // Theme changes still work for this session when browser storage is blocked.
  }

  const nextSnapshot = { mode, theme: currentTheme };
  listeners.forEach((listener) => listener(nextSnapshot));
}

/**
 * Shares theme state between headers and Settings, and follows OS changes only
 * while the saved choice remains set to System.
 */
export function useTheme()
{
  const [snapshot, setSnapshot] = useState<ThemeSnapshot>(getSnapshot);

  useEffect(() =>
  {
    const listener = (next: ThemeSnapshot) => setSnapshot(next);
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) =>
    {
      if (currentMode !== "system")
      {
        return;
      }

      currentTheme = event.matches ? "dark" : "light";
      applyResolvedTheme(currentTheme);
      const nextSnapshot = { mode: "system" as const, theme: currentTheme };
      listeners.forEach((mountedListener) => mountedListener(nextSnapshot));
    };

    listeners.add(listener);

    if (typeof mediaQuery.addEventListener === "function")
    {
      mediaQuery.addEventListener("change", handleSystemChange);
    }
    else
    {
      mediaQuery.addListener(handleSystemChange);
    }

    return () =>
    {
      listeners.delete(listener);

      if (typeof mediaQuery.removeEventListener === "function")
      {
        mediaQuery.removeEventListener("change", handleSystemChange);
      }
      else
      {
        mediaQuery.removeListener(handleSystemChange);
      }
    };
  }, []);

  const toggle = useCallback(() =>
  {
    const resolved = getSnapshot().theme;
    setThemePreference(resolved === "dark" ? "light" : "dark");
  }, []);

  const setMode = useCallback((mode: ThemePreference) =>
  {
    setThemePreference(mode);
  }, []);

  return { theme: snapshot.theme, mode: snapshot.mode, setMode, toggle };
}
