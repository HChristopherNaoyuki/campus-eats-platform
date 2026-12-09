# Mobile and web parity change log

## Settings route changes

The informational pages now render as authenticated subpages of the web
application's Settings area. The existing page content and interactions remain
available through one canonical route for each page.

| Former route | Canonical route |
| --- | --- |
| `/about` | `/settings/about` |
| `/services` | `/settings/services` |
| `/contact` | `/settings/contact` |
| `/faq` | `/settings/faq` |
| `/blog` | `/settings/blog` |
| `/donate` | `/settings/donate` |
| `/privacy` | `/settings/privacy` |
| `/terms` | `/settings/terms` |
| `/help` | `/settings/help` |

Former URLs redirect to their canonical Settings destinations. Internal links,
search entries, mobile landing navigation, and the FAQ-to-Help-to-Contact path
now use the canonical destinations. These destinations require sign-in, and
the requested page is restored after successful authentication. There is one
page component per destination, and the Settings menu and nested routes share
a single route registry.

## Settings behavior aligned with mobile

- Language selection uses English and Afrikaans segmented controls.
- Appearance selection supports System, Light, and Dark, follows operating
  system changes while System is selected, and persists the selection locally.
- Profile name editing remains available. Username is displayed as read-only.
- Settings links use a responsive grouped layout with distinct account, support,
  information, and legal sections.
- A sign-in redirect preserves the requested internal page, including its query
  and section anchor. External destinations are rejected.

## Intentional platform and account differences

1. `/`, `/login`, `/signup`, `/forgot-password`, and the not-found page remain
   outside authenticated Settings. The mobile app also has a landing and account
   entry flow before its authenticated tab navigation; these routes must remain
   available before a user can open Settings.
2. Android uses a native bottom tab bar with Home, Browse, Orders, and Settings.
   The web app keeps its existing role-aware sidebar and browser URL navigation.
   The admin, vendor, student, and standard web dashboards do not map one-to-one
   to those four native destinations, and replacing them with duplicate links
   would make role navigation less clear.
3. Android uses Material icons and Coil image rendering. The web uses Lucide
   icons and browser image rendering. Menu image URLs are retained where data
   provides them; a missing image uses the Android restaurant icon or the web
   placeholder image, respectively.
4. The Android Settings screen can edit username and update its Firebase
   password. The web Settings screen keeps username, email, and role read-only.
   Web authentication currently combines the Fake Restaurant API account with
   Firebase Authentication, and the web project has no single coordinated
   operation for changing both credentials. The password-change control is not
   exposed until those two updates can be handled consistently.

## Verification

Automated routing tests cover the canonical route registry, menu destinations,
legacy redirects, the authenticated Settings boundary, and the public landing
route. Theme preference tests cover System, Light, and Dark persistence and the
resolved document theme. Browser checks should include desktop and phone widths.

The supplied archive contains Android source code but no approved side-by-side
screen captures. The web preview can be checked in a browser, but an Android
emulator comparison was not available in this environment. Therefore exact
pixel-level parity of native icon glyphs, image rendering, and bottom navigation
remains unverified.