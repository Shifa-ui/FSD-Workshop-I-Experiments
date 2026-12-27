# Experiment 11: Dockerizing a Node.js and MongoDB Application

## Prerequisites
- **Docker Desktop** installed and **running**
- **MongoDB** running locally on port `27017` (or a MongoDB Atlas connection URI)

## Step 1: Build the Docker Image
```powershell
cd EXP11
docker build -t fsd-student-api .
```

## Step 2: Run the Container
Pass `PORT` and `MONGODB_URI` at runtime using `-e` (never hardcode secrets in `Dockerfile`):

**Option A — Run MongoDB inside Docker too (recommended; no Windows `mongod.cfg` change needed):**
```powershell
docker network create fsd-net
docker run -d --name mongo-db --network fsd-net mongo:7
docker run --name student-api -d --network fsd-net -p 3000:3000 `
  -e PORT=3000 `
  -e MONGODB_URI="mongodb://mongo-db:27017/studentDB" `
  fsd-student-api
```
*(Notice we do not publish `-p 27017:27017` because your local Windows MongoDB service already uses port 27017.)*

**Option B — Connect to MongoDB Atlas:**
```powershell
docker run --name student-api -d -p 3000:3000 `
  -e PORT=3000 `
  -e MONGODB_URI="YOUR_ATLAS_CONNECTION_STRING" `
  fsd-student-api
```

> **Note:** Your local Windows `mongod.cfg` has `bindIp: 127.0.0.1`, so containers cannot connect to it via `host.docker.internal` unless you change system settings. Option A (Docker network) or Option B (Atlas) works cleanly without modifying Windows MongoDB settings.

## Step 3: Check Status, Logs & API
```powershell
docker ps
docker logs student-api
```
Open in browser or Postman:
- `http://localhost:3000/` → `Student API is running`
- `http://localhost:3000/students` → JSON array of students

## Step 4: Stop and Remove Containers
```powershell
docker stop student-api mongo-db
docker rm student-api mongo-db
```
