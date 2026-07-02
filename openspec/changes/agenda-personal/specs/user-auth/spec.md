## ADDED Requirements

### Requirement: User can register a new account
The system SHALL allow new users to register with an email and password.

#### Scenario: Successful registration
- **WHEN** the user sends a POST request to `/api/auth/register` with `{ "email": "user@example.com", "password": "securepass123" }`
- **THEN** the system SHALL create the user and return `201` with a success message

#### Scenario: Registration with existing email
- **WHEN** the user sends a POST request to `/api/auth/register` with an email that already exists
- **THEN** the system SHALL return `409` with an error message

#### Scenario: Registration with weak password
- **WHEN** the user sends a POST request to `/api/auth/register` with a password shorter than 6 characters
- **THEN** the system SHALL return `400` with a validation error

#### Scenario: Registration with invalid email
- **WHEN** the user sends a POST request to `/api/auth/register` with an invalid email format
- **THEN** the system SHALL return `400` with a validation error

### Requirement: User can log in
The system SHALL allow registered users to log in and receive a JWT token.

#### Scenario: Successful login
- **WHEN** the user sends a POST request to `/api/auth/login` with correct email and password
- **THEN** the system SHALL return `200` with a JWT token and user info

#### Scenario: Login with wrong password
- **WHEN** the user sends a POST request to `/api/auth/login` with incorrect password
- **THEN** the system SHALL return `401` with an error message

#### Scenario: Login with non-existent email
- **WHEN** the user sends a POST request to `/api/auth/login` with an email that is not registered
- **THEN** the system SHALL return `401` with an error message

### Requirement: JWT token protects API routes
The system SHALL require a valid JWT token for all `/api/contacts` and `/api/appointments` routes.

#### Scenario: Request without token
- **WHEN** the user sends a request to a protected route without an Authorization header
- **THEN** the system SHALL return `401`

#### Scenario: Request with invalid token
- **WHEN** the user sends a request to a protected route with an invalid or expired JWT
- **THEN** the system SHALL return `401`

#### Scenario: Request with valid token
- **WHEN** the user sends a request to a protected route with a valid JWT in the Authorization header
- **THEN** the system SHALL process the request and return the expected response
