# GrowFast — Full‑Stack Course Platform

A React + Node.js + MongoDB application for browsing and managing courses with search, filters, pagination, and a modern UI.

## Features
- React frontend (Create React App + Tailwind CSS, dark mode)
- Node.js/Express backend with REST API
- MongoDB with Mongoose ODM
- Search, category/price/rating filters, sorting, pagination
- Course detail pages
- Seed script with sample data

## Monorepo Structure
```
root/
├─ backend/               # Node.js + Express + MongoDB API
│  ├─ server.js
│  ├─ models/
│  ├─ routes/
│  ├─ config/
│  ├─ scripts/seedData.js
│  └─ package.json
└─ growfast/              # React frontend (CRA)
   ├─ src/
   ├─ public/
   └─ package.json
```

## Prerequisites
- Node.js 16+ (18+ recommended)
- npm 8+
- MongoDB (local or Atlas)

## 1) Backend Setup (API)
1. Open a terminal in `backend/`:
   ```bash
   cd ../backend
   npm install
   ```
2. Configure environment:
   ```bash
   # Copy example and edit if needed
   copy env.example .env  # Windows PowerShell
   # or
   cp env.example .env    # macOS/Linux
   ```
   Edit `.env` as needed (defaults):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/growfast
   ```
3. (Optional) Seed the database with sample courses:
   ```bash
   npm run seed
   ```
4. Start the API server (dev mode with nodemon):
   ```bash
   npm run dev
   ```
   - API base URL: `http://localhost:5000/api`
   - Health check: `http://localhost:5000/api/health`

## 2) Frontend Setup (React)
1. In a new terminal, go to the frontend app:
   ```bash
   cd growfast
   npm install
   ```
2. (Optional) Configure API base URL (defaults to `http://localhost:5000/api`):
   Create `.env` in `growfast/` if you want to override:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```
3. Start the React dev server:
   ```bash
   npm start
   ```
   - App URL: `http://localhost:3000`

## Common Tasks
- Start backend (dev):
  ```bash
  cd backend && npm run dev
  ```
- Start frontend (dev):
  ```bash
  cd growfast && npm start
  ```
- Seed database:
  ```bash
  cd backend && npm run seed
  ```

## API Overview
- `GET /api/courses` — list courses (filters: `category`, `search`, `minPrice`, `maxPrice`, `minRating`, `sortBy`, `page`, `limit`)
- `GET /api/courses/categories` — distinct categories
- `GET /api/courses/levels` — distinct levels
- `GET /api/courses/instructors` — distinct instructors
- `GET /api/courses/stats` — aggregate statistics
- `GET /api/courses/:id` — course by id
- `POST /api/courses` — create course
- `PUT /api/courses/:id` — update course
- `DELETE /api/courses/:id` — delete course
- `POST /api/courses/:id/rate` — rate course (1–5)

## Troubleshooting
- Backend port in use: change `PORT` in `backend/.env`.
- MongoDB connection errors: ensure MongoDB is running and `MONGODB_URI` is correct.
- Frontend cannot reach API: verify backend is on `http://localhost:5000` and update `REACT_APP_API_URL` if needed. Restart `npm start` after changing `.env`.
- Empty UI: run `npm run seed` in `backend` to populate sample data.

## Notes
- The frontend now loads data from the backend API (the old `src/data/courses.json` is no longer used for listing pages).
- For production, build the frontend (`npm run build` in `growfast/`) and run the backend (`npm start` in `backend/`). The backend can be configured to serve the built assets.