# RSA

Practice management system for R. Sapkota & Associates: clients, engagements with a
three-step review chain, timesheets, leave and a compliance calendar.

This is a clean rebuild of `rsa-portal`. It keeps the useful domain model and drops the
extras (performance scoring, gamification, AI features, Appwrite, duplicate libraries).

## Stack
Vite, React 19, TypeScript, Tailwind 4, React Router, Firebase (Auth + Firestore).

## Run locally
```
npm install
cp .env.example .env.local   # fill in your TEST Firebase project values
npm run dev
```

## Structure
```
src/
  lib/          firebase setup
  types/        data model (users, clients, engagements, timesheets, leave, calendar)
  components/   layout and shared pieces
  features/     one folder per module (auth done; others to build)
```

## Roadmap
1. Foundation (this commit): login, roles, app shell, data model
2. Firestore security rules + staff management
3. Clients
4. Engagements with checklist and review sign-off
5. Timesheet and attendance
6. Leave and calendar with Nepal compliance deadlines
7. Dashboard
