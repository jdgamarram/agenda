## Context

Aplicación web de agenda personal (SPA) con Vue 3 en el frontend y Node.js + Express en el backend. Base de datos SQLite. Autenticación JWT. API REST.

## Goals / Non-Goals

**Goals:**
- CRUD completo de contactos con teléfonos múltiples, emails múltiples, etiquetas y grupos
- CRUD completo de citas con asociación M:N a contactos
- Vista de calendario (mensual/semanal) para citas
- Autenticación JWT con registro y login
- Búsqueda en vivo de contactos en el frontend
- Diseño responsivo

**Non-Goals:**
- Sincronización multi-dispositivo (no hay server centralizado, cada instancia es autónoma)
- Notificaciones push o recordatorios por email
- Exportación/importación de datos
- Versión mobile nativa (la web app será responsiva)

## Decisions

### Frontend: Vue 3 + Composition API + Pinia
- **Decisión**: Vue 3 con Composition API (`<script setup>`) y Pinia para estado global
- **Razón**: Composition API es el estándar moderno de Vue. Pinia es el reemplazo oficial de Vuex, más simple y con mejor soporte TypeScript.
- **Alternativa considerada**: Vuex — más verboso, menos mantenido activamente.

### Backend: Node.js + Express + mejor-sqlite3
- **Decisión**: Express con `better-sqlite3` (síncrono, más rápido que sqlite3)
- **Razón**: Express es mínimo y predecible. `better-sqlite3` es 5x más rápido que la alternativa asíncrona y simplifica el código al ser síncrono.
- **Alternativa considerada**: Fastify — más rápido pero con ecosistema más pequeño. SQLite con `sql.js` — WASM, útil para browser pero sin ventajas en Node.

### Autenticación: JWT con bcrypt
- **Decisión**: JWT almacenado en el frontend (localStorage), bcrypt para hash de contraseñas
- **Razón**: Stateless, no requiere sesiones en servidor. bcrypt es el estándar industrial.
- **Alternativa considerada**: Sesiones con cookies — más seguro contra XSS pero requiere estado en servidor. Preferimos simplicidad para una app personal.

### Base de datos: SQLite embebido
- **Decisión**: SQLite en un solo archivo (`data/agenda.db`)
- **Razón**: Cero configuración, no requiere servidor de base de datos. Ideal para app personal.
- **Alternativa considerada**: PostgreSQL — overkill para una app mono-usuario con datos locales.

### API Design: REST convencional
- **Decisión**: Endpoints REST con nomenclatura `/api/contacts`, `/api/appointments`, `/api/auth`
- **Razón**: Simple, predecible, bien soportado por herramientas. CRUD se mapea naturalmente a REST.

### Estructura de proyecto: Monorepo con carpetas separadas
- **Decisión**: `frontend/` y `backend/` en la raíz del proyecto, cada uno con su `package.json`
- **Razón**: Clara separación de responsabilidades. Cada entorno se construye y despliega independientemente.

## Risks / Trade-offs

- **[Rendimiento]** SQLite no soporta concurrencia pesada → Mitigación: app personal, un solo usuario. No es un problema real.
- **[Seguridad]** JWT en localStorage es vulnerable a XSS → Mitigación: sanitizar inputs, escapar outputs. Para app personal el riesgo es bajo.
- **[Portabilidad]** Los datos están en un archivo local → Mitigación: el archivo .db es fácil de respaldar/copiar. El usuario es responsable de sus backups.
