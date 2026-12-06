
# N5 - REST API

  Name: HEART C. LAROYA   
  Section: IV-BSIT B  
  Activity: N5 - REST API

## Description
A simple REST API for managing student records using Node.js built-in HTTP module. Student data is stored in an in-memory array.

## How to Run
1. Open the terminal in the n5-api folder.
2. Run `node server.js`.
3. The API will run at http://localhost:8001.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Testing
All endpoints were tested using Postman.
