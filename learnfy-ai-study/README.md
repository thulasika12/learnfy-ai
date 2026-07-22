# Learnfy AI — Study Connect AI 🎓✨

**Learn • Connect • Grow**

An AI-powered learning platform where students and teachers share notes, solve
doubts with AI, generate quizzes, build study plans, and collaborate in study
groups.

---

## 🧱 Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | React (Vite), Tailwind CSS, React Router DOM, Axios, Framer Motion, Chart.js |
| Backend    | Python FastAPI, SQLAlchemy ORM, Pydantic v2, JWT Auth, bcrypt |
| Database   | MySQL |
| AI         | Google Gemini API |

---

## 📁 Project Structure

```
learnfy-ai/
├── backend/
│   ├── app/
│   │   ├── ai/            # AI feature modules (chatbot, summarizer, quiz_generator, recommender)
│   │   ├── config/        # settings, database, security
│   │   ├── models/        # SQLAlchemy models
│   │   ├── routes/        # FastAPI routers
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── services/      # business logic (auth, ai, file, email)
│   │   ├── utils/         # auth dependencies
│   │   ├── uploads/       # uploaded files (notes, pdf, profile)
│   │   └── main.py        # FastAPI entrypoint
│   ├── requirements.txt
│   └── .env.example
├── database/
│   ├── schema.sql
│   └── seed_data.sql
├── frontend/
│   └── src/
│       ├── components/, pages/, layouts/, context/, hooks/, services/, routes/
└── docs/
```

---

## 🚀 Getting Started

### 1. Database (MySQL)

```bash
mysql -u root -p < database/schema.sql
# optional sample data:
mysql -u root -p < database/seed_data.sql
```

### 2. Backend (FastAPI)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# edit .env: set DB credentials, JWT_SECRET_KEY, and GEMINI_API_KEY

uvicorn app.main:app --reload
```

- API available at **http://localhost:8000**
- Interactive docs (Swagger) at **http://localhost:8000/docs**

> Tables are created automatically on first run via SQLAlchemy's
> `Base.metadata.create_all()`. Running `database/schema.sql` manually is
> optional but recommended for production.

### 3. Frontend (React + Vite)

```bash
cd frontend
npm install
cp .env.example .env   # sets VITE_API_URL=http://localhost:8000
npm run dev
```

- App available at **http://localhost:5173**

---

## 🔑 Environment Variables

**backend/.env**
```
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/study_connect_ai
JWT_SECRET_KEY=change_this_to_a_long_random_secret_string
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
GEMINI_API_KEY=your-google-ai-studio-api-key
GEMINI_MODEL=gemini-2.5-flash
FRONTEND_URL=http://localhost:5173
UPLOAD_DIR=app/uploads
```

**frontend/.env**
```
VITE_API_URL=http://localhost:8000
```

---

## 🔐 Authentication

JWT bearer tokens. Register or log in via `/auth/register` / `/auth/login` to
receive an `access_token`, which the frontend stores in `localStorage` and
attaches to every request automatically via an Axios interceptor.

Roles: `student`, `teacher`, `admin`. Role-gated routes use FastAPI
dependencies (`require_teacher`, `require_admin`) on the backend and
`<ProtectedRoute allowedRoles={[...]}>` on the frontend.

---

## 📡 Key API Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Login, get JWT |
| POST | `/auth/forgot-password` / `/auth/reset-password` | Password recovery |
| GET/PUT | `/users/profile` | View/update profile |
| POST/GET | `/notes/` | Upload / list notes |
| GET/DELETE | `/notes/{id}` | View / delete a note |
| POST | `/notes/{id}/like`, `/notes/{id}/bookmark` | Like / bookmark |
| POST/GET | `/comments/` , `/comments/{note_id}` | Comment on notes |
| POST/GET | `/groups/create`, `/groups/`, `/groups/{id}/join` | Study groups |
| POST | `/ai/chat` | AI doubt solver |
| POST | `/ai/summarize` | AI note summarizer |
| POST | `/ai/generate-quiz` | AI MCQ generator |
| POST | `/ai/study-plan` | AI study planner |
| GET | `/admin/statistics`, `/admin/users` | Admin dashboard |

Full interactive documentation: **http://localhost:8000/docs**

---

## 🗄️ Database Schema (summary)

`users`, `notes`, `comments`, `likes`, `bookmarks`, `study_groups`,
`group_members`, `group_discussions`, `ai_chats`, `quizzes`, `resources` — see
`database/schema.sql` for full definitions with foreign keys and constraints.

---

## 🧩 Notes for Production

- Replace the in-memory password-reset token store in `routes/auth.py` with a
  persisted table + expiry.
- Swap local file storage (`services/file_service.py`) for S3 or similar.
- Wire up `services/email_service.py` to a real SMTP/email provider.
- Set a strong, random `JWT_SECRET_KEY` and restrict CORS `allow_origins`.
- Consider Alembic migrations instead of `create_all()` for schema changes.

## Security and validation update

This package includes strong registration/reset-password validation, persistent refresh/password-reset tokens, refresh/logout/change-password/delete-account APIs, role-safe public registration, validated profile image uploads, configurable upload limits, and centralized API validation errors.

### New authentication endpoints
- `POST /auth/refresh`
- `POST /auth/logout`
- `POST /auth/change-password`
- `DELETE /users/account`

Copy `backend/.env.example` to `backend/.env`, set your MySQL password and a long random `JWT_SECRET_KEY`, then run `database/schema.sql` before starting the API.
