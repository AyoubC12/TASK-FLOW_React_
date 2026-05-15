import { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
} from '@mui/material'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth'
import type { User } from './authReducer'
import api from '../../api/axios'

export default function LoginMUI() {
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
      const { data } = await api.get(`/users?email=${q}`)
      const users = data as (User & { password: string })[]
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
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        bgcolor: '#f0f0f0',
      }}
    >
      <Card sx={{ maxWidth: 400, width: '100%' }}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 4 }}>
          <Typography variant="h4" align="center" sx={{ color: '#1B8C3E', fontWeight: 700 }}>
            TaskFlow
          </Typography>
          <Typography variant="body2" align="center" color="text.secondary">
            Connectez-vous pour continuer
          </Typography>
          {state.error && <Alert severity="error">{state.error}</Alert>}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Mot de passe"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={state.loading}
              sx={{ bgcolor: '#1B8C3E', '&:hover': { bgcolor: '#157a33' } }}
            >
              {state.loading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
