# Multi-Step Form Application (React + TypeScript)

A scalable, production-level multi-step form built using modern frontend technologies.

This application focuses on implementing real-world frontend engineering patterns such as centralized state handling, schema-driven validation (including asynchronous checks), guarded navigation between steps, conditional UI rendering, accessibility compliance, automated testing, and containerized deployment.

---

## Features

* Step-based form navigation with protected client-side routes
* Global form data handled using Zustand for predictable state updates
* Schema-based validation using Zod with both synchronous rules and asynchronous email verification
* Dynamic fields rendered conditionally based on employment selection
* Accessibility-focused interface with proper ARIA attributes and keyboard support
* Responsive design implemented using Tailwind CSS
* Unit testing using Vitest to validate core form logic
* Lightweight Node-based mock API for backend simulation
* Dockerized setup with Docker Compose for streamlined development

---

## Tech Stack

* React + TypeScript + Vite
* Zustand (State Management)
* React Hook Form + Zod (Form Handling & Validation)
* Tailwind CSS (Styling & Layout)
* Vitest + Testing Library (Testing)
* Docker + Docker Compose (Containerization)

---

## Run Locally (Docker)

Clone the repository and execute the following commands from the root directory:

```bash
docker-compose build --no-cache
docker-compose up
```

After successful startup:

Frontend:

```
http://localhost:4000
```

Mock API:

```
http://localhost:3001/users
```

Both services will start simultaneously through Docker Compose.

---

## Run Unit Tests

To execute all unit tests, run:

```bash
npx vitest
```

This command runs tests covering validation logic, state updates, and conditional UI behavior.

---

## Accessibility

Accessibility enhancements included in this project:

* Initial focus placed on the first input field for improved usability
* Automatic focus shift to the first validation error
* ARIA attributes such as `role="alert"` and `aria-describedby` for clear error communication
* Complete keyboard operability across all steps
* Use of semantic HTML elements for better screen reader compatibility

These measures contribute toward meeting WCAG 2.1 AA accessibility standards.

---

## Project Structure

```
src/
components/    # Shared and reusable UI elements
forms/         # Individual step components
routes/        # Application routing configuration
store/         # Zustand state logic
validation/    # Zod validation schemas
services/      # API interaction logic
tests/         # Unit test implementations
```

---

## Screenshots

### Desktop Form

![Desktop](screenshots/desktop-form.png)

### Validation Errors

![Validation](screenshots/validation-error.png)

---

## Environment Variables

Create a `.env` file based on the provided `.env.example`:

```
VITE_API_URL=http://localhost:3001
```

This variable defines the base URL for API communication.

---

## Docker Services

The application runs as two coordinated services:

* Frontend application powered by React + Vite (Port 4000)
* Mock API server built with Node (Port 3001)

Both services are managed through Docker Compose and can be started with a single command.

---

## Summary

This project highlights:

* Structured multi-step form architecture
* Comprehensive client-side validation (synchronous and asynchronous)
* Dynamic rendering of dependent fields
* Accessible and responsive UI design
* Centralized state management using Zustand
* Automated unit testing for reliability
* Containerized workflow for consistent development environments

Developed as part of an advanced frontend engineering evaluation to demonstrate practical application of modern frontend best practices.

