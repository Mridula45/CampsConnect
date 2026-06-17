# CampusConnect

## Overview

CampusConnect is a full-stack web application developed to help students connect with campus activities, access learning resources, and manage events through a secure and user-friendly platform.

## Features

* User Registration and Login
* JWT-based Authentication
* Protected Dashboard Access
* Event Creation and Management
* Resource Sharing and Viewing
* Password Strength Validation
* Secure Password Hashing using bcrypt
* Responsive User Interface

## Tech Stack

### Frontend

* React.js
* React Router
* Axios
* CSS

### Backend

* Node.js
* Express.js
* JWT (JSON Web Token)
* bcryptjs
* Multer

### Database

* SQLite

## Project Structure

Frontend:

* Home Page
* Login Page
* Register Page
* Dashboard
* Events Page
* Resources Page
* Create Event Page

Backend:

* Routes
* Controllers
* Middleware
* Database Configuration

## Authentication Flow

1. User registers with name, email, and password.
2. Password is hashed using bcrypt before storage.
3. User logs in using valid credentials.
4. Server generates a JWT token.
5. Token is stored in Local Storage.
6. Protected routes verify the token before granting access.

## API Endpoints

Authentication:

* POST /api/auth/register
* POST /api/auth/login

Events:

* GET /api/events
* POST /api/events

Resources:

* GET /api/resources
* POST /api/resources

## Security Features

* Password Hashing with bcrypt
* JWT Authentication
* Protected Routes
* Rate Limiting
* Input Validation

## Installation

1. Clone the repository
2. Install frontend dependencies

npm install

3. Install backend dependencies

npm install

4. Start backend server

node server.js

5. Start frontend application

npm run dev

## Future Enhancements

* Role-Based Access Control
* Email Verification
* Event Registration System
* Resource Categories
* Notification System
* Cloud File Storage



Sri Sairam Engineering College
