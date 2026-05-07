# Employee Attendance Portal

## 📋 Overview
A fullstack web application for managing employee attendance and leave requests.  
Supports three roles: **Employee, Manager, HR**, each with distinct permissions.

## Tech Stack
- Frontend: React.js
- Backend: Node.js (Express)
- Database: PostgreSQL + Sequelize
- Auth: JWT with 15-min expiry 

---

## ⚙️ Prerequisites
- Node.js (>= 18.x)
- PostgreSQL (>= 14.x)
- npm 


## 🔑 Environment Variables
Create a `.env` file in the **backend** folder with the following:

DB_HOST=localhost
DB_PORT=5432
DB_NAME=attendance_db
DB_USER=postgres
DB_PASS=yourpassword

JWT_SECRET=secretKey
TOKEN_EXPIRY=15m


## 🗄️ Database Setup

1. Log into PostgreSQL:

   psql -U postgres
   
2. Create the database:

  CREATE DATABASE attendance_db;
  
3. Run the provided SQL script (database.sql) to create tables and seed initial data:
   psql -U postgres -d attendance_db -f database.sql

## 🔑 Migration

1. Install Sequelize CLI: 
npm install -g sequelize-cli

2. Initialize Sequelize:
npx sequelize-cli init

3. Run migrations:
npx sequelize-cli db:migrate

4. Seed initial data:


npx sequelize-cli db:seed:all
---

## Setup Instructions
1. Clone repo
2. Backend:
   - `cd backend`
   - `npm install`
   - Configure `.env` with DB credentials
   - Run migrations:: `npm run migrate` 
   - Start server:: `npm run dev` or `npm start`
3. Frontend:
   - `cd frontend`
   - `npm install`
   - `npm start`
4. Database:
   - Run `database.sql` in PostgreSQL

---
