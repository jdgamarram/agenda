## Why

Aplicación web de agenda personal que unifica contactos y citas en un solo lugar. No existe una solución simple, local y sin dependencias externas que permita gestionar contactos con etiquetas/grupos y citas con vista de calendario, todo con autenticación propia y datos en SQLite.

## What Changes

- Nueva aplicación web completa (frontend Vue 3 SPA + backend Node/Express + SQLite)
- CRUD de contactos con campos: nombre, teléfonos múltiples, emails múltiples, etiquetas y grupos
- CRUD de citas con: título, fecha, hora, duración, notas, y asociación M:N con contactos
- Autenticación de usuarios (registro, login, JWT)
- Vista de calendario para visualizar y gestionar citas
- API REST protegida por JWT

## Capabilities

### New Capabilities
- `contacts`: CRUD de contactos con nombre (requerido), teléfonos múltiples, emails múltiples, etiquetas y grupos. Búsqueda en vivo en el frontend.
- `appointments`: CRUD de citas con título, fecha, hora, duración, notas opcionales. Asociación muchos-a-muchos con contactos. Vista de calendario.
- `user-auth`: Registro de usuarios, login, generación y validación de tokens JWT, middleware de autenticación para rutas protegidas.

### Modified Capabilities
<!-- No existing capabilities to modify — proyecto nuevo -->

## Impact

- Nuevo proyecto frontend en Vue 3 (Composition API) con Vue Router, Pinia para estado
- Nuevo proyecto backend en Node.js con Express, mejor-sqlite3, bcrypt, jsonwebtoken
- Base de datos SQLite local (un archivo .db por instancia)
- Todas las rutas de API (excepto login/register) protegidas por JWT
- Dependencias nuevas en package.json (frontend y backend)
