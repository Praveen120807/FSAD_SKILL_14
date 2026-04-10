# Skill 14 - User Authentication & Session Management

This repository contains a full-stack demo for user registration, login, protected pages, profile lookup, and logout.

## Structure

- `frontend/` - React app built with Vite
- `backend/` - Spring Boot API

## Backend

The backend uses an in-memory user store for the workbook/demo flow.

### Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users/{id}`

## Frontend

The frontend stores the logged-in user in `localStorage`, protects the Home and Profile pages, and clears session data on logout.

## Run

Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

The frontend expects the backend at `http://localhost:8080`.

## Viva Answers

1. `localStorage` keeps data until it is cleared manually; `sessionStorage` clears it when the tab or browser session ends.
2. The app stores the logged-in user id or username, then uses that value to call a backend profile endpoint.
3. Browser storage keeps the session state available across page refreshes and navigation.
4. Protected pages prevent unauthenticated access to private application routes.
5. Logout clears the stored user data and redirects the user back to the login page.

