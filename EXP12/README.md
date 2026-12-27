# Experiment 12: Student Management System (MERN + Docker + Render)

Full-stack Student Management System built with **React (Vite)**, **Express.js**, **MongoDB (Mongoose)**, **Docker**, and ready for deployment on **Render**.

## Folder Structure
```text
EXP12/
├── backend/
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── services/
│   │   │   └── studentService.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .dockerignore
│   ├── .env.example
│   ├── Dockerfile
│   ├── index.html
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## API Endpoints (Backend — Port `5000`)

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) | `200 OK` |
| `GET` | `/api/students` | List all students | `200 OK` |
| `POST` | `/api/students` | Add a student | `201 Created` |
| `PUT` | `/api/students/:id` | Update a student | `200 OK` |
| `DELETE` | `/api/students/:id` | Delete a student | `200 OK` |

## Run Locally (Two Terminals)

### Terminal 1 — Backend
```powershell
cd EXP12/backend
npm install
# Ensure .env exists (copy from .env.example)
npm run dev
```
Backend runs on `http://localhost:5000`.

### Terminal 2 — Frontend
```powershell
cd EXP12/frontend
npm install
# Ensure .env exists (copy from .env.example)
npm run dev
```
Open **`http://localhost:5173`** in your browser. Add a student, refresh the page, and confirm the record persists in MongoDB.

## Build with Docker (when Docker Desktop is running)

### Backend
```powershell
cd EXP12/backend
docker build -t sms-backend .
docker run --name sms-backend -d -p 5000:5000 `
  -e PORT=5000 `
  -e CLIENT_ORIGIN="http://localhost:8080" `
  -e MONGODB_URI="YOUR_MONGODB_URI" `
  sms-backend
```

### Frontend
```powershell
cd EXP12/frontend
docker build --build-arg VITE_API_BASE_URL="http://localhost:5000" -t sms-frontend .
docker run --name sms-frontend -d -p 8080:80 sms-frontend
```
Open **`http://localhost:8080`** in your browser.

## Deploy on Render

1. Push the repository to GitHub (never commit `.env` or `node_modules`).
2. **Backend (Web Service):**
   - Root Directory: `EXP12/backend`
   - Runtime: **Docker** (or Node with Build: `npm install`, Start: `npm start`)
   - Environment Variables:
     - `MONGODB_URI`: your **MongoDB Atlas** connection string
     - `CLIENT_ORIGIN`: your deployed frontend Render URL (e.g. `https://sms-frontend.onrender.com`)
     - `PORT`: `5000` (or let Render assign `PORT`)
   - Health Check Path: `/health`
3. **Frontend (Static Site):**
   - Root Directory: `EXP12/frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable:
     - `VITE_API_BASE_URL`: your deployed backend Render URL (e.g. `https://sms-backend.onrender.com`)
   - *(Note: `VITE_` variables are embedded in the client build—never put secrets in them.)*
4. Rebuild/redeploy the frontend after setting `VITE_API_BASE_URL`, then open the live URL and verify add, list, refresh persistence, and delete.
