# Real-Time Role-Based Analytics Dashboard Platform

## Overview

A production-style full-stack analytics dashboard platform built using React, Node.js, Express, MySQL, Socket.IO, Docker, Swagger, and JWT authentication.

This project demonstrates modern backend engineering practices including:

- JWT Authentication
- Role-Based Access Control (RBAC)
- RESTful API Architecture
- Real-Time Dashboard Updates
- Activity Logging
- Session Monitoring
- Swagger API Documentation
- Docker Containerization
- API Rate Limiting
- Environment-Based Configuration
- Modular MVC Backend Design

The platform supports both admin and user workflows with secure APIs and live dashboard monitoring.

---

# Features

## Authentication & Security

- JWT Authentication
- Password hashing using bcrypt
- Protected backend routes
- Role-Based Access Control
- Session tracking
- Login activity monitoring
- Express rate limiting for API abuse prevention

---

## Dashboard Features

- Real-time dashboard statistics
- Live chart updates
- User activity monitoring
- Session tracking dashboard
- Role badges and protected views
- Responsive SaaS-style UI

---

## Item Management

Users can:
- Create items
- Edit items
- Delete items
- View their own data

Admins can:
- View all user items
- Monitor activities
- Monitor sessions
- Manage users

---

## Real-Time Features

Implemented using Socket.IO:
- Live activity feed
- Auto-refresh dashboard
- Real-time chart updates
- Live session monitoring

---

# Technology Stack

## Frontend

- React.js
- React Router DOM
- Recharts
- CSS-in-JS styling

## Backend

- Node.js
- Express.js
- MySQL
- JWT
- Socket.IO
- Swagger
- Docker
- Express Rate Limit

---

# Architecture

```text
React Frontend
       ↓
Express REST API
       ↓
JWT Authentication Layer
       ↓
Controllers / Middleware
       ↓
MySQL Database
```

---

# Project Structure

```text
simple-api-mysql/
│
├── controllers/
├── middleware/
├── routes/
├── utils/
├── db/
├── frontend-new/
├── public/
├── Dockerfile
├── swagger.js
├── .env
├── package.json
├── index.js
└── README.md
```

---

# Environment Variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=simple_api
PORT=3000
JWT_SECRET=your_secret
```

---

# Backend Setup

## Install dependencies

```bash
npm install
```

## Run backend locally

```bash
node index.js
```

Backend URL:

```text
http://localhost:3000
```

---

# Frontend Setup

Navigate to frontend directory:

```bash
cd frontend-new
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm start
```

Frontend URL:

```text
http://localhost:3001
```

---

# Docker Support

## Build Docker Image

```bash
docker build -t analytics-dashboard-api .
```

## Run Docker Container

```bash
docker run -p 3000:3000 ^
-e DB_HOST=host.docker.internal ^
-e DB_USER=root ^
-e DB_PASSWORD=your_password ^
-e DB_NAME=simple_api ^
analytics-dashboard-api
```

---

# Swagger API Documentation

Swagger documentation available at:

```text
http://localhost:3000/api-docs
```

Documented APIs:
- Authentication APIs
- Item APIs
- User APIs
- Session APIs
- Activity APIs

---

# API Security

Implemented:
- JWT authorization
- Route protection
- Password hashing
- Request validation
- Rate limiting
- Role-based access

---

# Real-Time Dashboard

Socket.IO enables:
- Live dashboard updates
- Real-time analytics
- Session monitoring
- Activity feed updates

---

# Rate Limiting

Implemented using Express Rate Limit.

### Global API Limiter
Protects all APIs from excessive requests.

### Auth Limiter
Protects login endpoints from brute-force attacks.

---

# Dashboard Modules

| Module | Description |
|--------|-------------|
| Dashboard | Analytics overview |
| Items | CRUD item management |
| Users | Admin-only user management |
| Activity | User activity monitoring |
| Sessions | Login session tracking |

---

# Engineering Concepts Demonstrated

- REST API Design
- Backend Architecture
- Middleware Design
- Real-Time Communication
- Authentication & Authorization
- Database Relationships
- MVC Architecture
- Docker Containerization
- API Security
- Environment Configuration
- Frontend/Backend Integration

---

# Future Improvements

- Redis caching
- Kubernetes support
- AWS deployment
- CI/CD pipelines
- Jest unit testing
- GraphQL APIs
- Microservices architecture

---

# Resume Impact

This project demonstrates:
- Production-style backend engineering
- Real-time systems development
- API-first architecture
- Secure authentication systems
- Infrastructure & deployment understanding
- Full-stack integration skills

Suitable for:
- Backend Engineering Roles
- Full Stack Roles
- SaaS/FinTech Startups
- Platform Engineering Internships
- Stripe-style engineering environments

---

# Author

Karan Demta

---

# License

MIT License
