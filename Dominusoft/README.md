# Dominusoft Hotel - MERN Stack Application

A complete MERN (MongoDB, Express, React, Node.js) stack web application for hotel management with booking system, contact form, and admin panel.

## Project Structure

```
Dominusoft/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Contact.js
│   │   │   └── Booking.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── contactRoutes.js
│   │   │   └── bookingRoutes.js
│   │   └── middleware/
│   │       └── authMiddleware.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   └── ProtectedRoute.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── About.js
    │   │   ├── Contact.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   └── Admin.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React 18
- React Router DOM
- React Bootstrap
- Axios for API calls
- Bootstrap 5

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/dominusoft-hotel
JWT_SECRET=your_jwt_secret_here_change_in_production
ADMIN_KEY=your_admin_creation_key_here
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/create-admin` - Create admin account (requires adminKey)
- `GET /api/auth/me` - Get current user (protected)

### Contacts
- `POST /api/contacts` - Submit contact form (public)
- `GET /api/contacts` - Get all contacts (admin only)
- `DELETE /api/contacts/:id` - Delete contact (admin only)

### Bookings
- `POST /api/bookings` - Create booking (user)
- `GET /api/bookings/mine` - Get user's bookings (user)
- `GET /api/bookings` - Get all bookings (admin only)
- `PUT /api/bookings/:id` - Update booking (admin only)
- `DELETE /api/bookings/:id` - Delete booking (admin only)

### Health Check
- `GET /` - API health check

## Features

### Public Pages
- **Home**: Welcome page with hotel information
- **About Us**: Information about the hotel
- **Contact Us**: Contact form (saves to MongoDB)

### User Features (After Login)
- **Dashboard**: Create and view personal bookings
- Booking form with fields: Full Name, Phone, Room Type, Check-in, Check-out, Notes

### Admin Features
- **Admin Panel**: 
  - View all bookings
  - Edit bookings
  - Delete bookings
  - View contact messages
  - Delete contact messages

## Creating an Admin Account

To create the first admin account, make a POST request to `/api/auth/create-admin`:

```bash
curl -X POST http://localhost:5000/api/auth/create-admin \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "email": "admin@example.com",
    "password": "yourpassword",
    "adminKey": "your_admin_creation_key_here"
  }'
```

Replace `your_admin_creation_key_here` with the value from your `.env` file.

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `ADMIN_KEY` - Key for creating admin accounts

## Notes

- All pages include responsive Navbar and Footer
- JWT tokens expire after 7 days
- Passwords are hashed using bcryptjs
- Protected routes require authentication
- Admin routes require admin role

## License

This project is part of the Dominusoft Hotel application.
