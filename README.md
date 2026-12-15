# TaskFlow – Simple Task Manager

A small, responsive task manager built for the Frigga Cloud Labs Software Developer Intern assessment. Tasks are stored in MongoDB through the Express API.

## Features

- Add a task with a required title and optional description.
- View all tasks; mark them completed or pending; delete them.
- Filter by all, pending, or completed tasks.
- See total, completed, and pending counts.
- Loading, empty, success, and error states; responsive light-theme layout.

## Technologies

React, Vite, JavaScript, CSS, Axios, Node.js, Express, MongoDB Atlas, and Mongoose.

## Project structure

```text
TaskFlow/
├── backend/
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── middleware/errorMiddleware.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/components/
│   ├── src/services/api.js
│   ├── src/App.jsx
│   ├── src/main.jsx
│   └── package.json
├── .gitignore
├── PROJECT_STATUS.md
└── README.md
```

## MongoDB configuration

1. Create a MongoDB Atlas cluster and database user, then allow your development IP address in Atlas Network Access.
2. Copy `backend/.env.example` to `backend/.env`.
3. Replace `MONGO_URI` with the Atlas connection string and a database name. Keep the credentials private.
4. `FRONTEND_URL` defaults to `http://localhost:5173`; `PORT` defaults to `5000`.
5. Optionally copy `frontend/.env.example` to `frontend/.env` to override `VITE_API_URL`.

The backend exits with an explicit error if `MONGO_URI` is missing or the database cannot be reached. No task data is hardcoded in the frontend.

## Installation and run

Use Node.js 20 or newer.

```powershell
cd backend
npm install
Copy-Item .env.example .env
# Set MONGO_URI in .env
npm run dev
```

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`).

## API endpoints

| Method | Endpoint | Behavior |
| --- | --- | --- |
| GET | `/api/tasks` | List tasks, newest first |
| GET | `/api/tasks?status=pending` | List pending tasks |
| GET | `/api/tasks?status=completed` | List completed tasks |
| POST | `/api/tasks` | Create `{ "title": "…", "description": "…" }` |
| PATCH | `/api/tasks/:id` | Set `{ "completed": true }` or `false` |
| DELETE | `/api/tasks/:id` | Delete a task (204 response) |

Invalid input and MongoDB IDs return a 400 response; missing tasks return 404.

## Screenshots

![TaskFlow running locally](taskflow-screenshot.png)

Captured from the running frontend during browser workflow testing with a temporary in-memory API fixture. It shows the real interface, but the example task was not stored in MongoDB. Configure Atlas as described above to use persistent task data.

## Code0 development activities

**Pending actual use — Code0 was not available in the development environment.** Do not treat the following as completed activities. After using Code0, replace this note with 3–5 genuine entries containing the task performed, how Code0 helped, independent verification, and the result.

- Task performed: [record actual Code0 activity]
- How Code0 helped: [record actual assistance]
- Independently verified: [record checks performed]
- Result: [record outcome]

## Known limitations

- Requires a reachable MongoDB Atlas database; there is no offline or local task store.
- No authentication or per-user task separation (intentionally out of scope).
- No automated test suite is included; API and UI workflows require the configured database.
