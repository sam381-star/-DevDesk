# DevDesk – IT Helpdesk & Issue Tracking System

DevDesk is a MERN-stack IT Helpdesk application designed to simplify issue reporting and management. Users can create support tickets, track their progress, and view ticket details, while administrators can manage tickets, update priorities and statuses, and monitor helpdesk activity.

## Features

### User
- User registration and login.
- Secure JWT-based authentication.
- Create support tickets.
- View personal tickets and their status.
- View individual ticket details.
- Ticket categories and priority levels.

### Administrator
- Admin-only dashboard.
- View and manage all support tickets.
- Update ticket status and priority.
- Assign tickets to users.
- Delete tickets.
- View ticket statistics.

### Security and Validation
- Password hashing using bcrypt.
- JWT authentication and role-based authorization.
- Protected frontend routes.
- Backend request validation.
- Centralized error handling.
- Environment variables for configuration.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | express-validator |
| API Communication | Axios |
| Development | Git, GitHub, VS Code |

## Project Architecture

```text
DevDesk/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       └── server.js
│
├── client/.env.example
├── server/.env.example
└── README.md
```

## Database Models

### User
- Name
- Email
- Password (hashed)
- Role (user/admin)
- Created and updated timestamps

### Ticket
- Title
- Description
- Category
- Priority
- Status
- Created By
- Assigned To
- Created and updated timestamps

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sam381-star/-DevDesk.git
cd -DevDesk
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure backend environment

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use your own MongoDB connection string and a strong, private JWT secret. Never commit your `.env` file.

### 4. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Configure frontend environment

Create `client/.env` using `client/.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

### 7. Start the frontend

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get authenticated user |
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets/my` | Get personal tickets |
| GET | `/api/tickets/:id` | Get ticket details |
| GET | `/api/tickets` | Admin: Get all tickets |
| PUT | `/api/tickets/:id` | Admin: Update ticket |
| DELETE | `/api/tickets/:id` | Admin: Delete ticket |
| GET | `/api/tickets/stats` | Admin: Get ticket statistics |

Protected endpoints require a valid JWT. Admin endpoints require administrator authorization.

## Testing and Verification

The application was manually tested during development.

Verified workflows include:

- User registration and login.
- JWT-protected authentication.
- Ticket creation and listing.
- Viewing individual ticket details.
- Admin login and dashboard access.
- Updating ticket status and priority.
- Ticket statistics and management.
- Backend API responses and validation.

**Note:** An automated test suite has not yet been implemented.

## CodeZero Usage and AI-Assisted Development

## CodeZero Usage and AI-Assisted Development

CodeZero, the Frigga Cloud Labs Code0 VS Code extension, was used during development to assist with repository analysis, code review, and documentation verification.

### Activity 1 – Project Architecture and Security Analysis

- **Task requested:** Analyze the DevDesk repository, including its folder structure, React frontend, Express backend, MongoDB models, JWT authentication, and security.
- **How CodeZero helped:** Inspected the actual source files, explained the application architecture, traced authentication and authorization, and identified potential security improvements.
- **Independent verification:** Reviewed the identified source files and verified the Git repository status.
- **Final outcome:** Received a detailed architecture and security assessment without modifying project files.

### Activity 2 – Code Quality and Functional Completeness Review

- **Task requested:** Review backend APIs, authorization, frontend integration, validation, ticket workflows, error handling, and automated test coverage.
- **How CodeZero helped:** Identified functional gaps, edge cases, missing automated tests, and potential improvements with file names and line numbers.
- **Independent verification:** Compared findings with the source code and manually tested registration, login, ticket creation, ticket details, and administrator updates.
- **Final outcome:** Received a prioritized code quality and functionality review without modifying project files.

### Activity 3 – README Documentation Review

- **Task requested:** Review the README for accuracy and completeness, including project structure, API endpoints, setup instructions, and documented features.
- **How CodeZero helped:** Compared the documentation with repository files and identified potential documentation gaps and setup improvements.
- **Independent verification:** Checked the actual local README, confirmed its contents and Git status, and identified a discrepancy between CodeZero's repository view and the actual file.
- **Final outcome:** Completed a documentation review. No project files were modified.