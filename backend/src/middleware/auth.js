import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'agenda-secret-key-2026'

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token requerido' })
  }

  const token = header.split(' ')[1]

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.usuarioId = decoded.id
    next()
  } catch {
    return res.status(401).json({ error: 'Token inválido o expirado' })
  }
}

export function generateToken(usuarioId) {
  return jwt.sign({ id: usuarioId }, JWT_SECRET, { expiresIn: '7d' })
}
