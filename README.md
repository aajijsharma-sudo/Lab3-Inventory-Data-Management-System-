# Lab 3: Inventory and Data Management System

**Name:** Ajij Sharma  
**Roll Number:** 2501660020  
**Tech Stack:** Node.js, Express.js, MongoDB, Mongoose, dotenv

## Features Implemented
- **MVC Architecture:** Organized into `models`, `controllers`, `routes`, and `config`.
- **Schemas & Validation:** Mongoose models for `Student`, `Course`, and `Department` with required fields, unique constraints, and email regex validation.
- **Collection Relationships:** Uses MongoDB `ObjectId` references and `.populate()` to link students with their departments and enrolled courses.
- **CRUD Operations:** Full Create, Read, Update, and Delete REST APIs for student records.
- **Filtering & Search:** Query parameters support for filtering by department, course, and semester, as well as searching by student name or email (e.g., `GET /students?department=CSE` and `GET /students?search=Rahul`).

## Setup & Installation
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and add your MongoDB URI:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/lab3_management_db
   ```
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/departments` | Create a new department |
| `GET` | `/departments` | Get all departments |
| `POST` | `/courses` | Create a new course linked to a department |
| `GET` | `/courses` | Get all courses (populated with department) |
| `POST` | `/students` | Create a new student record |
| `GET` | `/students` | Get all students (supports `?department=CSE`, `?search=Rahul`, `?semester=3`, `?course=CS301`) |
| `GET` | `/students/:id` | Get a single student by ID |
| `PUT` | `/students/:id` | Update a student record |
| `DELETE` | `/students/:id` | Delete a student record |
