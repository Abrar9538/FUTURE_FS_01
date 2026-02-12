# Portfolio Website

## Prerequisites

- Node.js (v18+ recommended)
- MySQL Server

## Getting Started

### Backend Setup

1.  Make sure your MySQL server is running.
2.  Create a database named `portfolio_db`.
    ```sql
    CREATE DATABASE portfolio_db;
    ```
3.  Configure environment variables in `backend/.env` if necessary (default: user `root`, no password).

    ```env
    PORT=5000
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=portfolio_db
    ```

4.  Install dependencies and start the server:

    ```bash
    cd backend
    npm install
    npm run dev
    # Server runs on http://localhost:5000
    ```

### Frontend Setup

1.  Install dependencies and start the development server:

    ```bash
    cd frontend
    npm install
    npm run dev
    # App runs on http://localhost:5173
    ```
