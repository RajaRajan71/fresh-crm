
import { useState } from "react";
import { authApi } from "./services/api";
import type { AuthUser } from "./services/api";

import AppLayout from "./app/AppLayout";

import Dashboard from "./features/dashboard/Dashboard";
import Instagram from "./features/instagram/Instagram";
import Leads from "./features/leads/Leads";
import Properties from "./features/properties/Properties";
import Quotations from "./features/quotations/Quotations";
import Followups from "./features/followups/Followups";
import SiteVisits from "./features/site-visits/SiteVisits";
import Automation from "./features/automation/Automation";
import Reports from "./features/reports/Reports";
import Settings from "./features/settings/Settings";

const pageTitles: Record<string, string> = {
  dashboard: "Dashboard",
  instagram: "Instagram Inbox",
  leads: "Lead Management",
  properties: "Properties & Inventory",
  quotations: "Quotations",
  followups: "Follow-ups",
  "site-visits": "Site Visits",
  automation: "Automation",
  reports: "Reports & Analytics",
  settings: "Settings",
};

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await authApi.login(username, password);

      setUser(response.user);
      setPassword("");
      setActivePage("dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    authApi.logout();

    setUser(null);
    setUsername("");
    setPassword("");
    setActivePage("dashboard");
    setError("");
  }

  function renderPage() {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />;

      case "instagram":
        return <Instagram />;

      case "leads":
        return <Leads />;

      case "properties":
        return <Properties />;

      case "quotations":
        return <Quotations />;

      case "followups":
        return <Followups />;

      case "site-visits":
        return <SiteVisits />;

      case "automation":
        return <Automation />;

      case "reports":
        return <Reports />;

      case "settings":
        return <Settings />;

      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="sf-app">
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Inter, Arial, sans-serif;
          background: #eff6ff;
          color: #172554;
        }

        button, input {
          font: inherit;
        }

        .sf-app {
          min-height: 100vh;
          width: 100%;
        }

        .sf-login-wrap {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 24px;
          background: linear-gradient(
            135deg,
            #2563eb,
            #7c3aed,
            #0891b2
          );
        }

        .sf-login-card {
          width: 100%;
          max-width: 430px;
          padding: 38px;
          background: white;
          border-radius: 22px;
          box-shadow: 0 25px 70px #17255445;
        }

        .sf-brand {
          color: #4f46e5;
          font-size: 32px;
          font-weight: 900;
          margin-bottom: 8px;
          letter-spacing: -1px;
        }

        .sf-login-card h2 {
          color: #172554;
          margin: 18px 0 8px;
          font-size: 25px;
        }

        .sf-muted {
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
        }

        .sf-label {
          display: block;
          font-size: 14px;
          font-weight: 700;
          margin: 20px 0 8px;
          color: #334155;
        }

        .sf-input {
          width: 100%;
          border: 1px solid #cbd5e1;
          border-radius: 10px;
          padding: 13px 14px;
          font-size: 15px;
          outline: none;
          background: #fff;
          color: #172554;
          transition: .2s;
        }

        .sf-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 4px #6366f126;
        }

        .sf-btn {
          border: 0;
          border-radius: 10px;
          background: linear-gradient(
            135deg,
            #2563eb,
            #7c3aed
          );
          color: white;
          padding: 12px 20px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .sf-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px #4f46e155;
        }

        .sf-btn:disabled {
          opacity: .6;
          cursor: wait;
          transform: none;
        }

        .sf-full {
          width: 100%;
          margin-top: 26px;
        }

        .sf-error {
          margin-top: 16px;
          color: #b91c1c;
          background: #fee2e2;
          border: 1px solid #fecaca;
          padding: 12px;
          border-radius: 10px;
          font-size: 14px;
        }

        @media (max-width: 450px) {
          .sf-login-card {
            padding: 25px;
          }
        }
      `}</style>

      {!user ? (
        <div className="sf-login-wrap">
          <form className="sf-login-card" onSubmit={handleLogin}>
            <div className="sf-brand">SocialFlow</div>

            <h2>CRM Login</h2>

            <p className="sf-muted">
              Sign in with your SocialFlow staff account.
            </p>

            <label className="sf-label" htmlFor="username">
              Username
            </label>

            <input
              id="username"
              className="sf-input"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />

            <label className="sf-label" htmlFor="password">
              Password
            </label>

            <input
              id="password"
              className="sf-input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />

            {error && (
              <div className="sf-error">
                {error}
              </div>
            )}

            <button
              className="sf-btn sf-full"
              disabled={loading}
              type="submit"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      ) : (
        <AppLayout
          activePage={activePage}
          title={pageTitles[activePage] ?? "Dashboard"}
          username={user.username}
          onNavigate={setActivePage}
          onLogout={handleLogout}
        >
          {renderPage()}
        </AppLayout>
      )}
    </div>
  );
}

export default App;
