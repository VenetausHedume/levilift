# FORESAKEN-FULLSTACK

## Overview
FORESAKEN-FULLSTACK is a full-stack application built with React and Vite for the frontend, and Node.js, Express, and MongoDB for the backend. This project aims to provide a seamless user experience for assessments, user profiles, and audio analysis.

## Project Structure
```
FORESAKEN-FULLSTACK
├── frontend
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── public
│   │   └── index.html
│   └── src
│       ├── main.tsx
│       ├── App.tsx
│       ├── pages
│       │   ├── AssessmentPage.tsx
│       │   ├── Home.tsx
│       │   ├── LoginPage.tsx
│       │   ├── ProfilePage.tsx
│       │   ├── QuizPage.tsx
│       │   ├── SettingsPage.tsx
│       │   ├── SignupPage.tsx
│       │   ├── LearnPage.tsx
│       │   └── PronunciationPage.tsx
│       ├── components
│       │   ├── NavBar.tsx
│       │   ├── ProtectedRoute.tsx
│       │   └── FormComponents.tsx
│       ├── contexts
│       │   ├── AuthContext.tsx
│       │   └── ThemeContext.tsx
│       ├── services
│       │   └── api.ts
│       └── styles
│           └── global.css
├── server
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   ├── seed.js
│   └── src
│       ├── index.ts
│       ├── server.ts
│       ├── config
│       │   └── db.ts
│       ├── routes
│       │   └── api.ts
│       ├── controllers
│       │   ├── authController.ts
│       │   ├── assessmentController.ts
│       │   └── profileController.ts
│       ├── models
│       │   ├── User.ts
│       │   ├── Assessment.ts
│       │   ├── Recording.ts
│       │   ├── Lesson.ts
│       │   └── Progress.ts
│       ├── middleware
│       │   └── auth.ts
│       ├── analysis
│       │   └── analyze.js
│       └── utils
│           └── logger.ts
├── docker-compose.yml
├── .gitignore
├── README.md
└── .env.example
```

## Key Features
- **Frontend**: Built with React and Vite, featuring a responsive design and user-friendly navigation.
- **Backend**: Developed with Node.js and Express, utilizing MongoDB for data storage.
- **Authentication**: Secure user authentication with JWT tokens.
- **Assessment Flow**: Multi-step assessments with data storage in localStorage and the backend.
- **Audio Analysis**: Placeholder for audio analysis logic with mock results.

## Getting Started

### Prerequisites
- Node.js
- MongoDB (local or Atlas)
- npm

### Installation

1. **Clone the repository**
   ```
   git clone <repository-url>
   cd FORESAKEN-FULLSTACK
   ```

2. **Set up the backend**
   ```
   cd server
   npm install
   cp .env.example .env
   # Edit .env for MONGODB_URI and JWT_SECRET
   npm run seed
   npm run dev
   ```

3. **Set up the frontend**
   ```
   cd ../frontend
   npm install
   npm run dev
   ```

### Running the Application
- Start MongoDB (ensure it's running).
- Run the backend and frontend as described above.
- Access the application at `http://localhost:3000`.

## Manual Verification Checklist
- Signup -> redirected to /assessment
- Complete assessment -> localStorage['assessment'] and DB saved, redirected to /home
- Upload a recording on Pronunciation page -> server saves file and returns id/path
- Call /api/recordings/analyze with recording id -> returns analysis (mock)
- Edit profile -> changes stored in DB (or local fallback) and reflected in UI
- Settings theme toggle persists after reload
- Logout clears token and redirects to /login

## Summary of Changes
- Created a full-stack application with a structured frontend and backend.
- Implemented all required pages, components, contexts, and services in the frontend.
- Developed the backend with necessary models, routes, controllers, and middleware.
- Added a seed script for initial data population.
- Ensured error handling and consistent response structures across the application.
- Provided documentation and setup instructions in README files.