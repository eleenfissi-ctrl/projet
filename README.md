# AuthSystem Pro

A premium, full-stack user management system built with **React** and **Express**.

## 🚀 Features

- **Authentication**: Secure Login and Registration with password hashing (Bcrypt).
- **Email Verification**: Account activation via email tokens.
- **Social Login**: Integrated Google OAuth2.
- **Password Recovery**: Forgot/Reset password flow via email.
- **Profile Management**: Update user details and upload avatars.
- **Security**: JWT-based session management and protected routes.
- **UI/UX**: Modern, responsive design with glassmorphism and animations.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Axios, Lucide React, CSS3 (Vanilla).
- **Backend**: Node.js, Express, MongoDB (Mongoose), Passport.js, JWT.
- **Utilities**: Nodemailer (Email), Multer (File Upload).

## 📦 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd auth-system-pro
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=authdb
DB_DIALECT=mysql
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=24h
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your_user
EMAIL_PASS=your_pass
EMAIL_FROM=noreply@authsystem.com
GOOGLE_CLIENT_ID=your_google_id
GOOGLE_CLIENT_SECRET=your_google_secret
CLIENT_URL=http://localhost:5174
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend` folder:
```env
VITE_API_URL=http://localhost:5001/api
```

## 🏃 Running the Application

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend
```bash
cd frontend
npm run dev # Runs on http://localhost:5174
```

## 📄 Documentation

### Database Schema
- **User**:
  - `name`: String
  - `email`: String (Unique)
  - `password`: String (Hashed)
  - `avatar`: String (Filename or URL)
  - `role`: Enum ('user', 'admin')
  - `isVerified`: Boolean
  - `googleId`: String
  - `verificationToken`: String
  - `resetPasswordToken`: String
  - `resetPasswordExpire`: Date

### Authentication Flow
1. **Local**: Register -> Email Verification -> Login -> JWT stored in LocalStorage.
2. **Social**: Click Google Button -> Passport.js handles OAuth -> Callback generates JWT -> Redirect to Frontend.
