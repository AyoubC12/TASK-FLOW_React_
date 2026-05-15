'use server'

import fs from 'fs'
import path from 'path'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const DB_PATH = path.join(process.cwd(), 'db.json')

type UserRow = { email: string; password: string; name: string }

export async function login(
  _prevState: { error?: string } | null,
  formData: FormData,
) {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  let users: UserRow[] = []
  try {
    const data = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8')) as {
      users?: UserRow[]
    }
    users = data.users ?? []
  } catch {
    return { error: 'Impossible de lire la base utilisateurs' }
  }

  const user = users.find(
    (u) => u.email.trim().toLowerCase() === email.toLowerCase(),
  )
  if (!user || user.password !== password) {
    return { error: 'Email ou mot de passe incorrect' }
  }

  const cookieStore = await cookies()
  cookieStore.set(
    'session',
    JSON.stringify({
      email: user.email,
      name: user.name,
      role: 'admin',
    }),
    {
      httpOnly: true,
      secure: false,
      maxAge: 3600,
      path: '/',
    },
  )

  redirect('/dashboard')
}

export async function logoutAction() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  redirect('/login')
}
