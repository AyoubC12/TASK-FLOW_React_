import { useState } from 'react'
import { Container, Card, Form, Button, Alert } from 'react-bootstrap'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './auth/useAuth'
import type { User } from './auth/authReducer'
import { unwrapJsonServerList } from '../api/jsonServer'

export default function LoginBS() {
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
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: 'Email ou mot de passe incorrect',
        })
        return
      }
      const user: User = { id: row.id, email: row.email, name: row.name }
      dispatch({ type: 'LOGIN_SUCCESS', payload: user })
      const from =
        (location.state as { from?: string } | null)?.from ?? '/dashboard'
      navigate(from, { replace: true })
    } catch {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur de connexion au serveur' })
    }
  }

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ height: '100vh' }}
    >
      <Card style={{ maxWidth: 400, width: '100%' }}>
        <Card.Body>
          <Card.Title className="text-center mb-2" style={{ color: '#1B8C3E' }}>
            TaskFlow
          </Card.Title>
          <p className="text-center text-muted mb-3">Connectez-vous pour continuer</p>
          {state.error && <Alert variant="danger">{state.error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>
            <Button
              type="submit"
              className="w-100"
              style={{ backgroundColor: '#1B8C3E', borderColor: '#1B8C3E' }}
              disabled={state.loading}
            >
              {state.loading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}
