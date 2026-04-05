type HeaderProps = {
  title: string;
  onMenuClick: () => void;
  userName?: string;
  onLogout: () => void;
};

export default function Header({
  title,
  onMenuClick,
  userName,
  onLogout,
}: HeaderProps) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.75rem 1.25rem',
        background: '#1b8c3e',
        color: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
      }}
    >
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Menu"
        style={{
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          fontSize: '1.25rem',
          padding: '0.25rem',
        }}
      >
        ☰
      </button>
      <h1 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>
        {title}
      </h1>
      <div
        style={{
          marginLeft: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        {userName && (
          <span style={{ fontSize: '0.9rem', opacity: 0.95 }}>{userName}</span>
        )}
        <button
          type="button"
          onClick={onLogout}
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.35)',
            color: 'white',
            padding: '0.4rem 0.85rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.85rem',
          }}
        >
          Déconnexion
        </button>
      </div>
    </header>
  );
}
