# Primetrade.ai — Frontend Developer Intern Assignment

**Project**: Full-stack demo app (React + Node/Express + MongoDB)  
**Candidate**: Rafiq

## Summary
This is a small, production-style web application demonstrating:

- JWT authentication (register/login/logout)
- Protected dashboard and routes
- CRUD operations for **tasks** and **notes**
- Node/Express backend with MongoDB
- React frontend (Vite) with TailwindCSS
- Toast notifications & client/server validation

Brand note: UI shows **Primetrade.ai**.

## Repo Structure

/backend      # Express server, models, routes, .env for development
/frontend     # React (Vite) app, TailwindCSS, pages & components

## Quick Start (Local Development)

### Prerequisites
- Node.js ≥ 16
- npm
- MongoDB running locally (or a cloud connection URI)

## Backend Setup

cd backend
cp .env.example .env     # then edit .env with real values
npm install
npm run dev              # if nodemon available
# OR
node index.js

## Frontend Setup

cd frontend
npm install
npm run dev

## API (Postman)

See backend/postman_collection.json

## Environment Variables

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/primetrade_dev
JWT_SECRET=your_secret_here

## Contact / Submission

Send GitHub repository link + screenshots + Postman collection to:

saami@bajarangs.com
nagasai@bajarangs.com
chetan@bajarangs.com

CC: sonika@primetrade.ai
