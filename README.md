# Task 33 – MERN Stack To-Do List Application

A full-stack To-Do List application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application allows users to create, view, update, delete, search, and manage their daily tasks.

## Project Overview

This project was developed as part of Task 33 to demonstrate full-stack web development using the MERN stack.

The application uses a React frontend, an Express and Node.js backend, and MongoDB for persistent data storage.

## Features

- Create new tasks.
- View all available tasks.
- Update existing task details.
- Delete tasks.
- Mark tasks as completed or pending.
- Search tasks by title.
- Store tasks in MongoDB.
- RESTful API integration.
- Responsive user interface.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Node.js
- Express.js
- Mongoose
- REST API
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

## Project Structure

```text
Ashish_Task33/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
```

*The structure above is illustrative. Adjust it to match your actual project files.*

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd Ashish_Task33
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URL=your_mongodb_atlas_connection_string
```

Replace the placeholder with your actual MongoDB Atlas connection string.

### 4. Start the Backend

```bash
npm run dev
```

The backend server should run on:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in your terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/:id` | Update task status, if implemented |

*Verify these routes against your actual backend implementation before submission.*

## Database

MongoDB Atlas is used to store task information.

Each task can contain:
- Title
- Description
- Completion status
- Creation timestamp
- Updated timestamp

## Testing

The backend API can be tested using Postman.

Test the following operations:

1. Create a task using POST.
2. Retrieve tasks using GET.
3. Update a task using PUT.
4. Change task completion status, if implemented.
5. Delete a task using DELETE.

## Environment Variables and Security

- Keep database credentials inside `.env`.
- Never upload `.env` to GitHub.
- Include `.env.example` with placeholder values.
- Add `.env` to `.gitignore`.
- Never publish your MongoDB password or connection string.

## Author

**Ashish Sahoo**

GitHub: https://github.com/ashishsahoo18

## Project Submission

- GitHub Repository: [Add your repository link]
- Live Frontend: [Add your deployment link]
- Backend API: [Add your deployed backend URL]

## License

This project was created for educational and internship assignment purposes.