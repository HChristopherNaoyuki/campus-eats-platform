import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useTheme } from "@/hooks/useTheme";

describe("theme preferences", () =>
  {
    beforeEach(() =>
    {
      window.localStorage.clear();
      document.documentElement.classList.remove("dark");
    });

    it("persists system, light, and dark choices while keeping the page theme synchronized", () =>
    {
      const { result } = renderHook(() => useTheme());

      act(() =>
      {
        result.current.setMode("system");
      });

      expect(result.current.mode).toBe("system");
      expect(window.localStorage.getItem("campus-eats-theme")).toBe("system");

      act(() =>
      {
        result.current.setMode("dark");
      });

      expect(result.current.mode).toBe("dark");
      expect(result.current.theme).toBe("dark");
      expect(document.documentElement).toHaveClass("dark");
      expect(window.localStorage.getItem("campus-eats-theme")).toBe("dark");

      act(() =>
      {
        result.current.setMode("light");
      });

      expect(result.current.mode).toBe("light");
      expect(result.current.theme).toBe("light");
      expect(document.documentElement).not.toHaveClass("dark");
      expect(window.localStorage.getItem("campus-eats-theme")).toBe("light");
    });
  });