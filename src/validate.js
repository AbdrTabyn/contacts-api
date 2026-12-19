function validateContact(body, partial = false) {
    const errors = [];

    if (!partial || 'name' in body) {
        if (typeof body.name !== 'string' || !body.name.trim()) {
            errors.push('Name must be a non-empty string');
        }
    }

    if (!partial || 'email' in body) {
        if (typeof body.email !== 'string' || !body.email.includes('@')) {
            errors.push('Email must contain @');
        }
    }

    if (!partial || 'phone' in body) {
        if (typeof body.phone !== 'string' || !body.phone.trim()) {
            errors.push('Phone must be a non-empty string');
        }
    }

    if (!partial || 'group' in body) {
        if (!['family', 'friends', 'work'].includes(body.group)) {
            errors.push('Group must be family, friends or work');
        }
    }
    return errors;
}

module.exports = { validateContact };