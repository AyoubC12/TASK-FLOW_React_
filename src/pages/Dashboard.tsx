import { useState, useCallback } from 'react';
import { useAuth } from '../features/auth/useAuth';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import ProjectForm from '../components/ProjectForm';
import useProjects, {
  type Project,
} from '../hooks/useProjects';

export default function Dashboard() {
  const { state: authState, dispatch } = useAuth();
  const {
    projects,
    columns,
    loading,
    error,
    clearError,
    addProject,
    renameProject,
    deleteProject,
  } = useProjects();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const handleRename = useCallback(
    (project: Project) => {
      void renameProject(project);
    },
    [renameProject],
  );

  const handleDelete = useCallback(
    (id: string) => {
      void deleteProject(id);
    },
    [deleteProject],
  );

  if (loading) return <div style={{ padding: '2rem' }}>Chargement...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header
        title="TaskFlow"
        onMenuClick={() => setSidebarOpen((prev) => !prev)}
        userName={authState.user?.name}
        onLogout={() => dispatch({ type: 'LOGOUT' })}
      />
      {error && (
        <div
          style={{
            padding: '0.5rem 1rem',
            background: '#ffeef0',
            color: '#c62828',
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={clearError}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'inherit',
              cursor: 'pointer',
              fontSize: '1.1rem',
              lineHeight: 1,
              padding: '0 0.25rem',
            }}
            aria-label="Fermer"
          >
            ×
          </button>
        </div>
      )}
      <div
        style={{
          padding: '0.5rem 1rem',
          borderBottom: '1px solid #eee',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: '#fafafa',
        }}
      >
        {!showForm ? (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            style={{
              padding: '0.4rem 0.9rem',
              background: '#1b8c3e',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontSize: '0.9rem',
            }}
          >
            + Nouveau projet
          </button>
        ) : null}
      </div>
      {showForm ? (
        <div
          style={{
            padding: '0.75rem 1rem',
            borderBottom: '1px solid #eee',
            background: 'white',
          }}
        >
          <ProjectForm
            submitLabel="Créer"
            onCancel={() => setShowForm(false)}
            onSubmit={async (name, color) => {
              const ok = await addProject(name, color);
              if (ok) setShowForm(false);
            }}
          />
        </div>
      ) : null}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar
          projects={projects}
          isOpen={sidebarOpen}
          onRename={handleRename}
          onDelete={handleDelete}
        />
        <MainContent columns={columns} />
      </div>
    </div>
  );
}
