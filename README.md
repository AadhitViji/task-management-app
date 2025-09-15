# Task Management Application

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing tasks with user authentication and JWT tokens.

## Features

### Core Features
- **User Authentication**: Register and login with JWT tokens
- **Task Management**: Complete CRUD operations (Create, Read, Update, Delete)
- **Task Properties**: Title, Description, Status (Pending/In-Progress/Completed), Priority (Low/Medium/High)
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- **Secure**: Password hashing with bcrypt and JWT authentication

### Bonus Features
- **Search & Filter**: Search tasks by title/description and filter by status/priority
- **Toast Notifications**: User feedback with react-toastify
- **Dashboard Statistics**: Visual overview of task counts by status
- **Due Dates**: Optional due date tracking for tasks

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **React Toastify** - Notifications

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd task-management-app
```

### 2. Install backend dependencies
```bash
npm install
```

### 3. Install frontend dependencies
```bash
cd client
npm install
cd ..
```

### 4. Environment Configuration
Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=30d
```

**Important**: Change the `JWT_SECRET` to a secure random string in production.

### 5. Database Setup
- Install MongoDB locally or use MongoDB Atlas
- The application will automatically create the database and collections
- Default database name: `taskmanager`

## Running the Application

### Development Mode

#### Start the backend server:
```bash
npm run dev
```
Backend will run on http://localhost:5000

#### Start the frontend development server:
```bash
npm run client
```
Frontend will run on http://localhost:3000

#### Run both concurrently:
```bash
# Install concurrently if not already installed
npm install -g concurrently

# Add this script to package.json and run:
npm run dev:full
```

### Production Mode

#### Build the React app:
```bash
npm run build
```

#### Start the production server:
```bash
npm start
```

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Task Routes (`/api/tasks`)
- `GET /api/tasks` - Get all tasks for logged-in user (with optional filters)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Query Parameters for GET /api/tasks
- `status` - Filter by status (pending, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title and description

## Project Structure

```
task-management-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── context/        # React context providers
│   │   ├── pages/          # Page components
│   │   └── ...
│   └── package.json
├── middleware/             # Express middleware
├── models/                 # Mongoose models
├── routes/                 # Express routes
├── utils/                  # Utility functions
├── .env                    # Environment variables
├── package.json           # Backend dependencies
├── server.js              # Express server
└── README.md
```

## Usage

### 1. Register/Login
- Visit http://localhost:3000
- Create a new account or login with existing credentials
- JWT token is stored in localStorage for authentication

### 2. Dashboard
- View task statistics (Total, Pending, In Progress, Completed)
- Create new tasks with the "Add New Task" button
- Filter tasks by status, priority, or search terms

### 3. Task Management
- **Create**: Click "Add New Task" and fill in the form
- **Read**: View all tasks in the dashboard grid
- **Update**: Click the edit icon on any task card
- **Delete**: Click the delete icon and confirm

### 4. Task Features
- Change task status directly from the task card dropdown
- Set priority levels and due dates
- Search tasks by title or description
- Filter by status or priority

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token authentication
- Protected routes (middleware authentication)
- Input validation with express-validator
- CORS enabled for cross-origin requests

## Error Handling

- Comprehensive error handling on both frontend and backend
- User-friendly error messages with toast notifications
- Validation errors displayed to users
- 404 page for invalid routes

## Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=30d
```

### Deployment Platforms
- **Heroku**: Includes heroku-postbuild script
- **Netlify**: For frontend deployment
- **Vercel**: Full-stack deployment
- **Railway**: Database and backend hosting

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@pokaktech.com or create an issue in the repository.

---

**Built with ❤️ by Pokak Technologies Pvt Ltd**
