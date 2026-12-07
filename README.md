# Blood Donation System

A starter full-stack application built with HTML, CSS, JavaScript, Node.js, Express, MongoDB and Mongoose. It does not require XAMPP or SQL.

## Features
- Register blood donors
- List and filter donors by blood group
- Submit blood requests
- View dashboard statistics
- Mark pending requests as fulfilled
- MongoDB persistence using Docker Compose

## Run with Docker (recommended)

Open this folder in VS Code with its Ubuntu WSL terminal. Ensure Docker Engine and Docker Compose are running.

```bash
docker compose up --build -d
docker compose ps
```

Open http://localhost:5000

Check the API/database connection at http://localhost:5000/api/health

Stop the services:

```bash
docker compose down
```

Stop services and delete the MongoDB data volume (this permanently deletes stored app data):

```bash
docker compose down -v
```

## Run without Docker for the Node app

You still need a MongoDB server running locally. Copy `.env.example` to `.env`, set `MONGODB_URI=mongodb://127.0.0.1:27017/blood_donation_db`, then:

```bash
npm install
npm run dev
```

## API endpoints

- `GET /api/health`
- `GET /api/stats`
- `GET /api/donors`
- `GET /api/donors?bloodGroup=O%2B`
- `POST /api/donors`
- `DELETE /api/donors/:id`
- `GET /api/requests`
- `POST /api/requests`
- `PATCH /api/requests/:id/status`

## Important
This is an educational starter, not a production healthcare system. It does not include user authentication, role-based access, consent workflows, audit logging, encryption policy, or clinical eligibility/compatibility checks. Do not use it to make medical decisions or store real patient information until those safeguards have been designed and reviewed.
