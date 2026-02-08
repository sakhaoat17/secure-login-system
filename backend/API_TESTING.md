# API Testing Guide

This guide provides examples for testing the Secure Login System API using curl or any HTTP client.

## Base URL
```
http://localhost:5000/api
```

## Authentication Flow

### 1. Register a New User

**Endpoint:** `POST /api/auth/register`

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 2. Login

**Endpoint:** `POST /api/auth/login`

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "lastLogin": "2024-01-15T11:00:00.000Z"
  }
}
```

### 3. Verify Token

**Endpoint:** `GET /api/auth/verify`

```bash
curl -X GET http://localhost:5000/api/auth/verify \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Token is valid",
  "user": {
    "id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true
  }
}
```

### 4. Logout

**Endpoint:** `POST /api/auth/logout`

```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

## User Profile Management

### 1. Get Profile

**Endpoint:** `GET /api/user/profile`

```bash
curl -X GET http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "65abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "lastLogin": "2024-01-15T11:00:00.000Z"
  }
}
```

### 2. Update Profile

**Endpoint:** `PUT /api/user/profile`

```bash
curl -X PUT http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "johnsmith@example.com"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "65abc123...",
    "name": "John Smith",
    "email": "johnsmith@example.com",
    "role": "user",
    "isActive": true
  }
}
```

### 3. Change Password

**Endpoint:** `PUT /api/user/password`

```bash
curl -X PUT http://localhost:5000/api/user/password \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "SecurePass123",
    "newPassword": "NewSecurePass456"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

### 4. Delete Account (Deactivate)

**Endpoint:** `DELETE /api/user/profile`

```bash
curl -X DELETE http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "success": true,
  "message": "Account deactivated successfully"
}
```

## Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "password",
      "message": "Password must be at least 8 characters long"
    }
  ]
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### Token Expired (401)
```json
{
  "success": false,
  "message": "Token expired"
}
```

### Forbidden (403)
```json
{
  "success": false,
  "message": "Account is deactivated. Please contact support."
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### Rate Limited (429)
```json
{
  "success": false,
  "message": "Too many requests from this IP, please try again after 15 minutes"
}
```

## Testing with Postman

1. Import the following as environment variables:
   - `BASE_URL`: `http://localhost:5000/api`
   - `TOKEN`: (will be set after login)

2. After successful login/register, save the token:
   - Go to Tests tab in Postman
   - Add: `pm.environment.set("TOKEN", pm.response.json().token);`

3. For protected routes, use:
   - Authorization: Bearer Token
   - Token: `{{TOKEN}}`

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Rate Limiting

- **Auth endpoints** (login/register): 5 requests per 15 minutes per IP
- **All other endpoints**: 100 requests per 15 minutes per IP

## Security Features

✅ Passwords are hashed with bcrypt  
✅ JWT tokens expire after 7 days  
✅ Account locks after 5 failed login attempts  
✅ Rate limiting prevents brute force attacks  
✅ Input validation prevents injection attacks  
✅ Secure HTTP headers via Helmet.js  
✅ CORS protection
