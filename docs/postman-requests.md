# Thunder Client / Postman Request Checklist

Use `http://localhost:5000` locally or replace it with your Render backend URL.

## 1. Signup

`POST /api/auth/signup`

```json
{
  "name": "HR Admin",
  "email": "hr@example.com",
  "password": "secret123",
  "role": "admin"
}
```

Save the returned token.

## 2. Login

`POST /api/auth/login`

```json
{
  "email": "hr@example.com",
  "password": "secret123"
}
```

## 3. Add Employee

`POST /api/employees`

Header: `Authorization: Bearer <token>`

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

## 4. Get All Employees

`GET /api/employees`

Header: `Authorization: Bearer <token>`

## 5. Search By Department

`GET /api/employees/search?department=Development`

Header: `Authorization: Bearer <token>`

## 6. Update Performance Score

`PATCH /api/employees/:id`

Header: `Authorization: Bearer <token>`

```json
{
  "performanceScore": 92
}
```

## 7. AI Recommendation

`POST /api/ai/recommend`

Header: `Authorization: Bearer <token>`

```json
{}
```

## 8. Delete Employee

`DELETE /api/employees/:id`

Header: `Authorization: Bearer <token>`

