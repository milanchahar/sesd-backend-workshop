# SESD Workshop Backend

My submission for the backend assignment.
Its a simple project management api using nodejs, express and mongo.

## How to run
1. npm install
2. make sure mongo is running
3. npm run dev

## Api
- GET /api/projects - list all projects
- POST /api/projects - create new project
- PATCH /api/projects/:id - update project
- DELETE /api/projects/:id - delete it

I used the controller-service-repo pattern as asked in the problem statement.
Everything is in src folder.
