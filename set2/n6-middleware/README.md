# N6 - Middleware and API Testing

  Name:HEART C. LAROYA  
  Section: IV-BSIT B  
  Subject: ELEC3 - Node.js

## Description

This activity implements middleware in a Node.js REST API for managing student records. It uses two custom middlewares: Logger Middleware and JSON Middleware.

## Features

- Logger Middleware records the HTTP method, URL, and date and time of every request.
- JSON Middleware sets the response Content-Type to application/json.
- GET all students.
- GET a student by ID.
- POST a new student.
- PUT to update a student.
- DELETE a student.
- Handles missing students and invalid routes using appropriate status codes.

## Technologies Used

- Node.js
- HTTP Module
- Postman

## How to Run

1. Open the terminal inside the `n6-middleware` folder.
2. Run the server using:

   ```bash
   node server.js
   ```

3. The server will run at:

   `http://localhost:8002`

4. Use Postman to test the API endpoints.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Middleware

**1. Logger Middleware**

Displays the HTTP method, requested URL, and current date and time in the terminal whenever a request is received.

**2. JSON Middleware**

Sets the response header to `application/json` so that API responses are returned in JSON format.

Both middlewares call `next()` to continue processing the request.

## Testing

All API endpoints were tested using Postman, including successful GET, POST, PUT, and DELETE requests, as well as the 404 Student Not Found response.

## Screenshots

The `screenshots` folder contains the Postman test results and terminal logs for the middleware.

## Folder Structure

```text
n6-middleware/
│
├── server.js
├── README.md
└── screenshots/
    ├── Get-all-students.png
    ├── get-by-id.png
    ├── Post.png
    ├── Put.png
    ├── Delete.png
    ├── Not found.png
    └── logger-logs.png
```