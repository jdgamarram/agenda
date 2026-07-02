import { Router } from 'express'
import { getDb } from '../db.js'

export const appointmentsRouter = Router()

appointmentsRouter.get('/', (req, res) => {
  const db = getDb()
  const { desde, hasta } = req.query

  let citas
  if (desde && hasta) {
    citas = db.prepare(
      'SELECT * FROM citas WHERE usuario_id = ? AND fecha BETWEEN ? AND ? ORDER BY fecha, hora'
    ).all(req.usuarioId, desde, hasta)
  } else {
    citas = db.prepare(
      'SELECT * FROM citas WHERE usuario_id = ? ORDER BY fecha, hora'
    ).all(req.usuarioId)
  }

  const getContactos = db.prepare(
    'SELECT c.id, c.nombre FROM contactos c JOIN cita_contacto cc ON c.id = cc.contacto_id WHERE cc.cita_id = ?'
  )

  const result = citas.map(c => ({
    ...c,
    contactos: getContactos.all(c.id)
  }))

  res.json(result)
})

appointmentsRouter.get('/:id', (req, res) => {
  const db = getDb()
  const cita = db.prepare('SELECT * FROM citas WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuarioId)

  if (!cita) {
    return res.status(404).json({ error: 'Cita no encontrada' })
  }

  cita.contactos = db.prepare(
    'SELECT c.id, c.nombre FROM contactos c JOIN cita_contacto cc ON c.id = cc.contacto_id WHERE cc.cita_id = ?'
  ).all(cita.id)

  res.json(cita)
})

appointmentsRouter.post('/', (req, res) => {
  const { titulo, fecha, hora, duracion, notas, contactos } = req.body

  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ error: 'El título es requerido' })
  }
  if (!fecha || !hora || !duracion) {
    return res.status(400).json({ error: 'Fecha, hora y duración son requeridos' })
  }

  const db = getDb()

  const transaction = db.transaction(() => {
    const result = db.prepare(
      'INSERT INTO citas (titulo, fecha, hora, duracion, notas, usuario_id) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(titulo.trim(), fecha, hora, duracion, notas || null, req.usuarioId)

    const citaId = result.lastInsertRowid

    if (contactos && Array.isArray(contactos)) {
      const insertCc = db.prepare('INSERT INTO cita_contacto (cita_id, contacto_id) VALUES (?, ?)')
      for (const contactoId of contactos) {
        insertCc.run(citaId, contactoId)
      }
    }

    return citaId
  })

  const citaId = transaction()

  const cita = db.prepare('SELECT * FROM citas WHERE id = ?').get(citaId)
  cita.contactos = db.prepare(
    'SELECT c.id, c.nombre FROM contactos c JOIN cita_contacto cc ON c.id = cc.contacto_id WHERE cc.cita_id = ?'
  ).all(citaId)

  res.status(201).json(cita)
})

appointmentsRouter.put('/:id', (req, res) => {
  const { titulo, fecha, hora, duracion, notas, contactos } = req.body
  const db = getDb()

  const cita = db.prepare('SELECT * FROM citas WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuarioId)
  if (!cita) {
    return res.status(404).json({ error: 'Cita no encontrada' })
  }

  const transaction = db.transaction(() => {
    if (titulo !== undefined && !titulo.trim()) {
      throw new Error('El título no puede estar vacío')
    }

    db.prepare(
      `UPDATE citas SET
        titulo = COALESCE(?, titulo),
        fecha = COALESCE(?, fecha),
        hora = COALESCE(?, hora),
        duracion = COALESCE(?, duracion),
        notas = COALESCE(?, notas),
        updated_at = datetime('now')
      WHERE id = ?`
    ).run(titulo?.trim() || null, fecha || null, hora || null, duracion || null, notas !== undefined ? notas : null, req.params.id)

    if (contactos !== undefined) {
      db.prepare('DELETE FROM cita_contacto WHERE cita_id = ?').run(req.params.id)
      const insertCc = db.prepare('INSERT INTO cita_contacto (cita_id, contacto_id) VALUES (?, ?)')
      for (const contactoId of contactos) {
        insertCc.run(req.params.id, contactoId)
      }
    }
  })

  try {
    transaction()
  } catch (e) {
    return res.status(400).json({ error: e.message })
  }

  const updated = db.prepare('SELECT * FROM citas WHERE id = ?').get(req.params.id)
  updated.contactos = db.prepare(
    'SELECT c.id, c.nombre FROM contactos c JOIN cita_contacto cc ON c.id = cc.contacto_id WHERE cc.cita_id = ?'
  ).all(req.params.id)

  res.json(updated)
})

appointmentsRouter.delete('/:id', (req, res) => {
  const db = getDb()
  const cita = db.prepare('SELECT * FROM citas WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuarioId)

  if (!cita) {
    return res.status(404).json({ error: 'Cita no encontrada' })
  }

  db.prepare('DELETE FROM citas WHERE id = ?').run(req.params.id)

  res.json({ message: 'Cita eliminada' })
})
