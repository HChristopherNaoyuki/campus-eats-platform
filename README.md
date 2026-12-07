# Campus Eats

## Table of Contents

1. [Overview](#overview)
2. [Key Features](#key-features)
3. [Technology Stack](#technology-stack)
4. [Getting Started](#getting-started)
5. [Available Scripts](#available-scripts)
6. [Project Structure](#project-structure)
7. [Functional Modules](#functional-modules)
8. [Reports](#reports)
9. [Business Rules](#business-rules)
10. [Roles and Demonstration Accounts](#roles-and-demonstration-accounts)
11. [External API Integration](#external-api-integration)
12. [Screenshots](#screenshots)
13. [Documentation](#documentation)
14. [Contributing](#contributing)
15. [Disclaimer](#disclaimer)
16. [License](#license)

---

## Overview

Campus Eats is a campus food ordering and pickup platform. Students
browse campus vendors, order ahead, and collect their food without
queuing. Vendors run their own shop with an isolated inventory.
Administrators oversee users, vendors, orders, revenue, feedback,
and security events.

The platform implements the hierarchical input structure defined in
the project process document: user management, vendor management,
menu management, and order management. It is delivered as a
responsive single page application with a public landing page,
separate account-entry screens, and a role-aware application area.

Live application: https://campus-eats-platform.lovable.app

[Back to top](#table-of-contents)

## Key Features

- Student ordering with cart, live pricing, and order history.
- Vendor portal with full create, read, update, and delete control
  of its own inventory, plus order status management.
- Administrator dashboard with platform totals and per vendor
  revenue.
- Five reports with print and PDF export.
- Feedback capture for compliments and complaints.
- Security log recording every authentication and order action.
- Settings subpages for about, services, contact, questions, news,
  donations, privacy, and terms, alongside profile and preferences.
- Food photos on every menu item: students and standard users see
  each dish as a photo card with the name and price below it, and
  vendors and administrators see the photo beside each item in their
  menu tables. Items without a photo show a neutral placeholder.
- English and Afrikaans throughout, switchable from any header.

### Reader and Settings features

| Feature | Where |
| --- | --- |
| Theme controls | Settings supports System, Light, and Dark; headers keep a quick light/dark toggle |
| Language controls | Settings, public landing header, and dashboard header |
| Back-to-top button | Public landing page, after scrolling down |
| Bottom navigation | Public landing page on phones; the authenticated app retains its role-aware sidebar |
| Reading progress bar | Privacy, Terms, Donations |
| Estimated reading time | Privacy and Terms |
| Table of contents | Privacy and Terms (highlights the current section) |
| Adjustable text size | Privacy, Terms, Donations toolbar |
| Share page buttons | Copy link, WhatsApp, X, e-mail, device share |
| Save for later and recently viewed | Privacy, Terms, Donations |
| Copy buttons | Wallet addresses on the Donations page |
| Interactive table | Wallet table: filter, sort by symbol or name, copy |
| Searchable FAQs with filters | FAQ page: search box and category chips |
| Smart search bar | Landing header search icon, `Ctrl/Cmd + K` or `/` |
| Keyboard shortcuts | Landing page: `?` shows the list |
| Autosave forms | Settings Contact form drafts are kept until sent |
| Password visibility toggle | Sign in, sign up, password recovery |
| Form success notifications | Contact, sign in, sign up, checkout |
| Offline access | Installable app; pages already visited open offline on the published site |
| Inspect deterrent | Right-click and devtools shortcuts are blocked on the public landing page. This is a deterrent only, not real protection |

[Back to top](#table-of-contents)

## Technology Stack

| Layer | Technology |
| --- | --- |
| Language | TypeScript 5 |
| User interface | React 18 |
| Build tooling | Vite 5 |
| Styling | Tailwind CSS 3 with shadcn/ui |
| State management | Zustand |
| Charts | Recharts |
| Testing | Vitest |
| Backend services | Hosted edge function used as an API proxy |

[Back to top](#table-of-contents)

## Getting Started

Prerequisites: Node.js 18 or later and npm.

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

The development server prints a local address, normally
`http://localhost:8080`.

[Back to top](#table-of-contents)

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Produce an optimised production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run static analysis |
| `npm run test` | Run the test suite once |

[Back to top](#table-of-contents)

## Project Structure

```text
src/
  components/    Shared components, marketing sections, and UI
                 primitives
  layouts/       Marketing shell and authenticated application
                 shell
  lib/           Client for the external restaurant API
  pages/         Marketing pages, authentication pages, and
                 dashboards
  store/         Application state and business rules
  types/         Shared domain types
supabase/
  functions/     Cross origin proxy for the external restaurant API
documentation/   Technical documentation, disclaimer, and
                 contributing guide
screenshots/     All visual media related to the application
```

[Back to top](#table-of-contents)

## Functional Modules

| Module | Capabilities |
| --- | --- |
| User management | Registration, sign in by email or User ID, password recovery |
| Vendor management | Vendor registration, detail updates, unique shop names |
| Menu management | Add, update, and remove items, stock and availability control |
| Order management | Cart checkout, vendor grouping, status workflow |

[Back to top](#table-of-contents)

## Reports

| Report | Content |
| --- | --- |
| Sales Report | Revenue and order counts filtered by date range |
| Order Summary Report | Order counts grouped by status |
| Vendor Performance Report | Items sold and revenue per vendor |
| Detailed Order Report | Line level detail for a single order |
| User Activity Report | Ordering frequency and spend per user |

[Back to top](#table-of-contents)

## Business Rules

- All prices are quoted in South African Rand and shown with the
  prefix `R`.
- Pricing is calculated as subtotal, plus twenty percent tax,
  rounded up to the next multiple of five Rand, with a two and a
  half percent discount applied for the Student role only.
- User identifiers are sixteen character uppercase alphanumeric
  strings issued at sign up as a recovery key.
- Order identifiers follow the pattern `ORD-YYYYMMDD-XXXXXXXX`.
- The order status workflow is Pending, then Accepted or Rejected,
  then Preparing, then Ready, then Completed.

[Back to top](#table-of-contents)

## Roles and Demonstration Accounts

The platform supports four roles: Student, Standard, Vendor, and
Administrator. Ten demonstration accounts are defined in
`src/data/seed.ts` and listed on the sign in screen. Sign in with
the email address, the username, or the User ID, plus the password.
Each account is provisioned against the external API on first use.

User IDs are normalised to sixteen characters by the application:
IDs supplied with fifteen characters are padded with `0`, and IDs
with seventeen characters are trimmed. The values below are the IDs
the application actually uses.

| Role | Name | Username | Email | Password | User ID | Shop |
| --- | --- | --- | --- | --- | --- | --- |
| Admin | Amara Nkosi | amara.nkosi | amara.nkosi@campuseats.test | Adm1n#Amara | ADMN4K7P2Q9XRT5M | |
| Admin | Pieter van Wyk | pieter.vanwyk | pieter.vanwyk@campuseats.test | Adm1n#Pieter | ADMN8B3W6Y1ZPL4N | |
| Vendor | Thandiwe Mokoena | thandiwe.mokoena | thandiwe.mokoena@campuseats.test | Vend0r#Thandi | VNDR2T5H8J3KQ7L0 | Campus Corner Kitchen |
| Vendor | Sipho Dlamini | sipho.dlamini | sipho.dlamini@campuseats.test | Vend0r#Sipho | VNDR9F4G7N2MXP5Q | Braai Brothers |
| Vendor | Annelie Botha | annelie.botha | annelie.botha@campuseats.test | Vend0r#Annelie | VNDR6C1V9B4LZR8T | Coffee and Koeksisters |
| Standard | Lerato Khumalo | lerato.khumalo | lerato.khumalo@campuseats.test | Stand@rd#Lerato | STDN3J7R5H2KXQ9M | |
| Standard | Johan Pretorius | johan.pretorius | johan.pretorius@campuseats.test | Stand@rd#Johan | STDN7P4W1Y6NBLZ2 | |
| Standard | Zanele Ndlovu | zanele.ndlovu | zanele.ndlovu@campuseats.test | Stand@rd#Zanele | STDN5T8M3K2LZXR6 | |
| Standard | Marius Steyn | marius.steyn | marius.steyn@campuseats.test | Stand@rd#Marius | STDN9R2B7V4MQP1X | |
| Student | Naledi Mahlangu | naledi.mahlangu | naledi.mahlangu@campuseats.test | Stud3nt#Naledi | STDT4K9X2P7MNZR5 | |

The seeded data set contains at least ten records per collection:
ten users, ten vendors, sixteen menu items, twelve orders, ten
feedback entries, and twelve security log entries.

Demonstration accounts are intended for evaluation only.

### Sample Coupons

Coupons are defined in `src/lib/coupons.ts`.

| Code | Discount |
| --- | --- |
| CAMPUS10 | 10% |
| EATS20 | 20% |
| WELCOME5 | 5% |

Usage conditions, as implemented:

- Codes are not case sensitive and surrounding spaces are ignored.
- One coupon applies per order. Any other code is rejected.
- The percentage applies to the order total after the 20% tax and
  rounding up to the next R5. For the Student role it is added to
  the 2.5% student discount, both calculated on that same rounded
  amount.
- Coupons can be entered at checkout on the ordering page, and
  administrators can select one when creating an order in Order
  Management for testing.

[Back to top](#table-of-contents)

## External API Integration

Catalogue data, user codes, and order creation are provided by the
Fake Restaurant API at `https://fakerestaurantapi.runasp.net`. The
service does not return cross origin resource sharing headers, so
all browser requests are routed through a hosted proxy function
that forwards the request unchanged and adds the required response
headers. Authentication uses a `usercode` value supplied as the
`apikey` query parameter.

[Back to top](#table-of-contents)

## Screenshots

All visual media for this project is stored in the `screenshots`
folder. Images are never embedded in this README. Refer to that
folder for captures of the landing page, the student ordering flow,
the vendor portal, the administrator dashboard, and the reports.

[Back to top](#table-of-contents)

## Documentation

| Document | Purpose |
| --- | --- |
| [documentation/documentation.md](documentation/documentation.md) | Full technical documentation |
| [documentation/mobile-web-parity.md](documentation/mobile-web-parity.md) | Settings route changes, mobile-web differences, and verification notes |
| [documentation/contributing.md](documentation/contributing.md) | How to propose and submit changes |
| [documentation/disclaimer.md](documentation/disclaimer.md) | Terms, liability, and media rules |

[Back to top](#table-of-contents)

## Contributing

Contributions are welcome. Read
[documentation/contributing.md](documentation/contributing.md)
before opening a pull request. Do not correct defects silently or
outside the project. Open an issue or submit a pull request so that
the change can be reviewed by the maintainers.

[Back to top](#table-of-contents)

## Disclaimer

This project is provided as is, without warranty of any kind. The
author is not liable or responsible for any malfunction, defect, or
issue arising from copying, modifying, or using this software. The
full terms are set out in
[documentation/disclaimer.md](documentation/disclaimer.md).

[Back to top](#table-of-contents)

## License

Unless a separate license file is added to this repository, all
rights are reserved by the author. Contact the maintainers before
reusing the code.

[Back to top](#table-of-contents)

---

END OF DOCUMENT

---
