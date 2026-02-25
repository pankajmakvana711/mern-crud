# Simple User CRUD Application

This is a simple full-stack application built using:
- **Frontend**: React.js, Vite, Axios
- **Backend**: Node.js, Express.js
- **Database**: MySQL over raw SQL queries (`mysql2` package)

## Requirements

- Node.js installed
- MySQL Server installed and running locally

## Project Setup Instructions

### 1. Database Setup
1. Open your MySQL client (e.g. phpMyAdmin, MySQL Workbench, or CLI).
2. Execute the queries located in `schema.sql` at the root of the project to create the `simple_crud_db` database and the `users` table.

```sql
CREATE DATABASE IF NOT EXISTS simple_crud_db;
USE simple_crud_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INT NOT NULL,
  CHECK (LENGTH(name) >= 3),
  CHECK (age >= 1 AND age <= 120)
);
```

### 2. Backend Setup (`server` folder)
1. Open a new terminal and navigate to `d:\crud\server`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update database configuration if needed: The backend connects using settings in `server/.env`. By default it expects `root` user with no password. Modify these if your local MySQL settings differ.
4. Start the backend Node server:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:5000`.

### 3. Frontend Setup (`client` folder)
1. Open another new terminal and navigate to `d:\crud\client`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server via Vite:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL in your browser (usually `http://localhost:5173`).

---

Now enjoy your Simple User CRUD App handling data gracefully with validations and neat UI!
