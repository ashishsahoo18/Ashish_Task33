
# Task 33 – MERN Stack To-Do List Application

A full-stack To-Do List application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application follows a three-tier backend architecture using Controllers, Services, and Routes, with a React frontend integrated through Axios and MongoDB Atlas for persistent data storage.

## Features

- Create new tasks with a title and optional description.
- View all tasks stored in MongoDB Atlas.
- Edit existing task titles and descriptions.
- Delete tasks.
- Mark tasks as completed or pending.
- Search tasks by title or description.
- Filter tasks by status: All, Pending, and Completed.

- Mongoose schema validation.
- Loading indicators and empty states.
- Error messages with retry functionality.
- RESTful APIs with centralized error handling.
- Responsive React user interface.

## Tech Stack

### Frontend
- React 19
- Vite
- Axios
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js 5
- Mongoose
- dotenv
- CORS

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub
- npm

## Project Architecture

The application follows a three-tier backend architecture:

1. **Routes:** Defines API endpoints and connects requests to controllers.
2. **Controllers:** Handles HTTP requests and responses.
3. **Services:** Contains business logic and database operations.

The Mongoose model manages task data and validation, while centralized middleware handles application errors.

## Project Structure

```text
Ashish_Task33/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── services/
│   │   └── taskService.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchFilterBar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskList.jsx
│   │   ├── services/
│   │   │   └── taskApi.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ashishsahoo18/Ashish_Task33.git
cd Ashish_Task33
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory using `.env.example` as a template.

Add your environment variables:

```env
PORT=5000
MONGO_URL=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Replace `MONGO_URL` with your actual MongoDB Atlas connection string targeting the `Ashish_Task33` database. In production on Render, do not set `PORT` manually; Render injects it automatically, and set `CLIENT_URL` (or `CORS_ORIGINS`) to your deployed frontend origin.

Start the backend development server:

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:5000
```

Expected terminal output:

```text
MongoDB Connected Successfully!
Server running on port 5000
```

### 3. Frontend Setup

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

The frontend uses the Vite development proxy to forward `/api` requests to the backend at `http://localhost:5000`.

If your frontend configuration requires an environment variable, create `frontend/.env` using `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

In production on Vercel, `VITE_API_BASE_URL` is configured to point to the deployed Render API (`https://ashish-task33.onrender.com/api`).

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal. The default Vite URL is:

```text
http://localhost:5173
```

## API Documentation

**Local Base URL:** `http://localhost:5000`  
**Production Base URL:** `https://ashish-task33.onrender.com`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update task details |
| PATCH | `/api/tasks/:id/status` | Update task completion status |
| PATCH | `/api/tasks/:id` | Toggle task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/search?q=keyword` | Search tasks |

### Search and Filtering

Retrieve tasks using optional query parameters:

```text
GET /api/tasks?search=assignment&status=pending
```

Supported status filters:

- `all`
- `pending`
- `completed`

Search supports task titles and descriptions.

### Example: Create a Task

**Request:**

```http
POST /api/tasks
Content-Type: application/json
```

Request body:

```json
{
  "title": "Complete Task 33",
  "description": "Test the MERN stack application"
}
```

**Example Response:**

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "66b000000000000000000001",
    "title": "Complete Task 33",
    "description": "Test the MERN stack application",
    "completed": false,
    "createdAt": "2026-12-15T12:00:00.000Z",
    "updatedAt": "2026-12-15T12:00:00.000Z"
  }
}
```

*The response above is an illustrative example.*

## Task Model and Validation

The Mongoose Task schema contains:

| Field | Type | Validation |
|---|---|---|
| title | String | Required, trimmed, 1–120 characters |
| description | String | Optional, trimmed, maximum 500 characters |
| completed | Boolean | Default: false |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

The schema uses Mongoose timestamps to maintain creation and update dates.

## Error Handling

The backend implements centralized error-handling middleware.

It handles:

- Mongoose validation errors.
- Invalid MongoDB ObjectIds.
- Missing task records.
- Invalid JSON requests.
- Application and server errors.

Appropriate HTTP status codes are returned for successful and unsuccessful requests.

## Testing

The backend API can be tested using Postman.

The following operations should be verified:

1. Create a task.
2. Retrieve all tasks.
3. Retrieve a task by ID.
4. Update task details.
5. Search tasks.
6. Change task completion status.
7. Delete a task.
8. Verify that deleted tasks are no longer available.

The frontend can also be tested by creating, editing, searching, filtering, completing, deleting and refreshing tasks to verify database persistence.

## Environment Variables and Security

- Store MongoDB credentials in `backend/.env`.
- Never commit `.env` files to GitHub.
- Keep `backend/.env` and `frontend/.env` excluded through `.gitignore`.
- Use `.env.example` files with placeholder values.
- Never expose database passwords or connection strings in source code or public repositories.

## Author

**Ashish Sahoo**

GitHub: https://github.com/ashishsahoo18

## Deployment Configuration

### Backend (Render — `Ashish_Task33`)

- **Live URL:** https://ashish-task33.onrender.com/
- **Root Directory:** `backend`
- **Runtime:** Node.js
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URL`: MongoDB Atlas connection string (`Ashish_Task33` database)
  - `CLIENT_URL`: `https://ashish-task33.vercel.app` (for CORS allowlisting)
  - `NODE_ENV`: `production`
- **MongoDB Atlas Network Access:** Configured with Render's Ohio outbound IP ranges (`74.220.50.0/24` and `74.220.58.0/24`).

### Frontend (Vercel — `ashish-task33`)

- **Live URL:** https://ashish-task33.vercel.app/
- **Root Directory:** `frontend`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:** `VITE_API_BASE_URL=https://ashish-task33.onrender.com/api`

## Project Links

- **Live Frontend (Vercel):** https://ashish-task33.vercel.app/
- **Live Backend API (Render):** https://ashish-task33.onrender.com/
- **GitHub Repository:** https://github.com/ashishsahoo18/Ashish_Task33

## License

This project was developed for educational and internship assignment purposes.