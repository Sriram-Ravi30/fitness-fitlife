# 📚 FitLife API Documentation (Future Backend)

This document outlines the API endpoints that should be implemented when connecting to a real backend.

## Base URL
```
https://api.fitlife.com/api/v1
```

## Authentication Endpoints

### POST /auth/register
Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### POST /auth/login
User login.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### POST /auth/forgot-password
Request password reset.

**Request:**
```json
{
  "email": "john@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset email sent"
}
```

---

## User Endpoints

### GET /users/me
Get current user profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 28,
    "height": 180,
    "weight": 75,
    "goal": "Build Muscle",
    "level": "Intermediate",
    "joinDate": "2024-01-15"
  }
}
```

### PUT /users/me
Update user profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "name": "John Doe",
  "age": 29,
  "height": 180,
  "weight": 74.5,
  "goal": "Build Muscle",
  "level": "Intermediate"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": { ...updated user data... }
}
```

---

## Workout Endpoints

### GET /workouts
Get all workouts with filtering.

**Query Parameters:**
```
?difficulty=intermediate
?category=strength
?limit=20
?offset=0
```

**Response (200):**
```json
{
  "success": true,
  "workouts": [
    {
      "id": "workout_id",
      "title": "Full Body Strength",
      "description": "...",
      "duration": 45,
      "difficulty": "intermediate",
      "category": "strength",
      "exercises": [...],
      "caloriesBurned": 320,
      "rating": 4.8
    }
  ],
  "total": 50
}
```

### GET /workouts/:id
Get specific workout.

**Response (200):**
```json
{
  "success": true,
  "workout": { ...workout details... }
}
```

### POST /workouts/:id/log
Log a completed workout.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "duration": 45,
  "caloriesBurned": 320,
  "completedAt": "2024-02-15T10:30:00Z"
}
```

**Response (201):**
```json
{
  "success": true,
  "workoutLog": { ...logged workout... }
}
```

---

## Nutrition Endpoints

### GET /foods
Get food database.

**Query Parameters:**
```
?search=chicken
?limit=20
```

**Response (200):**
```json
{
  "success": true,
  "foods": [
    {
      "id": "food_id",
      "name": "Chicken Breast",
      "calories": 165,
      "protein": 31,
      "carbs": 0,
      "fat": 3.6,
      "serving": "100g"
    }
  ]
}
```

### POST /meals
Log a meal.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "foodId": "food_id",
  "quantity": 200,
  "date": "2024-02-15"
}
```

**Response (201):**
```json
{
  "success": true,
  "meal": { ...meal data... }
}
```

### GET /meals
Get logged meals.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
?date=2024-02-15
```

**Response (200):**
```json
{
  "success": true,
  "meals": [...],
  "summary": {
    "calories": 1850,
    "protein": 120,
    "carbs": 200,
    "fat": 50
  }
}
```

---

## Progress Endpoints

### POST /progress/weight
Log weight entry.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "weight": 74.5,
  "date": "2024-02-15"
}
```

**Response (201):**
```json
{
  "success": true,
  "weightEntry": { ...weight data... }
}
```

### GET /progress/weight
Get weight history.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
?startDate=2024-01-01
?endDate=2024-02-15
```

**Response (200):**
```json
{
  "success": true,
  "weights": [
    {
      "id": "entry_id",
      "weight": 80,
      "date": "2024-01-01"
    }
  ]
}
```

### GET /progress/stats
Get user statistics.

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
?period=weekly
```

**Response (200):**
```json
{
  "success": true,
  "stats": {
    "workoutsDone": 5,
    "totalHours": 4.5,
    "caloriesBurned": 2500,
    "streak": 15
  }
}
```

---

## Achievement Endpoints

### GET /achievements
Get user achievements.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "success": true,
  "achievements": [
    {
      "id": "achievement_id",
      "name": "First Workout",
      "date": "2024-01-15",
      "icon": "🎯",
      "description": "Completed your first workout"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid request parameters"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Authentication token is invalid or expired"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## Authentication

All protected endpoints require the JWT token in the Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Rate Limiting

- 1000 requests per hour per user
- 429 Too Many Requests response if exceeded

---

## Implementation Notes

When implementing the backend:

1. Use Bcrypt for password hashing
2. Implement JWT with 24-hour expiration
3. Validate all input data
4. Use SSL/TLS for all connections
5. Implement database indexes for frequently queried fields
6. Add pagination for list endpoints
7. Implement search functionality where applicable
8. Add audit logs for sensitive operations
9. Use Redis for caching frequently accessed data
10. Implement role-based access control (RBAC)

