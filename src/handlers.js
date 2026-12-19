const { readAll, writeAll } = require('./storage');
const { sendJson, readBody } = require('./utils');
const { randomUUID } = require('crypto');
const { validateContact } = require('./validate');

async function getContacts(req, res, url) {
    let contacts = await readAll();
    const group = url.searchParams.get('group');

    if (group !== null) {
        contacts = contacts.filter(contact =>
            contact.group.toLowerCase() === group.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: contacts.length,
        data: contacts
    });
}

async function getContact(req, res, id) {
    const contacts = await readAll();
    const contact = contacts.find(c => c.id === id);

    if (!contact) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: "Contact not found"
            }
        });
    }
    sendJson(res, 200, { data: contact });
}

async function createContact(req, res) {
    const body = await readBody(req);
    const errors = validateContact(body);

    if (errors.length > 0) {
    return sendJson(res, 400, {
        error: {
            status: 400,
            message: "Validation failed",
            details: errors
        }
    });
}
    const contacts = await readAll();
    const now = new Date().toISOString();

    const contact = {
        id: randomUUID(),
        name: body.name,
        email: body.email,
        phone: body.phone,
        group: body.group,
        createdAt: now,
        updatedAt: now
    };

    contacts.push(contact);
    await writeAll(contacts);

    res.setHeader('Location', `/api/contacts/${contact.id}`);
    sendJson(res, 201, { data: contact });
}

async function updateContact(req, res, id) {
    const contacts = await readAll();
    const index = contacts.findIndex(c => c.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: "Contact not found"
            }
        });
    }

    const body = await readBody(req);
    const errors = validateContact(body, req.method === 'PATCH');

if (errors.length > 0) {
    return sendJson(res, 400, {
        error: {
            status: 400,
            message: "Validation failed",
            details: errors
        }
    });
}
    const old = contacts[index];

    const updated = {
        id: old.id,
        name: req.method === 'PUT' ? body.name : (body.name ?? old.name),
        email: req.method === 'PUT' ? body.email : (body.email ?? old.email),
        phone: req.method === 'PUT' ? body.phone : (body.phone ?? old.phone),
        group: req.method === 'PUT' ? body.group : (body.group ?? old.group),
        createdAt: old.createdAt,
        updatedAt: new Date().toISOString()
    };

    contacts[index] = updated;
    await writeAll(contacts);
    sendJson(res, 200, { data: updated });
}

async function deleteContact(req, res, id) {
    const contacts = await readAll();
    const index = contacts.findIndex(c => c.id === id);

    if (index === -1) {
        return sendJson(res, 404, {
            error: {
                status: 404,
                message: "Contact not found"
            }
        });
    }
    contacts.splice(index, 1);
    await writeAll(contacts);

    res.writeHead(204);
    res.end();
}

module.exports = {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact
};