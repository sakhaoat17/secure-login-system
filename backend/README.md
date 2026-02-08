# Secure Login System - Backend

A Node.js + Express backend demonstrating secure authentication practices.

## Features

### Security Features
- ✅ Password hashing with bcryptjs
- ✅ JWT token authentication
- ✅ Rate limiting to prevent brute force attacks
- ✅ Helmet.js for secure HTTP headers
- ✅ Input validation and sanitization
- ✅ CORS protection
- ✅ Secure error handling (no sensitive info leaks)
- ✅ HTTP-only cookies for token storage
- ✅ Environment variable configuration

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   - Set a strong `JWT_SECRET`
   - Configure `MONGODB_URI` for your database
   - Set `FRONTEND_URL` to your frontend URL

3. **Start MongoDB**
   Make sure MongoDB is running on your system.

4. **Run the Server**
   ```bash
   # Development mode with auto-restart
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Authentication Routes (`/api/auth`)

- **POST /api/auth/register**
  - Register a new user
  - Body: `{ email, password, name }`

- **POST /api/auth/login**
  - Login user
  - Body: `{ email, password }`
  - Returns: JWT token

- **POST /api/auth/logout**
  - Logout user (invalidate token)
  - Headers: `Authorization: Bearer <token>`

- **GET /api/auth/verify**
  - Verify token validity
  - Headers: `Authorization: Bearer <token>`

### User Routes (`/api/user`)

- **GET /api/user/profile**
  - Get user profile
  - Headers: `Authorization: Bearer <token>`

- **PUT /api/user/profile**
  - Update user profile
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ name, email }`

## Security Best Practices Implemented

1. **Password Security**
   - Passwords are hashed using bcrypt with salt rounds
   - Plain text passwords are never stored

2. **Token Management**
   - JWT tokens with expiration
   - Tokens include minimal payload data
   - Secure token verification

3. **Rate Limiting**
   - Prevents brute force attacks
   - Configurable limits per endpoint

4. **Input Validation**
   - All inputs are validated and sanitized
   - Prevents injection attacks

5. **Error Handling**
   - Generic error messages to users
   - Detailed logs for debugging (server-side only)

6. **HTTP Security Headers**
   - Helmet.js adds security headers
   - XSS protection, MIME sniffing prevention, etc.

## Project Structure

```
backend/
├── config/
│   ├── database.js      # MongoDB connection
│   └── auth.js          # JWT configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── userController.js    # User management logic
├── middleware/
│   ├── auth.js          # JWT verification middleware
│   ├── validation.js    # Input validation middleware
│   └── errorHandler.js  # Error handling middleware
├── models/
│   └── User.js          # User model
├── routes/
│   ├── auth.js          # Auth routes
│   └── user.js          # User routes
├── .env                 # Environment variables (not in git)
├── .env.example         # Example environment config
├── .gitignore
├── package.json
├── README.md
└── server.js            # Main application entry point
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/secure-login-db |
| JWT_SECRET | Secret key for JWT | (required) |
| JWT_EXPIRE | Token expiration time | 7d |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:5173 |

## Testing

You can test the API using tools like Postman or curl:

```bash
# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"SecurePass123!","name":"Test User"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"SecurePass123!"}'
```

## License

MIT
