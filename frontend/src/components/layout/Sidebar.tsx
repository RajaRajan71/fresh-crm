
interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "▦", color: "#60A5FA" },
  { id: "instagram", label: "Instagram", icon: "◎", color: "#F472B6" },
  { id: "leads", label: "Leads", icon: "♙", color: "#34D399" },
  { id: "properties", label: "Properties", icon: "⌂", color: "#FBBF24" },
  { id: "quotations", label: "Quotations", icon: "▤", color: "#A78BFA" },
  { id: "followups", label: "Follow-ups", icon: "◷", color: "#FB923C" },
  { id: "site-visits", label: "Site Visits", icon: "⌖", color: "#2DD4BF" },
  { id: "automation", label: "Automation", icon: "⚙", color: "#F472B6" },
  { id: "reports", label: "Reports", icon: "▥", color: "#93C5FD" },
  { id: "settings", label: "Settings", icon: "⚙", color: "#CBD5E1" },
];

export default function Sidebar({
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <style>{`
        .sidebar {
          width: 260px;
          min-width: 260px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, #172554 0%, #1e1b4b 55%, #312e81 100%);
          color: #fff;
          padding: 24px 16px;
          box-shadow: 5px 0 25px #17255420;
        }

        .sidebar-brand {
          padding: 8px 12px 27px;
          border-bottom: 1px solid #ffffff20;
          margin-bottom: 22px;
        }

        .sidebar-brand h2 {
          margin: 0;
          font-size: 27px;
          font-weight: 900;
          letter-spacing: -.8px;
          background: linear-gradient(90deg, #60a5fa, #c4b5fd, #f0abfc);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .sidebar-brand span {
          display: block;
          margin-top: 7px;
          color: #a5b4fc;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .sidebar nav {
          display: flex;
          flex-direction: column;
          gap: 7px;
          flex: 1;
        }

        .sidebar-link {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 14px;
          border: 1px solid transparent;
          border-radius: 11px;
          background: transparent;
          color: #cbd5e1;
          font-size: 14px;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: all .2s ease;
        }

        .sidebar-link:hover {
          background: #ffffff14;
          color: #fff;
          transform: translateX(3px);
        }

        .sidebar-link.active {
          color: #fff;
          background: linear-gradient(100deg, #4f46e5, #7c3aed);
          border-color: #a78bfa80;
          box-shadow: 0 5px 18px #4f46e550;
        }

        .sidebar-icon {
          width: 27px;
          height: 27px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          border-radius: 8px;
          background: #ffffff12;
          font-size: 19px;
          font-weight: 800;
        }

        .sidebar-link.active .sidebar-icon {
          background: #ffffff25;
          color: white !important;
        }

        .sidebar-footer {
          border-top: 1px solid #ffffff20;
          padding: 20px 12px 5px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .sidebar-footer span {
          color: #e0e7ff;
          font-size: 13px;
          font-weight: 800;
        }

        .sidebar-footer small {
          color: #a5b4fc;
          font-size: 11px;
        }

        @media (max-width: 800px) {
          .sidebar {
            width: 100%;
            min-width: 0;
            min-height: auto;
            padding: 15px;
          }

          .sidebar nav {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .sidebar-brand {
            padding-bottom: 15px;
            margin-bottom: 14px;
          }

          .sidebar-footer {
            display: none;
          }
        }
      `}</style>

      <div className="sidebar-brand">
        <h2>SocialFlow</h2>
        <span>Real Estate CRM</span>
      </div>

      <nav aria-label="Main navigation">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-link ${
              activePage === item.id ? "active" : ""
            }`}
            onClick={() => onNavigate(item.id)}
            aria-current={activePage === item.id ? "page" : undefined}
          >
            <span
              className="sidebar-icon"
              style={{ color: item.color }}
            >
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>SocialFlow CRM</span>
        <small>Management workspace</small>
      </div>
    </aside>
  );
}
