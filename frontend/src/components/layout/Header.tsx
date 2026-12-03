
interface HeaderProps {
  title: string;
  username?: string;
  onLogout: () => void;
}

export default function Header({
  title,
  username = "User",
  onLogout,
}: HeaderProps) {
  return (
    <header className="app-header">
      <style>{`
        .app-header {
          min-height: 88px;
          padding: 18px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          flex-wrap: wrap;
          background: linear-gradient(
            110deg,
            #ffffff,
            #eef2ff,
            #f5f3ff
          );
          border-bottom: 1px solid #ddd6fe;
          box-shadow: 0 4px 18px #312e810d;
        }

        .app-header h1 {
          margin: 0;
          font-size: 23px;
          font-weight: 850;
          letter-spacing: -.5px;
          color: #312e81;
        }

        .app-header p {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 13px;
        }

        .header-user {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .header-user span {
          background: #e0e7ff;
          border: 1px solid #c7d2fe;
          color: #4338ca;
          padding: 10px 16px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 800;
        }

        .header-user button {
          border: 0;
          border-radius: 9px;
          padding: 11px 18px;
          background: linear-gradient(135deg, #ef4444, #e11d48);
          color: white;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .header-user button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px #e11d4840;
        }

        @media (max-width: 600px) {
          .app-header {
            padding: 16px;
          }

          .app-header h1 {
            font-size: 20px;
          }
        }
      `}</style>

      <div>
        <h1>{title}</h1>
        <p>SocialFlow CRM Management Workspace</p>
      </div>

      <div className="header-user">
        <span>👤 {username}</span>

        <button type="button" onClick={onLogout}>
          Logout ↗
        </button>
      </div>
    </header>
  );
}
