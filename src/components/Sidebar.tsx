type Project = { id: string; name: string; color: string };

type SidebarProps = {
  projects: Project[];
  isOpen: boolean;
};

export default function Sidebar({ projects, isOpen }: SidebarProps) {
  return (
    <aside
      style={{
        width: isOpen ? 260 : 0,
        minWidth: isOpen ? 260 : 0,
        transition: 'width 0.2s ease, min-width 0.2s ease',
        overflow: 'hidden',
        borderRight: isOpen ? '1px solid #e5e5e5' : 'none',
        background: '#fafafa',
      }}
    >
      <nav style={{ padding: '1rem', width: 260 }}>
        <h2
          style={{
            margin: '0 0 0.75rem',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#888',
          }}
        >
          Projets
        </h2>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {projects.map((p) => (
            <li
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 0',
                fontSize: '0.95rem',
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: p.color,
                  flexShrink: 0,
                }}
              />
              {p.name}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
