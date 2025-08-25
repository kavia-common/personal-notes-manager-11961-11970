# Personal Notes Manager — Frontend (Next.js)

A modern, minimalistic web frontend for managing personal notes with:
- User authentication UI (email/password)
- Create, Read, Update, Delete (CRUD) notes
- Search notes
- Markdown editing and preview
- Responsive layout with sidebar, top navigation, list, editor, and preview

Color palette:
- Primary: #2D3748
- Secondary: #4FD1C5
- Accent: #ECC94B

## Tech Stack
- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Minimal custom Markdown renderer (can be swapped for remark/rehype)

## Environment Variables
Copy `.env.example` to `.env.local` and adjust as needed:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
# Enable real backend calls (off by default for demo):
NEXT_PUBLIC_AUTH_ENABLED=
NEXT_PUBLIC_BACKEND_ENABLED=
```

- When NEXT_PUBLIC_BACKEND_ENABLED is empty:
  - Notes are stored locally in browser localStorage (demo mode).
- When NEXT_PUBLIC_AUTH_ENABLED is empty:
  - Auth uses a demo flow and any credential works.

## Running the App

Install dependencies:
```
npm install
```

Start development server:
```
npm run dev
```

Build and run production:
```
npm run build
npm start
```

Open http://localhost:3000

## Project Structure
- src/app/page.tsx: Main notes UI (list, editor, preview)
- src/app/auth/page.tsx: Authentication UI
- src/components/*: Reusable UI components
- src/lib/api.ts: API client (auth + notes) with demo/localStorage fallback
- src/lib/config.ts: Environment-driven configuration
- src/app/globals.css: Theme and utility classes

## Backend Integration
This frontend targets a backend base URL read from:
- `process.env.NEXT_PUBLIC_API_BASE_URL` (default: http://localhost:5000/api)

Expected endpoints (illustrative):
- POST /auth/login
- POST /auth/register
- GET /notes?q=...&tag=...
- GET /notes/:id
- POST /notes
- PUT /notes/:id
- DELETE /notes/:id

Adjust `src/lib/api.ts` if your backend differs.

## Notes
- The markdown renderer is intentionally lightweight for the template; swap it with a robust library for advanced features or security needs.
- This template avoids adding extra dependencies unless necessary to keep the scaffold portable and simple.

## License
MIT
