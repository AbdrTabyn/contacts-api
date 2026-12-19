const {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
} = require('./handlers');

const { sendJson } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    const method = req.method;

    if (pathname === '/' && method === 'GET') {
        return sendJson(res, 200, {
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
        });
    }

    if (pathname === '/api/contacts' && method === 'GET') {
        return getContacts(req, res, url);
    }

    if (pathname === '/api/contacts' && method === 'POST') {
        return createContact(req, res);
    }

    const match = pathname.match(/^\/api\/contacts\/([^/]+)$/);
    if (match && method === 'GET') {
        return getContact(req, res, match[1]);
    }

    if (match && (method === 'PUT' || method === 'PATCH')) {
        return updateContact(req, res, match[1]);
    }

    if (match && method === 'DELETE') {
        return deleteContact(req, res, match[1]);
    }

    let allowed = null;
    if (pathname === '/') {
        allowed = 'GET';
    } else if (pathname === '/api/contacts') {
        allowed = 'GET, POST';
    } else if (match) {
        allowed = 'GET, PUT, PATCH, DELETE';
    }

    if (allowed) {
        res.setHeader('Allow', allowed);
        return sendJson(res, 405, {
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
    }

    sendJson(res, 404, {
        error: {
            status: 404,
            message: "Not found"
        }
    });
}

module.exports = router;