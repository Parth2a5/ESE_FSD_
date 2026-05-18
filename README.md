# AI-Based Employee Performance Analytics & Recommendation System

Full-stack MERN project for HR/Admin users to manage employees, track skills and performance, view analytics, and generate AI-powered promotion/training recommendations through an OpenRouter/OpenAI-compatible API.

## Features

- Employee registration and management
- Search and filter by department, skill, score, and experience
- Employee ranking and analytics dashboard
- AI recommendations for promotion, training, ranking, and feedback
- JWT authentication with bcrypt password hashing
- Protected backend routes
- MongoDB schema validation and CRUD APIs
- React frontend integrated with Express APIs

## Tech Stack

- Frontend: React, Vite, Axios
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB
- Security: JWT, bcryptjs
- AI: OpenRouter/OpenAI-compatible chat completions API

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/employee_performance_ai
JWT_SECRET=replace_with_a_long_secret
AI_API_KEY=your_openrouter_or_openai_key
AI_API_URL=https://openrouter.ai/api/v1/chat/completions
AI_MODEL=openai/gpt-4o-mini
FRONTEND_URL=http://localhost:5173
```

3. Optional frontend env `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

4. Run backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

## Default URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health: `GET http://localhost:5000/api/health`

## Main API Endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Employees

- `POST /api/employees`
- `GET /api/employees`
- `GET /api/employees/search?department=Development`
- `PATCH /api/employees/:id`
- `DELETE /api/employees/:id`

### AI

- `POST /api/ai/recommend`

All employee and AI routes require `Authorization: Bearer <token>`.

## Render Deployment

Deploy backend as a Render Web Service and frontend as a Static Site.

Backend environment variables:

- `MONGODB_URI`
- `JWT_SECRET`
- `AI_API_KEY`
- `AI_API_URL`
- `AI_MODEL`
- `FRONTEND_URL`

Frontend environment variable:

- `VITE_API_URL=https://your-backend.onrender.com/api`

