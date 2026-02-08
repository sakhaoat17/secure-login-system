# API Integration Guide

## Overview
This frontend application is configured to communicate with a backend API for authentication and user management.

## Configuration

### Environment Variables
1. Copy `.env.example` to `.env`
2. Update `VITE_API_URL` with your backend API URL

```bash
VITE_API_URL=http://localhost:5000/api
```

## API Structure

### Authentication Endpoints
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout
- `GET /auth/verify` - Verify authentication token

### User Endpoints
- `GET /user/profile` - Get user profile
- `PUT /user/profile` - Update user profile

## Usage Examples

### Login
```javascript
import { authAPI } from './services/api';
import { setAuthToken, setUserData } from './utils/auth';

const handleLogin = async (email, password) => {
  try {
    const response = await authAPI.login({ email, password });
    setAuthToken(response.token);
    setUserData(response.user);
  } catch (error) {
    console.error('Login failed:', error.message);
  }
};
```

### Making Authenticated Requests
```javascript
import { userAPI } from './services/api';
import { getAuthToken } from './utils/auth';

const fetchProfile = async () => {
  try {
    const token = getAuthToken();
    const profile = await userAPI.getProfile(token);
    return profile;
  } catch (error) {
    console.error('Failed to fetch profile:', error.message);
  }
};
```

### Logout
```javascript
import { clearAuthData } from './utils/auth';

const handleLogout = () => {
  clearAuthData();
  // Redirect to login page
  window.location.href = '/login';
};
```

## Security Features

### Secure Login (`/secure-login`)
- Uses authentication utilities
- Properly handles tokens
- Clears sensitive data after use
- Implements error handling

### Insecure Login (`/insecure-login`)
- Demonstrates insecure practices (for educational purposes)
- Stores passwords in localStorage (NEVER do this in production!)
- Shows detailed error messages

## Backend API Requirements

Your backend should:
1. Accept JSON requests with `Content-Type: application/json`
2. Return JSON responses
3. Use JWT tokens for authentication
4. Include proper CORS headers
5. Return consistent error format:
```json
{
  "message": "Error description",
  "error": "ERROR_CODE"
}
```

## Adding New API Endpoints

1. Add the endpoint function in `src/services/api.js`:
```javascript
export const myAPI = {
  getData: async (token) => {
    const response = await fetch(`${API_BASE_URL}/my-endpoint`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};
```

2. Import and use in your component:
```javascript
import { myAPI } from '../services/api';
import { getAuthToken } from '../utils/auth';

const data = await myAPI.getData(getAuthToken());
```

## Testing

To test the API integration:
1. Ensure your backend is running
2. Update the `.env` file with the correct API URL
3. Run the development server: `npm run dev`
4. Test login functionality with valid credentials

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend has proper CORS configuration:
```javascript
// Example for Express.js
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### Network Errors
- Verify the backend is running
- Check the API URL in `.env`
- Inspect browser console for detailed error messages

### Authentication Issues
- Ensure tokens are being stored correctly
- Check token expiration
- Verify the Authorization header format
