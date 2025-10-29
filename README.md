# Resume Optimizer — Mini Project (Gemini)

Structure:

- backend/ -> Express + postgresql + Gemini integration
- frontend/ -> Next.js minimal dashboard

IMPORTANT:

- This scaffold uses Google Gemini (Generative Language API). You must set GEMINI_API_KEY and (optionally) GEMINI_MODEL in backend/.env
- Needs NeonDB url aswell.
- Add a port number aswell

How to run (backend):

1. cd backend
2. cp .env.example .env # edit .env and add your GEMINI_API_KEY and NEON_DB
3. npm install
4. npm run dev

How to run (frontend):

1. cd frontend
2. cp .env.local.example .env.local
3. npm install
4. npm run dev

