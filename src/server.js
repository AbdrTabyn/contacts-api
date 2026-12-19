const http = require('http');
const router = require('./router');
const { sendJson } = require('./utils');

const PORT = process.env.PORT || 3000;
const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - start;

        console.log(
            `[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`
        );
    });

    try {
        await router(req, res);
    } catch (error) {
    if (error.status === 400) {
        return sendJson(res, 400, {
            error: {
                status: 400,
                message: error.message
            }
        });
    }
    console.error(error);
    sendJson(res, 500, {
        error: {
            status: 500,
            message: "Internal server error"
        }
    });
}
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});