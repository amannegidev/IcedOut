# Iced-out-react

## Development

This project includes a simple Express backend.

### Run both frontend and backend

1. Install dependencies:
   - `npm install`
2. Start both servers:
   - `npm run dev:all`

Frontend runs on `http://localhost:5173`. Backend runs on `http://localhost:5000`. API requests from the client to `/api/*` are proxied to the backend during development.

### Run separately
- Frontend only: `npm run dev`
- Backend only: `npm run dev:server`
