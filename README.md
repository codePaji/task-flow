# TaskFlow

TaskFlow is an Agile project management and sprint tracking web application.

## Directory Structure

- `src/views/`: Vue 3 view templates (Kanban Board, Backlog, Sprint Planning).
- `src/stores/`: Pinia global state management modules (tasksStore, userStore).
- `src/router/`: Client-side route configuration.
- `api/`: Node.js Express backend services, controllers, and SQLite storage.

## Features

- Interactive Kanban columns (Backlog, In Progress, Code Review, Done)
- Drag-and-drop task reordering and status updates
- Pinia store synchronization for real-time state updates
- Priority labeling and task search filters
- User authentication and role-based permissions

## Tech Stack

- Frontend: Vue 3 (Composition API), Pinia, Vue Router
- Backend: Node.js, Express.js
- Database: SQLite (better-sqlite3)

## Setup Instructions

```bash
npm install
npm run seed
npm run dev
```

Application available at http://localhost:5173.

## License

MIT License

<!-- State architecture -->

<!-- Dev commands -->
