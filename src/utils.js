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
    return JSON.parse(body);
}

module.exports = { sendJson, readBody };