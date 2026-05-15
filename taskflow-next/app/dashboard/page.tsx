import AddProjectForm from './AddProjectForm'
import { deleteProject, renameProject } from '../actions/projects'
import { serverOrigin } from '@/lib/server-origin'

interface Project {
  id: string
  name: string
  color: string
}

export default async function DashboardPage() {
  const origin = await serverOrigin()
  const res = await fetch(`${origin}/api/projects`, { cache: 'no-store' })
  const projects: Project[] = await res.json()

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>{projects.length} projets</p>
      <AddProjectForm />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {projects.map((p) => (
          <li
            key={p.id}
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              flexWrap: 'wrap',
              marginBottom: 8,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: p.color,
                display: 'inline-block',
              }}
            />
            <a href={`/projects/${p.id}`}>{p.name}</a>
            <form
              action={renameProject}
              style={{ display: 'flex', gap: 6, alignItems: 'center' }}
            >
              <input type="hidden" name="id" value={p.id} />
              <input type="hidden" name="color" value={p.color} />
              <input
                name="newName"
                defaultValue={p.name}
                required
                style={{
                  padding: 4,
                  width: 160,
                  borderRadius: 4,
                  border: '1px solid #ccc',
                }}
              />
              <button
                type="submit"
                style={{
                  fontSize: 12,
                  padding: '4px 8px',
                  cursor: 'pointer',
                  borderRadius: 4,
                  border: '1px solid #ccc',
                  background: '#f5f5f5',
                }}
              >
                Renommer
              </button>
            </form>
            <form action={deleteProject} style={{ display: 'inline' }}>
              <input type="hidden" name="id" value={p.id} />
              <button
                type="submit"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 18,
                }}
              >
                🗑
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  )
}
