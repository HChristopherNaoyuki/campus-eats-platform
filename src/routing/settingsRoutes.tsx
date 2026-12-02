import type { ComponentType } from "react";
import {
  CircleHelp,
  FileText,
  HandCoins,
  Info,
  Mail,
  Newspaper,
  ShieldCheck,
  Store,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import About from "@/pages/marketing/About";
import Blog from "@/pages/marketing/Blog";
import Contact from "@/pages/marketing/Contact";
import Donate from "@/pages/marketing/Donate";
import FAQ from "@/pages/marketing/FAQ";
import Help from "@/pages/marketing/Help";
import Privacy from "@/pages/marketing/Privacy";
import Services from "@/pages/marketing/Services";
import Terms from "@/pages/marketing/Terms";

/** Base path for the authenticated Settings section. */
export const SETTINGS_BASE_PATH = "/settings";

/**
 * One route record drives both the Settings navigation and nested page routes.
 * This keeps menu destinations and router registrations synchronized.
 */
export interface SettingsSubpageDefinition
{
  slug: string;
  labelKey: string;
  groupKey: string;
  icon: LucideIcon;
  component: ComponentType;
}

/**
 * Informational pages are now presented inside the authenticated app shell.
 * Their former public paths are retained only as redirects to these routes.
 */
export const SETTINGS_SUBPAGES: SettingsSubpageDefinition[] =
[
  {
    slug: "about",
    labelKey: "settings.nav.about",
    groupKey: "settings.nav.groupInformation",
    icon: Info,
    component: About,
  },
  {
    slug: "services",
    labelKey: "settings.nav.services",
    groupKey: "settings.nav.groupInformation",
    icon: Store,
    component: Services,
  },
  {
    slug: "blog",
    labelKey: "settings.nav.blog",
    groupKey: "settings.nav.groupInformation",
    icon: Newspaper,
    component: Blog,
  },
  {
    slug: "donate",
    labelKey: "settings.nav.donations",
    groupKey: "settings.nav.groupInformation",
    icon: HandCoins,
    component: Donate,
  },
  {
    slug: "help",
    labelKey: "settings.nav.help",
    groupKey: "settings.nav.groupSupport",
    icon: CircleHelp,
    component: Help,
  },
  {
    slug: "faq",
    labelKey: "settings.nav.faq",
    groupKey: "settings.nav.groupSupport",
    icon: CircleHelp,
    component: FAQ,
  },
  {
    slug: "contact",
    labelKey: "settings.nav.contact",
    groupKey: "settings.nav.groupSupport",
    icon: Mail,
    component: Contact,
  },
  {
    slug: "privacy",
    labelKey: "settings.nav.privacy",
    groupKey: "settings.nav.groupLegal",
    icon: ShieldCheck,
    component: Privacy,
  },
  {
    slug: "terms",
    labelKey: "settings.nav.terms",
    groupKey: "settings.nav.groupLegal",
    icon: FileText,
    component: Terms,
  },
];

/**
 * Settings navigation groups render from the same route records used by the
 * router, so adding a destination cannot silently create an orphaned page.
 */
export const SETTINGS_NAV_GROUPS =
[
  {
    titleKey: "settings.nav.groupAccount",
    links:
    [
      {
        href: SETTINGS_BASE_PATH,
        labelKey: "settings.nav.profile",
        icon: UserRound,
        exact: true,
      },
    ],
  },
  ...["settings.nav.groupSupport", "settings.nav.groupInformation", "settings.nav.groupLegal"].map((titleKey) =>
  ({
    titleKey,
    links: SETTINGS_SUBPAGES
      .filter((page) => page.groupKey === titleKey)
      .map((page) =>
      ({
        href: `${SETTINGS_BASE_PATH}/${page.slug}`,
        labelKey: page.labelKey,
        icon: page.icon,
        exact: false,
      })),
  })),
];

/** Returns the canonical authenticated URL for a Settings subpage. */
export function settingsPath(slug: string): string
{
  return `${SETTINGS_BASE_PATH}/${slug}`;
}