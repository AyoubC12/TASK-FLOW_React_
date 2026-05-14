import { useState, useEffect } from 'react'
import { useAuth } from '../features/auth/useAuth'
import api from '../api/axios'

import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import MainContent from '../components/MainContent'
import ProjectForm from '../components/ProjectForm'

import styles from './Dashboard.module.css'

interface Project {
 id: string
 name: string
 color: string
}

interface Column {
 id: string
 title: string
 tasks: string[]
}

export default function Dashboard() {

 const { state: authState, dispatch } = useAuth()

 const [sidebarOpen, setSidebarOpen] = useState(true)
 const [projects, setProjects] = useState<Project[]>([])
 const [columns, setColumns] = useState<Column[]>([])
 const [loading, setLoading] = useState(true)

 const [showForm, setShowForm] = useState(false)

 // GET DATA
 useEffect(() => {

  async function fetchData() {

   try {

    const [projRes, colRes] = await Promise.all([
     api.get('/projects'),
     api.get('/columns')
    ])

    setProjects(projRes.data)
    setColumns(colRes.data)

   } catch (e) {

    console.error(e)

   } finally {

    setLoading(false)

   }

  }

  fetchData()

 }, [])

 // POST PROJECT
 async function addProject(name: string, color: string) {

  const { data } = await api.post('/projects', { name, color })

  setProjects(prev => [...prev, data])

 }

 // PUT RENAME PROJECT
 async function renameProject(id: string, name: string) {

  const project = projects.find(p => p.id === id)

  if (!project) return

  const { data } = await api.put(`/projects/${id}`, {
   ...project,
   name
  })

  setProjects(prev =>
   prev.map(p => (p.id === id ? data : p))
  )

 }

 // DELETE PROJECT
 async function deleteProject(id: string) {

  if (!window.confirm("Supprimer ce projet ?")) return

  await api.delete(`/projects/${id}`)

  setProjects(prev => prev.filter(p => p.id !== id))

 }

 if (loading) {

  return <div className={styles.loading}>Chargement...</div>

 }

 return (

  <div className={styles.layout}>

   <Header
    title="TaskFlow"
    onMenuClick={() => setSidebarOpen(p => !p)}
    userName={authState.user?.name}
    onLogout={() => dispatch({ type: 'LOGOUT' })}
   />

   <div className={styles.body}>

    <Sidebar
 projects={projects}
 isOpen={sidebarOpen}
 onRename={renameProject}
 onDelete={deleteProject}
/>

    <div className={styles.content}>

     <div className={styles.toolbar}>

      {!showForm ? (

       <button
        className={styles.addBtn}
        onClick={() => setShowForm(true)}
       >
        + Nouveau projet
       </button>

      ) : (

       <ProjectForm
        submitLabel="Créer"
        onSubmit={(name: string, color: string) => {
         addProject(name, color)
         setShowForm(false)
        }}
        onCancel={() => setShowForm(false)}
       />

      )}

     </div>

     <MainContent columns={columns} />

    </div>

   </div>

  </div>

 )

}