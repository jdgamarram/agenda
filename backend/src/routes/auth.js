import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { getDb } from '../db.js'
import { generateToken } from '../middleware/auth.js'

export const authRouter = Router()

authRouter.post('/register', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son requeridos' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Formato de email inválido' })
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' })
  }

  const db = getDb()

  const existing = db.prepare('SELECT id FROM usuarios WHERE email = ?').get(email)
  if (existing) {
    return res.status(409).json({ error: 'El email ya está registrado' })
  }

  const password_hash = bcrypt.hashSync(password, 10)
  const result = db.prepare('INSERT INTO usuarios (email, password_hash) VALUES (?, ?)').run(email, password_hash)

  res.status(201).json({ id: result.lastInsertRowid, email })
})

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son requeridos' })
  }

  const db = getDb()
  const user = db.prepare('SELECT id, email, password_hash, nombre FROM usuarios WHERE email = ?').get(email)

  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Credenciales inválidas' })
  }

  const token = generateToken(user.id)

  res.json({
    token,
    user: { id: user.id, email: user.email, nombre: user.nombre }
  })
})
