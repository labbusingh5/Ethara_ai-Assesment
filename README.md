# Team Task Manager (Full-Stack)

## Architecture
- `backend/`: Express + MongoDB + JWT auth + RBAC + socket.io foundation
- `frontend/`: React + Tailwind dashboard app with role-aware views

## Setup
1. Backend
   - `cd backend && npm install`
   - copy `.env.example` to `.env`
   - `npm run dev`
2. Frontend
   - `cd frontend && npm install`
   - copy `.env.example` to `.env`
   - `npm run dev`

## API Documentation
### Auth
- `POST /api/auth/signup` `{name,email,password,role}`
- `POST /api/auth/login` `{email,password}`

### Projects
- `GET /api/projects` (Admin: owned projects, Member: assigned projects)
- `POST /api/projects` (Admin) `{title,description}`
- `DELETE /api/projects/:projectId` (Admin)
- `PATCH /api/projects/:projectId/members/add` (Admin) `{memberId}`
- `PATCH /api/projects/:projectId/members/remove` (Admin) `{memberId}`

### Tasks
- `GET /api/tasks?status=&projectId=`
- `GET /api/tasks/dashboard/summary`
- `POST /api/tasks` (Admin) `{projectId,title,description,priority,deadline,status,assignedTo}`
- `PATCH /api/tasks/:taskId/status` (Member can only update own task)

## Example Test Data
- run `cd backend && npm run seed`
- Admin: `admin@example.com` / `Password123`
- Member: `member@example.com` / `Password123`

## Production-Ready Practices Included
- Modular controllers/routes/models/middleware
- JWT auth middleware + role middleware
- Mongoose references + population
- request validation via `express-validator`
- centralized error handling
- dashboard analytics aggregation logic
- scalable folders for services/socket hooks
