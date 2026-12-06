
// Name: HEART C. LAROYA
// Section: IV-BSIT B
// Activity: N5 - REST API
// Date: December 4, 2026

const http = require("http");

let students = [
    { id: 1, name: "Heart Laroya", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSCS" },
    { id: 3, name: "Juan Dela Cruz", course: "BSIT" }
];

const server = http.createServer((req, res) => {
    let body = "";

    req.on("data", chunk => {
        body += chunk;
    });

    req.on("end", () => {
        const urlParts = req.url.split("/");
        const id = parseInt(urlParts[3]);

        res.setHeader("Content-Type", "application/json");

        // GET all students
        if (req.method === "GET" && req.url === "/api/students") {
            res.writeHead(200);
            res.end(JSON.stringify(students));
        }

        // GET student by ID
        else if (req.method === "GET" && urlParts[1] === "api" && urlParts[2] === "students" && urlParts[3]) {
            const student = students.find(s => s.id === id);

            if (student) {
                res.writeHead(200);
                res.end(JSON.stringify(student));
            } else {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Student not found" }));
            }
        }

        // POST new student
        else if (req.method === "POST" && req.url === "/api/students") {
            try {
                const newStudent = JSON.parse(body);
                newStudent.id = students.length
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1;

                students.push(newStudent);

                res.writeHead(201);
                res.end(JSON.stringify({
                    message: "Student added successfully",
                    student: newStudent
                }));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ message: "Invalid JSON data" }));
            }
        }

        // PUT update student
        else if (req.method === "PUT" && urlParts[1] === "api" && urlParts[2] === "students" && urlParts[3]) {
            const student = students.find(s => s.id === id);

            if (!student) {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Student not found" }));
            } else {
                try {
                    const updatedData = JSON.parse(body);
                    student.name = updatedData.name ?? student.name;
                    student.course = updatedData.course ?? student.course;

                    res.writeHead(200);
                    res.end(JSON.stringify({
                        message: "Student updated successfully",
                        student
                    }));
                } catch {
                    res.writeHead(400);
                    res.end(JSON.stringify({ message: "Invalid JSON data" }));
                }
            }
        }

        // DELETE student
        else if (req.method === "DELETE" && urlParts[1] === "api" && urlParts[2] === "students" && urlParts[3]) {
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Student not found" }));
            } else {
                const deletedStudent = students.splice(index, 1)[0];

                res.writeHead(200);
                res.end(JSON.stringify({
                    message: "Student deleted successfully",
                    student: deletedStudent
                }));
            }
        }

        // Invalid endpoint
        else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Route not found" }));
        }
    });
});

server.listen(8001, () => {
    console.log("N5 REST API running at http://localhost:8001");
});
