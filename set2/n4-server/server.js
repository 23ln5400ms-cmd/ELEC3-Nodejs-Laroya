
/*
Name: Heart C. Laroya
Section: IV-BSIT B
Activity: N4 - Basic HTTP Server
Date: December 4, 2026
*/

const http = require("http");

// Create the HTTP server
const server = http.createServer((req, res) => {

    // Home page
    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
    <nav>
        <a href="/">Home</a> |
        <a href="/about">About</a> |
        <a href="/contact">Contact</a>
    </nav>

    <h1>Welcome to My Home Page!</h1>
    <p>Name: Heart C. Laroya</p>
    <p>Section: IV-BSIT B</p>
`);
    }

    // About page
    else if (req.url === "/about") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>About Me</h1>
            <p>I am Heart C. Laroya, an IT student
            who is learning Node.js programming.</p>
        `);
    }

    // Contact page
    
else if (req.url === "/contact") {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
        <nav>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        </nav>

        <h1>Contact Page</h1>
        <p>Name: Heart C. Laroya</p>
        <p>Contact Number: 09501917415</p>
    `);
}


    // Page not found
    else {
        res.writeHead(404, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end("<h1>404 - Page not found</h1>");
    }

});

// Start the server on port 8000
server.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
});
