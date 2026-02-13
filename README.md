# Task Manager API

A full-stack task management application with user authentication, role-based access control, and a modern web interface. Users can create, manage, and organize their tasks with a secure backend API and responsive React frontend.

## Features

- **User Authentication**: Secure user registration and login with JWT tokens
- **Task Management**: Create, read, update, and delete tasks
- **Role-Based Access Control**: Different permission levels for regular users and administrators
- **Dashboard**: User-friendly dashboard for viewing and managing tasks
- **Input Validation**: Server-side validation for all user inputs
- **Error Handling**: Comprehensive error handling and meaningful error messages
- **Responsive UI**: Mobile-friendly interface built with React and Tailwind CSS
- **Password Security**: Bcrypt hashing for secure password storage

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT)
- **Password Security**: bcryptjs
- **Validation**: express-validator
- **CORS**: Enabled for cross-origin requests

### Frontend
- **Library**: React 19
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Authentication**: JWT with jwt-decode
- **Testing**: Jest and React Testing Library

## Project Structure

```
task-manager-api/
├── backend/
│   ├── config/          # Configuration files
│   ├── controllers/      # Request handlers
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/       # Express middleware
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── validate.js
│   ├── models/          # Database schemas
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/          # API routes
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── app.js           # Express app setup
│   ├── server.js        # Server entry point
│   └── package.json
│
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── pages/       # React components
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── services/    # API service
│   │   │   └── api.js
│   │   ├── App.js       # Root component
│   │   └── index.js     # React entry point
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md            # This file
```

## Data Models

### User
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  timestamps: { createdAt, updatedAt }
}
```

### Task
```javascript
{
  title: String (required),
  description: String,
  user: ObjectId (reference to User),
  timestamps: { createdAt, updatedAt }
}
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-manager
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

4. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (if needed for API configuration):
```
REACT_APP_API_URL=http://localhost:5000/api/v1
```

4. Start the development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## Running the Project

### Start Backend
```bash
cd backend
npm run dev
```

### Start Frontend (in a new terminal)
```bash
cd frontend
npm start
```

### Production Build
Frontend build:
```bash
npm run build
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login

### Tasks
- `GET /api/v1/tasks` - Get user's tasks (requires authentication)
- `POST /api/v1/tasks` - Create a new task (requires authentication)
- `PUT /api/v1/tasks/:id` - Update a task (requires authentication)
- `DELETE /api/v1/tasks/:id` - Delete a task (requires authentication)

### Admin
- `GET /api/v1/admin/users` - Get all users (requires admin role)
- `POST /api/v1/admin/users` - Create a user (requires admin role)
- Other admin endpoints as defined in adminRoutes.js

## Middleware

- **authMiddleware**: Verifies JWT tokens and validates user authentication
- **errorMiddleware**: Handles and formats all errors in the application
- **roleMiddleware**: Enforces role-based access control
- **validate**: Express validator for input validation

## Security Features

- JWT-based stateless authentication
- Bcrypt password hashing with salt rounds
- Role-based access control (RBAC)
- CORS protection
- Input validation and sanitization
- HTTP-only cookie support (can be implemented)

## Environment Variables

### Backend
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRE` - JWT expiration time

### Frontend
- `REACT_APP_API_URL` - Backend API base URL

## Development

### Adding New Features

1. **Backend**: Add routes in `routes/`, controllers in `controllers/`, and models in `models/`
2. **Frontend**: Create components in `pages/` and use the API service in `services/api.js`

### Testing
```bash
# Frontend tests
cd frontend
npm test

# Backend tests (to be implemented)
cd backend
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For issues, questions, or suggestions, please open an issue on the repository.

## Future Enhancements

- [ ] Task categories and tags
- [ ] Task priorities and due dates
- [ ] Task sharing and collaboration
- [ ] Email notifications
- [ ] Dark mode UI
- [ ] File attachments for tasks
- [ ] Advanced search and filtering
- [ ] Task analytics and statistics
- [ ] Two-factor authentication
- [ ] API rate limiting

## Author

Task Manager API

---

SCREEN SHORTS:
Login page:
![alt text](image-2.png)

Register page:
![alt text](image-3.png)

Dashboard:
![alt text](image-1.png)

Admin panel:
![alt text](image-4.png)

**Last Updated**: February 2026

The system is designed using a modular architecture for scalability. 
JWT enables stateless authentication. 
The system can be scaled using microservices architecture. 
Caching can be implemented using Redis. 
Load balancing can be done using Nginx. 
Docker can be used for containerized deployment.



