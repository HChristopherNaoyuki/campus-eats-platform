import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "@/App";
import { LanguageProvider, DICTIONARIES } from "@/i18n";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useCampus } from "@/store/campusStore";
import {
  SETTINGS_NAV_GROUPS,
  SETTINGS_SUBPAGES,
} from "@/routing/settingsRoutes";
import { settingsPath } from "@/routing/settingsPaths";
import type { User } from "@/types/campus";

const testUser: User =
{
  id: "TESTUSER00000001",
  name: "Route Test User",
  username: "route.test",
  email: "route.test@example.test",
  password: "",
  role: "Student",
};

const originalUsers = useCampus.getState().users;
const originalCurrentUserId = useCampus.getState().currentUserId;

function renderRoute(initialEntry: string)
{
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LanguageProvider>
        <TooltipProvider>
          <AppRoutes />
        </TooltipProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

describe("Settings route structure", () =>
  {
    beforeEach(() =>
    {
      window.localStorage.clear();
      window.localStorage.setItem("campus-eats-language", "en");
      useCampus.setState({ users: [testUser], currentUserId: testUser.id });
    });

    afterEach(() =>
    {
      cleanup();
      useCampus.setState({ users: originalUsers, currentUserId: originalCurrentUserId });
      window.localStorage.clear();
    });

    it("registers each informational page once and exposes it in the Settings menu", () =>
    {
      const expectedSlugs = [
        "about",
        "services",
        "blog",
        "donate",
        "help",
        "faq",
        "contact",
        "privacy",
        "terms",
      ];
      const actualSlugs = SETTINGS_SUBPAGES.map((page) => page.slug);
      const menuPaths = SETTINGS_NAV_GROUPS.flatMap((group) => group.links.map((link) => link.href));

      expect(actualSlugs).toEqual(expectedSlugs);
      expect(new Set(actualSlugs).size).toBe(actualSlugs.length);
      expect(menuPaths.filter((path) => path !== "/settings").sort()).toEqual(
        expectedSlugs.map((slug) => settingsPath(slug)).sort(),
      );
      expect(new Set(menuPaths).size).toBe(menuPaths.length);
    });

    it("renders an informational route inside the authenticated Settings shell", () =>
    {
      renderRoute("/settings/faq");

      expect(
        screen.getByRole("navigation", { name: DICTIONARIES.en["settings.nav.aria"] }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: DICTIONARIES.en["settings.nav.faq"] }),
      ).toHaveAttribute("href", "/settings/faq");
      expect(
        screen.getByPlaceholderText(DICTIONARIES.en["mkt.polish.faqSearch"]),
      ).toBeInTheDocument();
    });

    it("redirects a former standalone URL to the nested Settings page", () =>
    {
      renderRoute("/faq");

      expect(
        screen.getByRole("navigation", { name: DICTIONARIES.en["settings.nav.aria"] }),
      ).toBeInTheDocument();
      expect(
        screen.getByPlaceholderText(DICTIONARIES.en["mkt.polish.faqSearch"]),
      ).toBeInTheDocument();
      expect(screen.queryByText(DICTIONARIES.en["mkt.notFound.title"])).not.toBeInTheDocument();
    });

    it("keeps FAQ, Help, and Contact navigation inside Settings", async () =>
    {
      renderRoute("/settings/faq");

      fireEvent.click(screen.getByRole("link", { name: DICTIONARIES.en["mkt.faq.visitHelpCenter"] }));
      expect(
        await screen.findByPlaceholderText(DICTIONARIES.en["mkt.help.searchPlaceholder"]),
      ).toBeInTheDocument();

      const contactLinks = screen.getAllByRole("link", {
        name: DICTIONARIES.en["mkt.help.contactSupport"],
      });
      fireEvent.click(contactLinks[contactLinks.length - 1]);
      expect(
        await screen.findByLabelText(DICTIONARIES.en["mkt.contact.fullName"]),
      ).toBeInTheDocument();
    });

    it("keeps protected Settings destinations behind sign-in", () =>
    {
      useCampus.setState({ currentUserId: null });
      renderRoute("/settings/privacy");

      expect(
        screen.getByRole("heading", { name: DICTIONARIES.en["authx.signInTitle"] }),
      ).toBeInTheDocument();
    });

    it("keeps the public landing page outside the authenticated shell", () =>
    {
      useCampus.setState({ currentUserId: null });
      renderRoute("/");

      expect(screen.queryByRole("navigation", { name: DICTIONARIES.en["settings.nav.aria"] }))
        .not.toBeInTheDocument();
    });
  });