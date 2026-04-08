# Task Management & Timesheet Portal

This workspace contains two repositories:

- `backend/` → Node.js + Express + TypeScript + TypeORM (MySQL)
- `frontend/` → React + Vite + TypeScript + Tailwind

## Core permission model

There are no global TL roles. A user is effectively a developer by default, and only acts as owner/TL inside projects where they are configured as `ownerId`.

- `OWNER` permission: `user.id === project.ownerId`
- `MEMBER` permission: owner OR user listed in `project_members`

## Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

API base: `http://localhost:4000/api`

### Backend module map

- `auth` - JWT login/register
- `users` - create/edit/activate/deactivate
- `clients` - CRUD
- `projects` - CRUD + team members + hours tracking
- `tasks` - Excel import (owner only)
- `subtasks` - create/edit
- `timesheets` - manual/timer-compatible entry
- `reports` - summary + CSV/Excel export

## Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

UI base: `http://localhost:5173`

Pages included:

- Login
- Dashboard
- Clients
- Projects
- Project Details
- Task Import
- Subtasks
- Timesheet
- Reports

## Notes

- Backend uses `synchronize: true` for fast bootstrap. Replace with migrations for long-term production lifecycle.
- Task import reads first worksheet with columns:
  1. Application Area
  2. Task Name
  3. Hours
  4. Details
