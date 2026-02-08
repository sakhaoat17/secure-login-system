# Secure Login System

A full-stack web application demonstrating secure and insecure authentication practices for educational purposes.

## 🏗️ Project Structure

```
├── backend/          # Node.js/Express API server
├── frontend/         # React frontend application
└── README.md         # This file
```

## 🚀 Getting Started

### Backend Setup
```bash
cd backend
npm install
# Create .env file (refer to .env.example)
npm start
```

### Frontend Setup
```bash
cd frontend/Login_frontend
npm install
# Create .env file (refer to .env.example)
npm run dev
```

## 📚 Documentation

- [Backend API Documentation](backend/README.md)
- [Frontend Documentation](frontend/Login_frontend/README.md)
- [API Testing Guide](backend/API_TESTING.md)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Comparison between secure and insecure login methods

## ⚠️ Important

**Never commit sensitive information:**
- `.env` files
- API keys
- Database credentials
- JWT secrets

Use `.env.example` files as templates for required environment variables.

## 📝 License

This project is for educational purposes.
