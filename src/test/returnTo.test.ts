import { describe, expect, it } from "vitest";
import { getSafeReturnPath } from "@/lib/returnTo";

describe("authentication return destinations", () =>
  {
    it("preserves a valid internal destination, query, and section anchor", () =>
    {
      expect(
        getSafeReturnPath(
          { from: "/settings/privacy?view=summary#data" },
          "/student",
        ),
      ).toBe("/settings/privacy?view=summary#data");
    });

    it("falls back for external and protocol-relative destinations", () =>
    {
      expect(getSafeReturnPath({ from: "https://outside.example" }, "/student"))
        .toBe("/student");
      expect(getSafeReturnPath({ from: "//outside.example" }, "/student"))
        .toBe("/student");
    });

    it("falls back for malformed paths and missing state", () =>
    {
      expect(getSafeReturnPath({ from: "/\\outside.example" }, "/student"))
        .toBe("/student");
      expect(getSafeReturnPath(null, "/student")).toBe("/student");
    });
  });