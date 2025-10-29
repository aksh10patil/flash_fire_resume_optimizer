Resume Optimizer — Mini Project (Gemini)
=======================================

Structure:
- backend/  -> Express + Mongoose + Gemini integration
- frontend/ -> Next.js minimal dashboard

IMPORTANT:
- This scaffold uses Google Gemini (Generative Language API). You must set GEMINI_API_KEY and (optionally) GEMINI_MODEL in backend/.env
- By default the backend expects a MongoDB connection string in MONGODB_URI. Replace with your MongoDB Atlas connection if using Atlas.

How to run (backend):
1. cd backend
2. cp .env.example .env  # edit .env and add your GEMINI_API_KEY and MONGODB_URI
3. npm install
4. npm run dev

How to run (frontend):
1. cd frontend
2. cp .env.local.example .env.local
3. npm install
4. npm run dev

Gemini integration:
- The backend calls the v1beta generateContent endpoint:
  POST https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent?key=<GEMINI_API_KEY>
- See Google docs for updated usage: https://ai.google.dev/gemini-api/docs/text-generation
- Note: API response shapes can vary; the service tries common fields (candidates, output, text) but you may need to adapt parsing for your key/model.

# FlashFIre_Resume_optimizer
# flash_fire_resume_optimizer
