# Student REST API (FSD Workshop-I — Experiment 10)

## Overview
A modular Node.js, Express, and MongoDB REST API for managing student records (`rollNo`, `name`, `age`, `branch`), organized with a clean folder structure, `.gitignore`, `.env.example`, and GitHub version control best practices.

## Features
- Create, read, update, and delete student records (CRUD)
- Mongoose schema validation (`required`, `unique`, `min`/`max`, `timestamps`)
- Clean modular structure (`models/`, `routes/`, `server.js`)
- Environment variable configuration using `dotenv` (no secrets committed)
- Proper HTTP status codes (`200`, `201`, `400`, `404`, `500`)

## Technology Stack
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB (Local or MongoDB Atlas)
- **ODM:** Mongoose
- **Config:** dotenv
- **Version Control:** Git & GitHub

## Folder Structure
```text
EXP10/
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Prerequisites
- Node.js LTS (v18+ recommended) and npm
- MongoDB Community Server (running locally) **or** a MongoDB Atlas cluster
- Git and a GitHub account
- Postman (or equivalent API client)

## Installation
```bash
cd EXP10
npm install
```

## Environment Setup
Copy `.env.example` to `.env` and update the MongoDB URI if needed:
```bash
cp .env.example .env
```
Example `.env`:
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```
> **Security Note:** Never commit `.env`, `node_modules/`, database passwords, or API keys to GitHub.

## Run Command
```bash
npm start
```
Expected terminal output:
```text
MongoDB connected
API running on port 3000
```

## API Endpoints

| Method | Endpoint | Description | Request Body | Success Status |
| :--- | :--- | :--- | :--- | :---: |
| `GET` | `/` | Health / welcome message | — | `200 OK` |
| `POST` | `/students` | Create a new student | `{ "rollNo", "name", "age", "branch" }` | `201 Created` |
| `GET` | `/students` | Get all students | — | `200 OK` |
| `PUT` | `/students/:id` | Update a student by `_id` | Partial or full student JSON | `200 OK` |
| `DELETE` | `/students/:id` | Delete a student by `_id` | — | `200 OK` |

## Testing Instructions (Postman)
1. **Create a student:** `POST http://localhost:3000/students`  
   Body (`raw` → `JSON`):
   ```json
   {
     "rollNo": "CSE201",
     "name": "Anaya",
     "age": 20,
     "branch": "CSE"
   }
   ```
   Copy the returned `_id`.
2. **List all students:** `GET http://localhost:3000/students`
3. **Update a student:** `PUT http://localhost:3000/students/<ID>`  
   Body (`raw` → `JSON`):
   ```json
   { "age": 21 }
   ```
4. **Delete a student:** `DELETE http://localhost:3000/students/<ID>`

## Git Verification
Verify that `.env` and `node_modules/` are excluded before pushing:
```bash
git status
git check-ignore -v EXP10/.env EXP10/node_modules
```
If a secret is ever accidentally committed, remove it from Git history and **rotate/revoke** the exposed credential immediately—deleting the file in a later commit does not erase history.
