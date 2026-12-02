import { NavLink, Outlet } from "react-router-dom";
import { cn } from "@/lib/utils";
import { SETTINGS_NAV_GROUPS } from "@/routing/settingsRoutes";
import { useI18n } from "@/i18n";

/**
 * Shared navigation for the authenticated Settings section.
 *
 * The grouped links become a compact, wrapping menu on phones and a vertical
 * section list on larger screens, while the selected page stays in the app
 * shell and retains the existing page content and interactions.
 */
export default function SettingsLayout()
{
  const { t } = useI18n();

  return (
    <div className="settings-area grid items-start gap-5 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <nav
        aria-label={t("settings.nav.aria")}
        className="grid gap-3 sm:grid-cols-2 lg:block lg:space-y-5"
      >
        {SETTINGS_NAV_GROUPS.map((group) => (
          <section key={group.titleKey} className="min-w-0">
            <h2 className="pb-2 text-xs font-semibold uppercase text-muted-foreground">
              {t(group.titleKey)}
            </h2>
            <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
              {group.links.map(({ href, labelKey, icon: Icon, exact }) => (
                <NavLink
                  key={href}
                  to={href}
                  end={exact}
                  className={({ isActive }) => cn(
                    "flex min-h-11 min-w-0 items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "border-primary/20 bg-primary/10 font-medium text-primary"
                      : "border-transparent text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 truncate">{t(labelKey)}</span>
                </NavLink>
              ))}
            </div>
          </section>
        ))}
      </nav>

      <div className="settings-content min-w-0">
        <Outlet />
      </div>
    </div>
  );
}