# MERN Docker Notes App

## Project Overview

This project is a full-stack Notes Application built using the MERN Stack and containerized using Docker.

The objective of this project was not only to build a working MERN application but also to learn and implement Docker concepts including Images, Containers, Networks, Volumes, Dockerfiles, and Docker Compose.

---

# Tech Stack

## Frontend

* React
* Vite
* Axios

## Backend

* Node.js
* Express.js
* Mongoose

## Database

* MongoDB

## Containerization

* Docker
* Docker Compose

---

# Application Features

* Create Notes
* View Notes
* MongoDB Data Persistence
* Dockerized Frontend
* Dockerized Backend
* Dockerized Database
* Multi-Container Architecture
* Docker Compose Orchestration

---

# Project Architecture

Browser
│
▼
Frontend Container (React + Vite)
│
▼
Backend Container (Express)
│
▼
Mongo Container (MongoDB)

Docker Network:
compose_default

Docker Volume:
mongo-data

---

# Project Structure

mern-docker-app/

backend/
│
├── Dockerfile
├── package.json
├── package-lock.json
└── server.js

frontend/
│
├── Dockerfile
├── package.json
├── package-lock.json
└── src/

docker-compose.yml

README.md

.gitignore

---

# Phase 1: Build Backend Application

## Create Backend Folder

mkdir backend

cd backend

## Initialize Node Project

npm init -y

## Install Dependencies

npm install express mongoose cors

## Create server.js

Features:

* Express Server
* MongoDB Connection
* GET /notes
* POST /notes

## Start Backend

node server.js

---

# Phase 2: MongoDB Setup

MongoDB was initially run using Docker.

## Pull MongoDB Image

docker pull mongo

## Run Mongo Container

docker run -d 
--name mongo 
-p 27017:27017 
mongo

## Verify

docker ps

Expected:

mongo container running

---

# Phase 3: Backend API Testing

## Create Note

curl -X POST 
-H "Content-Type: application/json" 
-d '{"title":"Learn Docker"}' 
http://localhost:5000/notes

## Fetch Notes

curl http://localhost:5000/notes

Expected:

[
{
"_id":"...",
"title":"Learn Docker"
}
]

---

# Phase 4: Create React Frontend

## Create Vite Application

npm create vite@latest frontend

Select:

React
JavaScript

## Install Dependencies

cd frontend

npm install

npm install axios

## Start Frontend

npm run dev

Frontend URL:

http://localhost:5173

---

# Phase 5: Connect Frontend and Backend

Axios was used to communicate with the backend API.

Frontend Features:

* Add Note
* View Notes

API Endpoints Used:

GET /notes

POST /notes

---

# Phase 6: Dockerize Backend

## Create Backend Dockerfile

FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

CMD ["node","server.js"]

---

## Create .dockerignore

node_modules

npm-debug.log

---

## Build Backend Image

docker build -t notes-backend:v1 .

Verify:

docker images

---

## Create Network

docker network create mern-net

---

## Run Mongo Container on Network

docker run -d 
--name mongo 
--network mern-net 
mongo

---

## Update Mongo Connection

Before:

mongodb://localhost:27017/notesdb

After:

mongodb://mongo:27017/notesdb

Reason:

Containers communicate using container names inside Docker networks.

---

## Run Backend Container

docker run -d 
--name backend 
--network mern-net 
-p 5000:5000 
notes-backend:v1

---

## Verify Backend Logs

docker logs backend

Expected:

Mongo Connected

Server Running on Port 5000

---

# Phase 7: Dockerize Frontend

## Create Frontend Dockerfile

FROM node:22

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm","run","dev","--","--host"]

---

## Create Frontend .dockerignore

node_modules

dist

---

## Build Frontend Image

docker build -t notes-frontend:v1 .

---

## Run Frontend Container

docker run -d 
--name frontend 
--network mern-net 
-p 5173:5173 
notes-frontend:v1

---

## Verify

Open:

http://localhost:5173

Application should be accessible from the browser.

---

# Phase 8: Docker Compose

Managing multiple containers manually becomes difficult.

Docker Compose was introduced to orchestrate:

* Frontend
* Backend
* MongoDB

using a single configuration file.

---

## docker-compose.yml

services:

mongo:
image: mongo

```
volumes:
  - mongo-data:/data/db
```

backend:
build: ./backend

```
ports:
  - "5000:5000"

depends_on:
  - mongo
```

frontend:
build: ./frontend

```
ports:
  - "5173:5173"

depends_on:
  - backend
```

volumes:
mongo-data:

---

# Start Complete Application

docker compose up -d

---

# Stop Application

docker compose down

---

# View Running Containers

docker ps

---

# View Logs

docker compose logs

docker compose logs backend

docker compose logs frontend

docker compose logs mongo

---

# Docker Concepts Learned

## Image

Blueprint of an application.

Example:

notes-backend:v1

notes-frontend:v1

---

## Container

Running instance of an image.

Example:

frontend

backend

mongo

---

## Docker Network

Allows containers to communicate using names.

Example:

backend → mongo

using:

mongodb://mongo:27017

---

## Docker Volume

Persistent storage for MongoDB.

Example:

mongo-data

Without volume:
Data is lost when container is removed.

With volume:
Data persists.

---

## Dockerfile

Instructions used to build Docker images.

Process:

Source Code
↓
Dockerfile
↓
Docker Image
↓
Docker Container

---

## Docker Compose

Used to manage multiple containers together.

Single Command:

docker compose up -d

starts:

* Frontend
* Backend
* MongoDB

---

# Useful Docker Commands

## Images

docker images

## Containers

docker ps

docker ps -a

## Logs

docker logs backend

docker logs frontend

docker logs mongo

## Enter Container

docker exec -it backend bash

docker exec -it mongo bash

## Networks

docker network ls

docker network inspect mern-net

## Volumes

docker volume ls

docker volume inspect mongo-data

## Remove Container

docker rm -f container-name

## Remove Image

docker rmi image-name

---

# Future Improvements

* Environment Variables (.env)
* Multi-Stage Docker Builds
* Nginx Reverse Proxy
* Production Deployment
* AWS EC2 Deployment
* CI/CD with GitHub Actions
* HTTPS with SSL Certificates

---

# Learning Outcome

This project provided hands-on experience with:

* MERN Stack Development
* REST APIs
* MongoDB Integration
* Docker Images
* Docker Containers
* Docker Networking
* Docker Volumes
* Docker Compose
* Multi-Container Architecture
* Git & GitHub

and serves as a foundation for production deployments and DevOps workflows.
