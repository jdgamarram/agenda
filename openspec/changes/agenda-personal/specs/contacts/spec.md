## ADDED Requirements

### Requirement: User can create a contact
The system SHALL allow authenticated users to create contacts with a required name and optional phone numbers, emails, tags, and groups.

#### Scenario: Create a contact with minimal fields
- **WHEN** the user sends a POST request to `/api/contacts` with `{ "nombre": "Juan Perez" }`
- **THEN** the system SHALL create the contact and return `201` with the contact object including an `id`

#### Scenario: Create a contact with all optional fields
- **WHEN** the user sends a POST request to `/api/contacts` with nombre, telefonos, emails, etiquetas, and grupos
- **THEN** the system SHALL create the contact with all associated data and return `201`

#### Scenario: Create a contact without a name
- **WHEN** the user sends a POST request to `/api/contacts` without a nombre field
- **THEN** the system SHALL return `400` with a validation error

#### Scenario: Create a contact without authentication
- **WHEN** an unauthenticated user sends a POST request to `/api/contacts`
- **THEN** the system SHALL return `401`

### Requirement: User can list and search contacts
The system SHALL allow authenticated users to retrieve their contacts with optional live search by name.

#### Scenario: List all contacts
- **WHEN** the user sends a GET request to `/api/contacts`
- **THEN** the system SHALL return `200` with an array of contact objects

#### Scenario: Search contacts by name
- **WHEN** the user sends a GET request to `/api/contacts?q=juan`
- **THEN** the system SHALL return `200` with contacts whose nombre contains "juan" (case-insensitive)

#### Scenario: Contacts are scoped to the authenticated user
- **WHEN** user A lists contacts
- **THEN** the system SHALL only return contacts owned by user A

### Requirement: User can view a single contact
The system SHALL allow authenticated users to retrieve a specific contact by ID.

#### Scenario: View existing contact
- **WHEN** the user sends a GET request to `/api/contacts/1`
- **THEN** the system SHALL return `200` with the contact object including all telefonos, emails, etiquetas, and grupos

#### Scenario: View non-existent contact
- **WHEN** the user sends a GET request to `/api/contacts/999`
- **THEN** the system SHALL return `404`

#### Scenario: View contact owned by another user
- **WHEN** the user sends a GET request to `/api/contacts/2` where contact 2 belongs to another user
- **THEN** the system SHALL return `404`

### Requirement: User can update a contact
The system SHALL allow authenticated users to update their contacts, including modifying associated phone numbers, emails, tags, and groups.

#### Scenario: Update contact name
- **WHEN** the user sends a PUT request to `/api/contacts/1` with `{ "nombre": "Juan Actualizado" }`
- **THEN** the system SHALL update the contact and return `200`

#### Scenario: Update contact phone numbers
- **WHEN** the user sends a PUT request to `/api/contacts/1` with an updated telefonos array
- **THEN** the system SHALL replace all phone numbers and return `200` with the updated contact

#### Scenario: Update non-existent contact
- **WHEN** the user sends a PUT request to `/api/contacts/999`
- **THEN** the system SHALL return `404`

### Requirement: User can delete a contact
The system SHALL allow authenticated users to delete their contacts.

#### Scenario: Delete existing contact
- **WHEN** the user sends a DELETE request to `/api/contacts/1`
- **THEN** the system SHALL delete the contact and return `200`

#### Scenario: Delete non-existent contact
- **WHEN** the user sends a DELETE request to `/api/contacts/999`
- **THEN** the system SHALL return `404`

#### Scenario: Deleting a contact removes associated appointments
- **WHEN** the user deletes a contact that is associated with one or more appointments
- **THEN** the system SHALL remove the associations from `cita_contacto` but SHALL NOT delete the appointments themselves
