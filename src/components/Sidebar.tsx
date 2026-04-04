import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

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
      <nav className={styles.nav}>
        <h2 className={styles.sectionTitle}>Projets</h2>
        <ul className={styles.list}>
          {projects.map((p) => (
            <li key={p.id}>
              <NavLink
                to={`/projects/${p.id}`}
                className={({ isActive }) =>
                  `${styles.item} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.dot} style={{ background: p.color }} />
                {p.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
