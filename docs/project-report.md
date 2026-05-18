# AI-Based Employee Performance Analytics & Recommendation System

**Course:** AI Driven Full Stack Development (AI308B)  
**Semester:** B.Tech 4th Semester, Even Semester 2025-26  
**Stack:** MongoDB, Express.js, React, Node.js, OpenRouter/OpenAI-compatible API

## 1. Introduction

This project is a full-stack MERN application for HR/Admin users. It stores employee details, tracks skills and performance metrics, ranks employees, and generates AI-powered recommendations for promotion, training, and feedback.

## 2. Objectives

- Add and manage employee details.
- Track employee skills, performance score, and experience.
- Generate AI recommendations for promotion and training.
- Display employee analytics and ranking.
- Secure APIs using JWT authentication and bcrypt password hashing.

## 3. Folder Structure

```text
ESE/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      services/
      utils/
      validators/
  frontend/
    src/
      components/
  docs/
```

## 4. Database Schema

### Employee Schema

Fields:

- `name`: Employee name
- `email`: Unique email
- `department`: Department name
- `skills`: Array of skills
- `performanceScore`: Number from 0 to 100
- `experience`: Years of experience

### User Schema

Fields:

- `name`: HR/Admin name
- `email`: Unique email
- `password`: bcrypt hashed password
- `role`: `admin` or `hr`

## 5. Backend API Implementation

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register HR/Admin user |
| POST | `/api/auth/login` | Login and generate JWT token |

### Employee APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/employees` | Add employee |
| GET | `/api/employees` | Fetch all employees |
| GET | `/api/employees/search?department=Development` | Search employees |
| PATCH | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

### AI API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/recommend` | Generate AI recommendations |

All employee and AI APIs are protected using `Authorization: Bearer <JWT_TOKEN>`.

## 5.1 Important Code Snippets

### Employee Model

```js
const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  department: { type: String, required: true },
  skills: { type: [String], required: true },
  performanceScore: { type: Number, required: true, min: 0, max: 100 },
  experience: { type: Number, required: true, min: 0 }
});
```

### Protected Employee Routes

```js
router.use(protect);
router.route('/').get(getEmployees).post(addEmployee);
router.get('/search', searchEmployees);
router.route('/:id').patch(updateEmployee).delete(deleteEmployee);
```

### JWT Middleware

```js
const decoded = jwt.verify(token, process.env.JWT_SECRET);
const user = await User.findById(decoded.id).select('-password');
req.user = user;
```

### AI Service Call

```js
const response = await fetch(process.env.AI_API_URL, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.AI_API_KEY}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ model, messages, temperature: 0.2 })
});
```

### Frontend Axios Integration

```js
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

## 6. Sample Requests

### Add Employee

```http
POST /api/employees
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{
  "name": "Aman Verma",
  "email": "aman@gmail.com",
  "department": "Development",
  "skills": ["React", "Node.js", "MongoDB"],
  "performanceScore": 85,
  "experience": 3
}
```

Expected output:

```json
{
  "success": true,
  "message": "Employee stored successfully"
}
```

### AI Recommendation

```http
POST /api/ai/recommend
Authorization: Bearer <token>
Content-Type: application/json
```

```json
{}
```

Expected output includes employee ranking, promotion recommendation, training suggestions, and AI feedback.

## 7. Frontend Components

- `AuthPage.jsx`: Login and signup UI.
- `EmployeeForm.jsx`: Employee registration and update form.
- `SearchFilter.jsx`: Department, skill, score, and experience filters.
- `EmployeeList.jsx`: Ranked employee table with edit and delete actions.
- `RecommendationPage.jsx`: AI recommendation display.
- `StatsBar.jsx`: Analytics summary.

## 8. AI Integration

The backend service calls an OpenRouter/OpenAI-compatible chat completions endpoint using:

- `AI_API_KEY`
- `AI_API_URL`
- `AI_MODEL`

The AI prompt asks the model to return strict JSON containing:

- Promotion recommendation
- Employee rank
- Training suggestions
- Feedback generation

If `AI_API_KEY` is not configured, the backend returns a local rule-based fallback so the application can still be demonstrated during testing.

## 9. Security Implementation

- Passwords are hashed using bcrypt before storage.
- JWT tokens are generated after login/signup.
- Employee and AI routes are protected using middleware.
- Invalid or missing tokens return access denied responses.
- Duplicate emails return validation errors.

## 10. Test Cases

| Test Case | Expected Output |
|---|---|
| Insert valid employee | Employee stored successfully |
| Duplicate email | Error message |
| Missing performance score | Validation error |
| Search by department | Filtered employee list |
| Valid login | JWT token generated |
| Invalid password | Unauthorized error |
| Access protected route without token | Access denied |
| High performance employee | Promotion suggestion |
| Low score employee | Improvement feedback |
| Missing skills | Skill enhancement recommendation |
| Multiple employees | Ranked recommendations |

## 11. Screenshots To Add

Add screenshots before PDF submission:

- Frontend login/signup page
- Employee registration form
- Employee list and search/filter results
- AI recommendation page
- Postman/Thunder Client signup request
- Postman/Thunder Client login request with JWT token
- Postman/Thunder Client employee CRUD requests
- Postman/Thunder Client AI recommendation request
- MongoDB employee collection documents
- MongoDB user collection showing encrypted password
- Render frontend deployment success
- Render backend deployment success
- Render live endpoint testing

## 12. Deployment Details

Frontend URL: `PASTE_RENDER_FRONTEND_URL_HERE`  
Backend API URL: `PASTE_RENDER_BACKEND_URL_HERE`  
GitHub Repository Link: `PASTE_GITHUB_REPOSITORY_LINK_HERE`

### Render Environment Variables

Backend:

```env
MONGODB_URI=<MongoDB Atlas connection string>
JWT_SECRET=<secure secret>
AI_API_KEY=<OpenRouter or OpenAI compatible key>
AI_API_URL=https://openrouter.ai/api/v1/chat/completions
AI_MODEL=openai/gpt-4o-mini
FRONTEND_URL=<frontend render url>
```

Frontend:

```env
VITE_API_URL=<backend render url>/api
```

## 13. Conclusion

The application satisfies the required MERN integration by connecting React UI, Express APIs, MongoDB storage, authentication, and AI-powered HR recommendations. It supports employee CRUD operations, search and filtering, analytics, ranking, and secured AI recommendation generation.
