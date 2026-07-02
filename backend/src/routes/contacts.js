import { Router } from 'express'
import { getDb } from '../db.js'

export const contactsRouter = Router()

contactsRouter.get('/', (req, res) => {
  const db = getDb()
  const { q } = req.query

  let contactos
  if (q) {
    contactos = db.prepare(
      'SELECT * FROM contactos WHERE usuario_id = ? AND nombre LIKE ? ORDER BY nombre'
    ).all(req.usuarioId, `%${q}%`)
  } else {
    contactos = db.prepare(
      'SELECT * FROM contactos WHERE usuario_id = ? ORDER BY nombre'
    ).all(req.usuarioId)
  }

  const getId = db.prepare('SELECT * FROM telefonos WHERE contacto_id = ?')
  const getEmails = db.prepare('SELECT * FROM emails WHERE contacto_id = ?')
  const getEtiquetas = db.prepare(
    'SELECT e.* FROM etiquetas e JOIN contacto_etiqueta ce ON e.id = ce.etiqueta_id WHERE ce.contacto_id = ?'
  )
  const getGrupos = db.prepare(
    'SELECT g.* FROM grupos g JOIN contacto_grupo cg ON g.id = cg.grupo_id WHERE cg.contacto_id = ?'
  )

  const result = contactos.map(c => ({
    ...c,
    telefonos: getId.all(c.id),
    emails: getEmails.all(c.id),
    etiquetas: getEtiquetas.all(c.id),
    grupos: getGrupos.all(c.id)
  }))

  res.json(result)
})

contactsRouter.get('/:id', (req, res) => {
  const db = getDb()
  const contacto = db.prepare('SELECT * FROM contactos WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuarioId)

  if (!contacto) {
    return res.status(404).json({ error: 'Contacto no encontrado' })
  }

  contacto.telefonos = db.prepare('SELECT * FROM telefonos WHERE contacto_id = ?').all(contacto.id)
  contacto.emails = db.prepare('SELECT * FROM emails WHERE contacto_id = ?').all(contacto.id)
  contacto.etiquetas = db.prepare(
    'SELECT e.* FROM etiquetas e JOIN contacto_etiqueta ce ON e.id = ce.etiqueta_id WHERE ce.contacto_id = ?'
  ).all(contacto.id)
  contacto.grupos = db.prepare(
    'SELECT g.* FROM grupos g JOIN contacto_grupo cg ON g.id = cg.grupo_id WHERE cg.contacto_id = ?'
  ).all(contacto.id)

  res.json(contacto)
})

contactsRouter.post('/', (req, res) => {
  const { nombre, telefonos, emails, etiquetas, grupos } = req.body

  if (!nombre || !nombre.trim()) {
    return res.status(400).json({ error: 'El nombre es requerido' })
  }

  const db = getDb()

  const insertTel = db.prepare('INSERT INTO telefonos (contacto_id, numero, tipo) VALUES (?, ?, ?)')
  const insertEmail = db.prepare('INSERT INTO emails (contacto_id, email, tipo) VALUES (?, ?, ?)')
  const insertEtiqueta = db.prepare('INSERT INTO contacto_etiqueta (contacto_id, etiqueta_id) VALUES (?, ?)')
  const insertGrupo = db.prepare('INSERT INTO contacto_grupo (contacto_id, grupo_id) VALUES (?, ?)')

  const transaction = db.transaction(() => {
    const result = db.prepare('INSERT INTO contactos (nombre, usuario_id) VALUES (?, ?)').run(nombre.trim(), req.usuarioId)
    const contactoId = result.lastInsertRowid

    if (telefonos && Array.isArray(telefonos)) {
      for (const tel of telefonos) {
        insertTel.run(contactoId, tel.numero, tel.tipo || null)
      }
    }

    if (emails && Array.isArray(emails)) {
      for (const em of emails) {
        insertEmail.run(contactoId, em.email, em.tipo || null)
      }
    }

    if (etiquetas && Array.isArray(etiquetas)) {
      for (const etiquetaId of etiquetas) {
        insertEtiqueta.run(contactoId, etiquetaId)
      }
    }

    if (grupos && Array.isArray(grupos)) {
      for (const grupoId of grupos) {
        insertGrupo.run(contactoId, grupoId)
      }
    }

    return contactoId
  })

  const contactoId = transaction()

  const contacto = db.prepare('SELECT * FROM contactos WHERE id = ?').get(contactoId)
  contacto.telefonos = db.prepare('SELECT * FROM telefonos WHERE contacto_id = ?').all(contactoId)
  contacto.emails = db.prepare('SELECT * FROM emails WHERE contacto_id = ?').all(contactoId)
  contacto.etiquetas = db.prepare(
    'SELECT e.* FROM etiquetas e JOIN contacto_etiqueta ce ON e.id = ce.etiqueta_id WHERE ce.contacto_id = ?'
  ).all(contactoId)
  contacto.grupos = db.prepare(
    'SELECT g.* FROM grupos g JOIN contacto_grupo cg ON g.id = cg.grupo_id WHERE cg.contacto_id = ?'
  ).all(contactoId)

  res.status(201).json(contacto)
})

contactsRouter.put('/:id', (req, res) => {
  const { nombre, telefonos, emails, etiquetas, grupos } = req.body
  const db = getDb()

  const contacto = db.prepare('SELECT * FROM contactos WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuarioId)
  if (!contacto) {
    return res.status(404).json({ error: 'Contacto no encontrado' })
  }

  if (nombre !== undefined && !nombre.trim()) {
    return res.status(400).json({ error: 'El nombre no puede estar vacío' })
  }

  const transaction = db.transaction(() => {
    if (nombre !== undefined) {
      db.prepare('UPDATE contactos SET nombre = ?, updated_at = datetime(\'now\') WHERE id = ?').run(nombre.trim(), req.params.id)
    }

    if (telefonos !== undefined) {
      db.prepare('DELETE FROM telefonos WHERE contacto_id = ?').run(req.params.id)
      const insertTel = db.prepare('INSERT INTO telefonos (contacto_id, numero, tipo) VALUES (?, ?, ?)')
      for (const tel of telefonos) {
        insertTel.run(req.params.id, tel.numero, tel.tipo || null)
      }
    }

    if (emails !== undefined) {
      db.prepare('DELETE FROM emails WHERE contacto_id = ?').run(req.params.id)
      const insertEmail = db.prepare('INSERT INTO emails (contacto_id, email, tipo) VALUES (?, ?, ?)')
      for (const em of emails) {
        insertEmail.run(req.params.id, em.email, em.tipo || null)
      }
    }

    if (etiquetas !== undefined) {
      db.prepare('DELETE FROM contacto_etiqueta WHERE contacto_id = ?').run(req.params.id)
      const insertEt = db.prepare('INSERT INTO contacto_etiqueta (contacto_id, etiqueta_id) VALUES (?, ?)')
      for (const etiquetaId of etiquetas) {
        insertEt.run(req.params.id, etiquetaId)
      }
    }

    if (grupos !== undefined) {
      db.prepare('DELETE FROM contacto_grupo WHERE contacto_id = ?').run(req.params.id)
      const insertGr = db.prepare('INSERT INTO contacto_grupo (contacto_id, grupo_id) VALUES (?, ?)')
      for (const grupoId of grupos) {
        insertGr.run(req.params.id, grupoId)
      }
    }
  })

  transaction()

  const updated = db.prepare('SELECT * FROM contactos WHERE id = ?').get(req.params.id)
  updated.telefonos = db.prepare('SELECT * FROM telefonos WHERE contacto_id = ?').all(req.params.id)
  updated.emails = db.prepare('SELECT * FROM emails WHERE contacto_id = ?').all(req.params.id)
  updated.etiquetas = db.prepare(
    'SELECT e.* FROM etiquetas e JOIN contacto_etiqueta ce ON e.id = ce.etiqueta_id WHERE ce.contacto_id = ?'
  ).all(req.params.id)
  updated.grupos = db.prepare(
    'SELECT g.* FROM grupos g JOIN contacto_grupo cg ON g.id = cg.grupo_id WHERE cg.contacto_id = ?'
  ).all(req.params.id)

  res.json(updated)
})

contactsRouter.delete('/:id', (req, res) => {
  const db = getDb()
  const contacto = db.prepare('SELECT * FROM contactos WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuarioId)

  if (!contacto) {
    return res.status(404).json({ error: 'Contacto no encontrado' })
  }

  // CASCADE handles telefonos, emails, contacto_etiqueta, contacto_grupo, cita_contacto
  db.prepare('DELETE FROM contactos WHERE id = ?').run(req.params.id)

  res.json({ message: 'Contacto eliminado' })
})
