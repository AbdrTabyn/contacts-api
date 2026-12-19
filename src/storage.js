const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '../data/contacts.json');

async function readAll() {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }
        throw error;
    }
}

async function writeAll(contacts) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(
        filePath,
        JSON.stringify(contacts, null, 2),
        'utf8'
    );
}
module.exports = { readAll, writeAll };