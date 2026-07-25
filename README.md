# Student Profile API

A simple Node.js and Express REST API for managing student profiles. This project allows you to create, view, update, and delete student records in memory.

## Features

- Create a new student profile
- Retrieve all students
- Retrieve a single student by ID
- Update an existing student profile
- Delete a student profile

## Technologies Used

- Node.js
- Express.js
- dotenv
- nodemon

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

The server will start on port 3000 by default.

If you want to use a different port, create a `.env` file and set:

```env
PORT=5000
```

## API Endpoints

### Create a student

- Method: `POST`
- Endpoint: `/create-student`
- Request body:

```json
{
  "firstname": "Jane",
  "lastname": "Doe",
  "gender": "Female",
  "course": "Computer Science",
  "level": "300",
  "status": "Active"
}
```

### Get all students

- Method: `GET`
- Endpoint: `/get-all-students`

### Get one student

- Method: `GET`
- Endpoint: `/get-one-student/:slug`

### Update a student

- Method: `PUT`
- Endpoint: `/update-one-student/:slug`

### Delete a student

- Method: `DELETE`
- Endpoint: `/delete-one-student/:id`

## Notes

- This application uses an in-memory array to store student data.
- Data will be lost when the server restarts.
