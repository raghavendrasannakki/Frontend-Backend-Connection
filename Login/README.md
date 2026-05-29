# Student Auth System

A simple full-stack web application for students with login and signup features.

## Features

- React frontend with responsive UI
- Express backend with MongoDB
- JWT authentication and password hashing
- Login, signup, dashboard, logout
- Form validation, loading spinner, and messages

## Project structure

- `frontend/` - React client app
- `backend/` - Express API server

## Setup Instructions

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Create backend environment file

Copy `.env.example` to `.env` and set your MongoDB URI and JWT secret.

### 3. Start backend server

```bash
npm run dev
```

### 4. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 5. Start frontend app

```bash
npm run dev
```

### 6. Open the app

Visit `http://localhost:5173` in your browser.

## Notes

- The backend runs at `http://localhost:5000`
- The frontend sends auth requests to `/api/auth`
- Beginner-friendly comments are included in the code
