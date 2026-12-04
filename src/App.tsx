import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "./pages/Landing";
import MarketingLayout from "./layouts/MarketingLayout";
import About from "./pages/marketing/About";
import Services from "./pages/marketing/Services";
import Contact from "./pages/marketing/Contact";
import FAQ from "./pages/marketing/FAQ";
import Blog from "./pages/marketing/Blog";
import Donate from "./pages/marketing/Donate";
import Privacy from "./pages/marketing/Privacy";
import Terms from "./pages/marketing/Terms";
import Help from "./pages/marketing/Help";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound.tsx";
import AppLayout from "./layouts/AppLayout";
import UsersPage from "./pages/UsersPage";
import VendorsPage from "./pages/VendorsPage";
import MenuPage from "./pages/MenuPage";
import OrdersPage from "./pages/OrdersPage";
import ReportsPage from "./pages/ReportsPage";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";
import StudentDashboard from "./pages/StudentDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import FeedbackPage from "./pages/FeedbackPage";
import SecurityLogPage from "./pages/SecurityLogPage";
import { useCampus } from "./store/campusStore";
import SettingsPage from "./pages/SettingsPage";
import SettingsLayout from "./layouts/SettingsLayout";
import { SETTINGS_SUBPAGES, settingsPath } from "./routing/settingsRoutes";
import { LanguageProvider } from "./i18n";

const queryClient = new QueryClient();

/** Pulls restaurants + menu items from the Fake Restaurant API on boot. */
const CatalogLoader = () => {
  const loadCatalog = useCampus((s) => s.loadCatalog);
  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);
  return null;
};

/**
 * Sends retired public information URLs to their canonical Settings path.
 * Search terms and section anchors are retained when a former URL is opened.
 */
function LegacySettingsRedirect({ slug }: { slug: string })
{
  const { search, hash } = useLocation();

  return (
    <Navigate
      to={{ pathname: settingsPath(slug), search, hash }}
      replace
    />
  );
}

/**
 * The route tree is exported separately so navigation behavior can be tested
 * with an in-memory router without starting the browser-specific application.
 */
export function AppRoutes()
{
  return (
    <Routes>
      <Route element={<MarketingLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {SETTINGS_SUBPAGES.map(({ slug }) => (
        <Route
          key={`legacy-${slug}`}
          path={`/${slug}`}
          element={<LegacySettingsRedirect slug={slug} />}
        />
      ))}

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/vendors" element={<VendorsPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/security-log" element={<SecurityLogPage />} />
        <Route path="/settings" element={<SettingsLayout />}>
          <Route index element={<SettingsPage />} />
          {SETTINGS_SUBPAGES.map(({ slug, component: Page }) => (
            <Route key={slug} path={slug} element={<Page />} />
          ))}
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () =>
(
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <CatalogLoader />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
