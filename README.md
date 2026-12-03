
//*
# ResolveIQ AI

**Intelligent Customer Support Automation Platform**

ResolveIQ AI is a full-stack application that helps support teams manage customer complaints, generate AI-assisted replies, classify issues and create tickets for human review. It combines a React dashboard, Python REST APIs, relational storage and local or cloud AI inference.

> Project status: portfolio MVP under development. Six authenticated backend API checks passed, and unauthorized customer access was rejected. Local build/preview, Git synchronization and Groq configuration were reported complete. Final frontend authentication, cloud deployment and production security remain to be verified.

## Features

- AI assistant using company policies and recent conversation history.
- Automatic ticket creation when an issue requires human review.
- Complaint categorization, sentiment analysis and priority classification.
- Customer management, ticket status updates and knowledge base management.
- Dashboard and support analytics.
- JWT authentication, password hashing and administrator-only agent registration.
- Local Ollama and configurable Groq cloud AI support.

The assistant suggests responses and escalations; it does not approve refunds, process payments or perform external business actions.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React, JavaScript, JSX, CSS | Interactive frontend and styling |
| Vite, Node.js, npm | Frontend development and production builds |
| React Router | Navigation and protected routes |
| Axios | Frontend HTTP requests |
| Lucide React, React Hot Toast | Icons and notifications |
| Python, FastAPI, Uvicorn | REST API and backend server |
| Pydantic | Request and AI response validation |
| SQLAlchemy, psycopg | Database access and PostgreSQL driver |
| SQLite / PostgreSQL | Local storage / planned cloud storage |
| Ollama / Groq, HTTPX | Local or hosted AI inference and HTTP communication |
| PyJWT, pwdlib (Argon2) | Signed tokens and password hashing |
| python-dotenv | Environment configuration |
| Git, GitHub | Version control and source hosting |
| Render, Vercel | Planned backend/database and frontend hosting |

## System architecture

```mermaid
flowchart TD
    U[Support agent] --> F[React frontend]
    F <-->|Axios / JSON / JWT| B[FastAPI backend]
    B <-->|SQLAlchemy| D[(SQLite or PostgreSQL)]
    B <-->|HTTPX| A[Ollama or Groq]
```

The frontend never connects directly to the database or AI provider. FastAPI validates requests, manages authentication, reads company policies, calls the AI provider and stores results.

### Example workflow

1. An agent signs in and enters: “My product arrived damaged. I want a refund.”
2. React sends the message and JWT to `POST /api/chat`.
3. FastAPI validates the token and retrieves policies and recent conversation history.
4. Ollama or Groq generates a structured reply, category, sentiment, priority and escalation decision.
5. Pydantic validates the response. The backend saves the conversation and creates a ticket if required.
6. React displays the reply and ticket information for human review.

This is prompt-based knowledge retrieval, not model training or vector-database RAG.

## Project structure

Key files (not an exhaustive repository listing):

```text
resolveiq-ai/
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── create_admin.py
│   ├── requirements.txt
│   ├── routes/
│   │   ├── auth.py
│   │   ├── chat.py
│   │   ├── customers.py
│   │   ├── tickets.py
│   │   ├── knowledge.py
│   │   └── analytics.py
│   ├── security/auth.py
│   ├── services/ollama_service.py
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── layouts/DashboardLayout.jsx
│   │   ├── pages/
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

Frontend authentication files reflect the intended integration; verify them against the current checkout.

## Getting started (Windows PowerShell)

### Prerequisites

- Git, Node.js and npm
- Python compatible with `backend/requirements.txt` (local development reported Python 3.15.2; check hosting compatibility)
- Ollama for local AI, or a Groq account and API key for cloud AI

### 1. Clone the repository

```powershell
git clone https://github.com/katepalliyaswanth-02/resolveiq-ai.git
cd resolveiq-ai
```

### 2. Set up the backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pip check
```

Create `backend/.env` using the example below. If an existing `.env` is present, preserve its settings and secrets.

```dotenv
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2:3b
GROQ_API_KEY=
GROQ_MODEL=
DATABASE_URL=
JWT_SECRET_KEY=
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
FRONTEND_URL=http://localhost:5173,http://localhost:4173,http://127.0.0.1:5173,http://127.0.0.1:4173
```

Generate a private signing secret and paste the output into `JWT_SECRET_KEY`:

```powershell
python -c "import secrets; print(secrets.token_hex(32))"
```

An empty `DATABASE_URL` selects local SQLite. For PostgreSQL, use a private connection URL. Existing SQLite records are not automatically migrated.

### 3. Configure AI

For local AI, install and start [Ollama](https://ollama.com/), then run:

```powershell
ollama pull llama3.2:3b
```

If Ollama is not already running, start it in another terminal with `ollama serve`.

For cloud AI, obtain a private key from [Groq](https://console.groq.com/keys) and change the backend environment settings:

```dotenv
AI_PROVIDER=groq
GROQ_API_KEY=YOUR_PRIVATE_KEY
GROQ_MODEL=openai/gpt-oss-20b
```

Confirm the selected model is available to your account and supports the required JSON response mode.

### 4. Create an administrator and start the backend

```powershell
python create_admin.py
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Follow the administrator creation prompts using a strong password. Keep the terminal running.

- Health check: http://127.0.0.1:8000/health
- API documentation: http://127.0.0.1:8000/docs

### 5. Start the frontend

Open a second terminal at the repository root:

```powershell
cd frontend
npm install
```

Create `frontend/.env`:

```dotenv
VITE_API_URL=http://127.0.0.1:8000/api
```

```powershell
npm run dev
```

Open http://localhost:5173/login and sign in with the administrator account. Verify that the frontend attaches the JWT to protected API requests.

### 6. Production build

```powershell
npm run build
npm run preview
```

Open http://localhost:4173. If a preview process is already running, reuse it or stop it before starting another.

## API reference

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/health` | Backend health | Public |
| POST | `/api/auth/login` | Sign in and obtain token | Public |
| POST | `/api/auth/register` | Create agent account | Admin |
| GET | `/api/auth/me` | Current user | Authenticated |
| GET | `/api/health` | AI provider health | Authenticated |
| POST | `/api/chat` | Generate AI response | Authenticated |
| GET | `/api/conversations/{session_id}` | Conversation history | Authenticated |
| GET | `/api/customers` | Customer records | Authenticated |
| GET | `/api/tickets` | Support tickets | Authenticated |
| GET | `/api/knowledge` | Company policies | Authenticated |
| GET | `/api/analytics` | Support statistics | Authenticated |

See `/docs` for the complete API schema and supported write operations. Protected requests require `Authorization: Bearer <token>`.

## Database design

| Table | Stored information |
| --- | --- |
| users | Account details, password hash, role, active status |
| customers | Customer names and emails |
| tickets | Complaint, category, priority, status and optional customer ID |
| conversations | Messages, replies, session ID and response time |
| knowledge_base | Company policies and articles |

A customer can be associated with multiple tickets through the customer ID.

## Planned cloud deployment

```mermaid
flowchart LR
    G[GitHub] --> V[Vercel frontend]
    G --> R[Render backend]
    U[Browser] --> V
    V <-->|HTTPS / JWT| R
    R <--> P[(PostgreSQL)]
    R <--> A[Groq AI]
```

| Setting | Render backend | Vercel frontend |
| --- | --- | --- |
| Root directory | `backend` | `frontend` |
| Build command | `pip install -r requirements.txt` | `npm run build` |
| Start command | `uvicorn main:app --host 0.0.0.0 --port $PORT` | Managed static hosting |
| Health / output | `/health` | `dist` |

Configure Render with `DATABASE_URL`, `JWT_SECRET_KEY`, `AI_PROVIDER=groq`, `GROQ_API_KEY`, `GROQ_MODEL`, `ACCESS_TOKEN_EXPIRE_MINUTES=60` and `FRONTEND_URL` set to the actual Vercel origin. Use a PostgreSQL internal connection URL when appropriate. Configure Vercel with `VITE_API_URL` set to the actual HTTPS backend URL ending in `/api`.

For client-side routing, add `frontend/vercel.json` if not already present:

```json
{"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}
```

Create a separate cloud administrator using a secure provisioning method, such as `python create_admin.py` in an authorized service shell. Verify runtime compatibility and security before public deployment. No live URL is claimed here.

## Security and testing

- Never commit `.env`, API keys, JWT secrets, database files or virtual environments.
- Verify remote Git history for previously committed secrets; rotate exposed credentials.
- Passwords are hashed with Argon2; JWT signatures, expiry and active user status are checked by the backend.
- CORS restricts browser origins but is not authentication.
- The intended frontend uses sessionStorage; logout removes the browser token but does not revoke it server-side.
- Use synthetic customer data for portfolio demonstrations.

### Verification status

| Test | Status |
| --- | --- |
| Unauthenticated customer API access rejected | Passed |
| Authenticated `/api/auth/me`, `/api/health`, `/api/customers`, `/api/tickets`, `/api/knowledge`, `/api/analytics` | All six passed |
| Local production preview | Reported complete |
| Git synchronization and Groq setup | Reported complete |
| Final frontend login/logout and cloud AI generation | Needs verification |
| PostgreSQL, Render and Vercel live deployment | Needs verification |

## Future improvements

- Login rate limiting, token revocation and stronger session handling.
- Granular role permissions and tenant isolation.
- Automated API and frontend integration tests.
- Database migrations, backups and monitoring.
- Human approval workflows and improved AI response evaluation.

## Author

Developed as a full-stack AI customer support portfolio project.

Repository: [katepalliyaswanth-02/resolveiq-ai](https://github.com/katepalliyaswanth-02/resolveiq-ai)

//*
