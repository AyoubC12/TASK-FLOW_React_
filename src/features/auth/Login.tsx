import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth'
import type { User } from './authReducer'
import { unwrapJsonServerList } from '../../api/jsonServer'
import styles from './Login.module.css'

export default function Login() {
  const { state, dispatch } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    dispatch({ type: 'LOGIN_START' })
    try {
      const q = encodeURIComponent(email.trim())
      const res = await fetch(`http://localhost:4000/users?email=${q}`)
      if (!res.ok) {
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur de connexion au serveur' })
        return
      }
      const users = unwrapJsonServerList<User & { password: string }>(await res.json())
      const row = users.find(
        (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase(),
      )
      if (!row || row.password !== password) {
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Email ou mot de passe incorrect' })
        return
      }
      const user: User = { id: row.id, email: row.email, name: row.name }
      dispatch({ type: 'LOGIN_SUCCESS', payload: user })
      const from = (location.state as { from?: string } | null)?.from ?? '/dashboard'
      navigate(from, { replace: true })
    } catch {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur de connexion au serveur' })
    }
  }
   return (
     <div className={styles.container}>
     <form className={styles.form} onSubmit={handleSubmit}>
     <h1 className={styles.title}>TaskFlow</h1>
     <p className={styles.subtitle}>Connectez-vous pour continuer</p>
     {state.error && <div className={styles.error}>{state.error}</div>}
   <input
     type="email"
     placeholder="Email"
     value={email}
     onChange={e => setEmail(e.target.value)}
     className={styles.input}
     required
     />
   <input
     type="password"
     placeholder="Mot de passe"
     value={password}
     onChange={e => setPassword(e.target.value)}
     className={styles.input}
     required
     />
     <button
     type="submit"
     className={styles.button}
     disabled={state.loading}
     >
     {state.loading ? 'Connexion...' : 'Se connecter'}
     </button>
     </form>
     </div>
     );
    }
    