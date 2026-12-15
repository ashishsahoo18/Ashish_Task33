# Task 33 – MERN Stack To-Do List Application

A full-stack To-Do List application built using the MERN stack (MongoDB, Express.js, React.js with Vite, and Node.js). The application follows the **Controller → Service → Routes** backend architecture and integrates a responsive React + Axios frontend with MongoDB Atlas.

## Features

- Create new tasks with title and optional description (with Mongoose schema validation)
- View all tasks persisted in MongoDB Atlas
- Edit existing task title and description
- Delete tasks
- Mark tasks as completed or pending (status toggle)
- Search tasks by title or description and filter by status (`All`, `Pending`, `Completed`)
- Loading indicators, empty states, and clear error feedback in the UI
- Structured REST API with centralized error handling and proper HTTP status codes

## Tech Stack

### Frontend
- React 19 (Vite)
- Axios
- HTML5 & CSS3

### Backend
- Node.js & Express 5 (CommonJS)
- Mongoose (MongoDB Atlas)
- dotenv & cors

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

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Ashish_Task33
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (see `backend/.env.example`):

```env
PORT=5000
MONGO_URL=your_mongodb_atlas_connection_string
```

Start the backend development server:

```bash
npm run dev
```

The backend API runs on `http://localhost:5000`.

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
```

Optionally create `frontend/.env` (see `frontend/.env.example`; defaults to `http://localhost:5000/api`):

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the Vite dev server:

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

## API Documentation

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Status Codes |
|---|---|---|---|
| `GET` | `/` | Health check | `200` |
| `GET` | `/api/tasks` | Retrieve all tasks (optional `?search=...&status=all\|pending\|completed`) | `200`, `400` |
| `GET` | `/api/tasks/search` | Search tasks by title or description (`?q=...`, optional `&status=...`) | `200`, `400` |
| `GET` | `/api/tasks/:id` | Retrieve a single task by ID | `200`, `400`, `404` |
| `POST` | `/api/tasks` | Create a new task (`{ title, description?, completed? }`) | `201`, `400` |
| `PUT` | `/api/tasks/:id` | Update task fields (`{ title?, description?, completed? }`) | `200`, `400`, `404` |
| `PATCH` | `/api/tasks/:id/status` | Update or toggle completion status (`{ completed?: boolean }`) | `200`, `400`, `404` |
| `PATCH` | `/api/tasks/:id` | Alias to update or toggle completion status | `200`, `400`, `404` |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | `200`, `400`, `404` |

### Example Request (`POST /api/tasks`)

```json
{
  "title": "Submit Task 33",
  "description": "Verify CRUD APIs and React UI"
}
```

### Example Response (`201 Created`)

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "66b000000000000000000001",
    "title": "Submit Task 33",
    "description": "Verify CRUD APIs and React UI",
    "completed": false,
    "createdAt": "2026-12-15T12:00:00.000Z",
    "updatedAt": "2026-12-15T12:00:00.000Z"
  }
}
```

## Environment Variables and Security

- Database credentials are stored in `backend/.env` and excluded from Git via `.gitignore`.
- Use `backend/.env.example` and `frontend/.env.example` as templates with placeholder values only.
- Never commit `.env` files, database passwords, or connection strings to GitHub.

## Author

**Ashish Sahoo**

GitHub: https://github.com/ashishsahoo18

## License

This project was created for educational and internship assignment purposes.
