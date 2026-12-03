
import type { ReactNode } from "react";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

interface AppLayoutProps {
  activePage: string;
  title: string;
  username?: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  children: ReactNode;
}

export default function AppLayout({
  activePage,
  title,
  username,
  onNavigate,
  onLogout,
  children,
}: AppLayoutProps) {
  return (
    <div className="app-layout">
      <style>{`
        .app-layout {
          display: flex;
          min-height: 100vh;
          width: 100%;
          background: linear-gradient(
            135deg,
            #eff6ff 0%,
            #f5f3ff 55%,
            #ecfeff 100%
          );
        }

        .app-layout .sidebar {
          flex-shrink: 0;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
        }

        .app-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .app-content {
          flex: 1;
          padding: 28px;
          min-width: 0;
          width: 100%;
        }

        @media (max-width: 800px) {
          .app-layout {
            flex-direction: column;
          }

          .app-layout .sidebar {
            position: relative;
            height: auto;
          }

          .app-content {
            padding: 16px;
          }
        }
      `}</style>

      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <div className="app-main">
        <Header
          title={title}
          username={username}
          onLogout={onLogout}
        />

        <main className="app-content">
          {children}
        </main>
      </div>
    </div>
  );
}
