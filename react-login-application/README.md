# React Login Application

A React-based login application with role-based access control. Users can register and log in, and are redirected to different dashboards based on their role (admin or user).

## Features

- User registration with form validation
- Login authentication
- Role-based dashboards:
  - **Admin Dashboard** — View, edit, and delete users
  - **User Dashboard** — View profile information
- Data persistence using JSON Server

## Tech Stack

- React 19 (Vite)
- Axios for API calls
- JSON Server as mock backend

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Installation

```bash
git clone https://github.com/Surajjude/react-login-application.git
cd react-login-application
npm install
```

### Run JSON Server (backend)

```bash
npx json-server db.json --port 8080
```

### Run React App (frontend)

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── App.jsx              # Main app with routing logic
├── main.jsx             # Entry point
├── index.css            # Global styles
├── components/
│   ├── Login.jsx        # Login page
│   ├── Form.jsx         # Registration form
│   ├── AdminDashboard.jsx  # Admin panel (CRUD operations)
│   └── UserDashboard.jsx   # User profile view
db.json                  # Mock database for JSON Server
```

## Default Credentials

| Role  | Email               | Password |
|-------|---------------------|----------|
| Admin | surajjude@gmail.com | Suraj    |
| User  | jeff@gmail.com      | Jeff Bezos |
