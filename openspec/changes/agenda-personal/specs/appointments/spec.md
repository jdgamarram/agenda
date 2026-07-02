## ADDED Requirements

### Requirement: User can create an appointment
The system SHALL allow authenticated users to create appointments with a title, date, time, duration, optional notes, and associated contacts.

#### Scenario: Create an appointment with minimal fields
- **WHEN** the user sends a POST request to `/api/appointments` with `{ "titulo": "Reunion", "fecha": "2026-07-01", "hora": "10:00", "duracion": 60 }`
- **THEN** the system SHALL create the appointment and return `201`

#### Scenario: Create an appointment with associated contacts
- **WHEN** the user sends a POST request to `/api/appointments` with titulo, fecha, hora, duracion, and `contactos: [1, 2]`
- **THEN** the system SHALL create the appointment, link it to contacts 1 and 2, and return `201`

#### Scenario: Create an appointment without a title
- **WHEN** the user sends a POST request to `/api/appointments` without a titulo field
- **THEN** the system SHALL return `400` with a validation error

#### Scenario: Create an appointment without authentication
- **WHEN** an unauthenticated user sends a POST request to `/api/appointments`
- **THEN** the system SHALL return `401`

### Requirement: User can list appointments with calendar range
The system SHALL allow authenticated users to retrieve appointments, optionally filtered by date range for calendar view.

#### Scenario: List all appointments
- **WHEN** the user sends a GET request to `/api/appointments`
- **THEN** the system SHALL return `200` with an array of appointment objects

#### Scenario: List appointments by date range
- **WHEN** the user sends a GET request to `/api/appointments?desde=2026-07-01&hasta=2026-07-31`
- **THEN** the system SHALL return appointments within that date range

#### Scenario: Appointments include associated contacts
- **WHEN** the user lists appointments
- **THEN** each appointment SHALL include an array of associated contact objects (id + nombre)

### Requirement: User can view a single appointment
The system SHALL allow authenticated users to retrieve a specific appointment by ID.

#### Scenario: View existing appointment
- **WHEN** the user sends a GET request to `/api/appointments/1`
- **THEN** the system SHALL return `200` with the appointment and its associated contacts

#### Scenario: View non-existent appointment
- **WHEN** the user sends a GET request to `/api/appointments/999`
- **THEN** the system SHALL return `404`

### Requirement: User can update an appointment
The system SHALL allow authenticated users to update their appointments, including modifying associated contacts.

#### Scenario: Update appointment fields
- **WHEN** the user sends a PUT request to `/api/appointments/1` with updated titulo, fecha, hora, or duracion
- **THEN** the system SHALL update the appointment and return `200`

#### Scenario: Update associated contacts
- **WHEN** the user sends a PUT request to `/api/appointments/1` with an updated contactos array
- **THEN** the system SHALL replace all contact associations and return `200`

### Requirement: User can delete an appointment
The system SHALL allow authenticated users to delete their appointments.

#### Scenario: Delete existing appointment
- **WHEN** the user sends a DELETE request to `/api/appointments/1`
- **THEN** the system SHALL delete the appointment and its associations, then return `200`

#### Scenario: Delete non-existent appointment
- **WHEN** the user sends a DELETE request to `/api/appointments/999`
- **THEN** the system SHALL return `404`

### Requirement: Calendar view returns structured data
The system SHALL provide appointment data optimized for calendar rendering.

#### Scenario: Calendar endpoint returns grouped data
- **WHEN** the user requests `/api/appointments?desde=2026-07-01&hasta=2026-07-31`
- **THEN** each appointment SHALL include `id`, `titulo`, `fecha`, `hora`, `duracion`, `contactos`
