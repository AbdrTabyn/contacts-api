function sendJson(res, status, data) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8'
    });
    res.end(JSON.stringify(data, null, 2));
}

async function readBody(req) {
    let body = '';

    for await (const chunk of req) {
        body += chunk.toString();
    }

    try {
        const data = JSON.parse(body);
        if (data === null || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('Invalid JSON object');
        }
        return data;
        
    } catch {
        const error = new Error('Invalid JSON body');
        error.status = 400;
        throw error;
    }
}

module.exports = { sendJson, readBody };