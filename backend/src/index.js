import express from 'express'
import cors from 'cors'
import { initDb } from './db.js'
import { authRouter } from './routes/auth.js'
import { contactsRouter } from './routes/contacts.js'
import { appointmentsRouter } from './routes/appointments.js'
import { authMiddleware } from './middleware/auth.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

initDb()

app.use('/api/auth', authRouter)
app.use('/api/contacts', authMiddleware, contactsRouter)
app.use('/api/appointments', authMiddleware, appointmentsRouter)

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
