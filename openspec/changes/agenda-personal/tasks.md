## 1. Backend: Setup

- [x] 1.1 Initialize backend project with `npm init` and install dependencies: express, better-sqlite3, bcryptjs, jsonwebtoken, cors
- [x] 1.2 Create Express server entry point (`src/index.js`) with CORS and JSON middleware
- [x] 1.3 Create SQLite database initialization script with schema for all tables (usuarios, contactos, telefonos, emails, etiquetas, contacto_etiqueta, grupos, contacto_grupo, citas, cita_contacto)
- [x] 1.4 Create JWT middleware for protected routes

## 2. Backend: Auth

- [x] 2.1 Implement `POST /api/auth/register` — validate email/password, hash password with bcrypt, insert user
- [x] 2.2 Implement `POST /api/auth/login` — validate credentials, return JWT token
- [x] 2.3 Add password validation (min 6 chars) and email format validation

## 3. Backend: Contacts CRUD

- [x] 3.1 Implement `GET /api/contacts` with optional `?q=` search parameter
- [x] 3.2 Implement `GET /api/contacts/:id`
- [x] 3.3 Implement `POST /api/contacts` with nested telefonos, emails, etiquetas, grupos
- [x] 3.4 Implement `PUT /api/contacts/:id` with full replacement of nested arrays
- [x] 3.5 Implement `DELETE /api/contacts/:id` with cascade removal of associations

## 4. Backend: Appointments CRUD

- [x] 4.1 Implement `GET /api/appointments` with optional `?desde=` and `?hasta=` filters
- [x] 4.2 Implement `GET /api/appointments/:id`
- [x] 4.3 Implement `POST /api/appointments` with associated contactos array
- [x] 4.4 Implement `PUT /api/appointments/:id` with contact association replacement
- [x] 4.5 Implement `DELETE /api/appointments/:id` with cascade removal of associations

## 5. Frontend: Setup

- [x] 5.1 Initialize Vue 3 project with Vite, install vue-router, pinia, and axios
- [x] 5.2 Set up Vue Router with routes: /login, /register, /contactos, /contactos/nuevo, /contactos/:id, /citas
- [x] 5.3 Set up Pinia store for auth state (token, user info)
- [x] 5.4 Create Axios instance with base URL and JWT interceptor
- [x] 5.5 Add route guards (redirect to /login if not authenticated)

## 6. Frontend: Auth views

- [x] 6.1 Create Login view with email/password form
- [x] 6.2 Create Register view with email/password/confirm form
- [x] 6.3 Implement auth store actions: login, register, logout, checkAuth

## 7. Frontend: Contacts views

- [x] 7.1 Create ContactsList view with search input and live-filtered card grid
- [x] 7.2 Create ContactForm view (reusable for create and edit) with fields for nombre, telefonos, emails, etiquetas, grupos
- [x] 7.3 Implement contacts store with actions: fetchAll, fetchOne, create, update, delete

## 8. Frontend: Appointments views

- [x] 8.1 Install and configure a calendar component (built-in calendar grid view)
- [x] 8.2 Create AppointmentsCalendar view with month view showing appointments
- [x] 8.3 Create AppointmentForm view with fields for titulo, fecha, hora, duracion, notas, and contact selector
- [x] 8.4 Implement appointments store with actions: fetchAll, fetchOne, create, update, delete

## 9. Polish

- [x] 9.1 Add navigation bar with links to Contactos, Citas, and logout button
- [x] 9.2 Style all views with consistent CSS (responsive design)
- [x] 9.3 Handle loading states and error messages in all views
- [x] 9.4 Test full flow: register → login → create contact → create appointment with contact → edit → delete
