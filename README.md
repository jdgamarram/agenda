# Agenda

Aplicación web de agenda personal con gestión de contactos y citas.

## Stack

- **Frontend:** Vue 3 + Vite + Pinia + Vue Router
- **Backend:** Node.js + Express + SQLite (better-sqlite3)
- **Autenticación:** JWT + bcryptjs

## Funcionalidades

- Registro e inicio de sesión de usuarios
- CRUD de contactos con teléfonos, emails, etiquetas y grupos
- CRUD de citas con fecha, hora, duración, notas y contactos asociados
- Vista de calendario de citas
- Búsqueda de contactos

## Estructura

```
backend/            # API REST (Express + SQLite)
  src/
    db.js           # Configuración e inicialización de BD
    index.js        # Punto de entrada del servidor
    middleware/
      auth.js       # Middleware JWT
    routes/
      auth.js       # POST /api/auth/register, /api/auth/login
      contacts.js   # CRUD /api/contacts
      appointments.js # CRUD /api/appointments
frontend/           # SPA (Vue 3 + Vite)
  src/
    api/
      axios.js      # Configuración de Axios
    router/
      index.js      # Definición de rutas
    stores/
      auth.js       # Store de Pinia (auth)
      contacts.js   # Store de Pinia (contacts)
      appointments.js # Store de Pinia (appointments)
    views/
      LoginView.vue
      RegisterView.vue
      ContactsList.vue
      ContactForm.vue
      AppointmentsCalendar.vue
      AppointmentForm.vue
```

## Ejecución

```bash
# Backend
cd backend
npm install
npm run dev      # http://localhost:3000

# Frontend
cd frontend
npm install
npm run dev      # http://localhost:5173
```