# Biblioteca Frontend

Minimal React + Vite frontend for the Biblioteca backend.

Prerequisites

- Node 18+ and npm
- Backend running at `http://localhost:8080`

Setup

```bash
cd frontend
npm install
npm run dev
```

Notes

- The app runs by default on `http://localhost:4200` (configured in `vite.config.js`).
- CORS on the backend must allow `http://localhost:3000` or `http://localhost:4200` (configured in the project).
- Login uses `POST /api/v1/auth/login` and stores the `accessToken` in `localStorage`.

Limitations

- Borrower and branch lists are not exposed by backend APIs; the loan form requires numeric IDs.
- This is a minimal admin-style UI for demonstration and local development.
