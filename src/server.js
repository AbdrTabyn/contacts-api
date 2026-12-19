const http = require('http');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
        name: "Abdurrakhim Yestaiuly",
        group: "SE-2532",
        variant: 8,
        resource: "Contacts",
        endpoints: [
            "GET /",
            "GET /api/contacts",
            "GET /api/contacts/:id",
            "POST /api/contacts",
            "PUT /api/contacts/:id",
            "PATCH /api/contacts/:id",
            "DELETE /api/contacts/:id"
        ]
    }));
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});