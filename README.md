# Finance Backend API

## Overview
This project is a backend system for managing financial records with role-based access control.

## Features
- User Authentication (JWT)
- Role-based Access (Admin, Analyst, Viewer)
- Financial Records CRUD
- Filtering (date, category, type)
- Dashboard Summary (income, expense, balance)

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

## Setup

1. Clone repo
2. Install dependencies:
   npm install

3. Create .env file:
   PORT=5000
   MONGO_URI=your_mongodb_url
   JWT_SECRET=your_secret

4. Run server:
   npm run dev

## API Endpoints

### Auth
POST /api/users/register  
POST /api/users/login  

### Records
GET /api/records  
POST /api/records  
PUT /api/records/:id  
DELETE /api/records/:id  

### Dashboard
GET /api/dashboard  

## Assumptions
- Roles define access levels
- JWT used for authentication

## Future Improvements
- Pagination
- Search
- UI Dashboard
