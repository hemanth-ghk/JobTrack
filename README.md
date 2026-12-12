# JobTrack - Job Application Tracker

A MERN-based application to manage and track job applications.

## Features
- Add, view, edit and delete applications.
- Track Applied, Interview, Offer, Rejected and Withdrawn statuses.
- Dashboard statistics, search and filters.
- MongoDB data storage.
- Responsive React interface.

## Technology Stack
- Frontend: React, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Setup

### Backend
1. Open the server folder.
2. Run npm install.
3. Create a .env file using .env.example.
4. Configure PORT and MONGODB_URI.
5. Run npm start.

### Frontend
1. Open another terminal.
2. Open the client folder.
3. Run npm install.
4. Run npm run dev.
5. Open the local URL shown by Vite.

## API Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | API health check |
| POST | /api/applications | Create application |
| GET | /api/applications | List applications |
| GET | /api/applications/:id | Get application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Testing
- Backend tests: run npm test inside server.
- Frontend build: run npm run build inside client.

## Code0 Development Activities
Code0 was used to plan selected development tasks:
1. MERN starter structure and health-check API.
2. Application routes and API mounting.
3. GET applications controller.
4. GET application by ID and validation.
Plans were reviewed during development. Implementation and verification were performed through code inspection, terminal commands and application testing.

## Limitations
- No user authentication.
- Applications are not separated by user.
- Automated tests cover selected backend cases, not the complete CRUD workflow.

## Screenshots

### Dashboard – Initial View

![JobTrack Dashboard 1](docs/screenshots/dashboard_image1.png.png)

### Dashboard – Updated Application Statuses

![JobTrack Dashboard 2](docs/screenshots/dashboard_image2.png.png)


## Author

Hemanth Kumar Garlapati

