import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

type Project = { id: string; name: string; color: string };

type SidebarProps = {
  projects: Project[];
  isOpen: boolean;
  onRename?: (project: Project) => void;
  onDelete?: (id: string) => void;
};

export default function Sidebar({
  projects,
  isOpen,
  onRename,
  onDelete,
}: SidebarProps) {
  const showActions = Boolean(onRename || onDelete);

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
            <li key={p.id} className={styles.row}>
              <NavLink
                to={`/projects/${p.id}`}
                className={({ isActive }) =>
                  `${styles.item} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.dot} style={{ background: p.color }} />
                <span className={styles.linkText}>{p.name}</span>
              </NavLink>
              {showActions ? (
                <span className={styles.actions}>
                  {onRename ? (
                    <button
                      type="button"
                      className={styles.iconBtn}
                      aria-label="Renommer"
                      onClick={(e) => {
                        e.preventDefault();
                        onRename(p);
                      }}
                    >
                      ✎
                    </button>
                  ) : null}
                  {onDelete ? (
                    <button
                      type="button"
                      className={styles.iconBtn}
                      aria-label="Supprimer"
                      onClick={(e) => {
                        e.preventDefault();
                        onDelete(p.id);
                      }}
                    >
                      ×
                    </button>
                  ) : null}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
