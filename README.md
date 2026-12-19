# Assignment 1 - Contacts API

## Student Information

- Name: Abdurrakhim Yestaiuly
- Group: SE-2532
- Student ID last digit: 8
- Variant: 8

## Description

REST API for managing contacts using pure Node.js.
Supports CRUD, filtering, validation, JSON storage,
logging and error handling.

## Installation

Requires Node.js 22+.

```bash
npm install
npm start
npm run dev
```

Server: http://localhost:3000

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/contacts | All contacts |
| GET | /api/contacts/:id | Get contact |
| POST | /api/contacts | Create contact |
| PUT | /api/contacts/:id | Replace contact |
| PATCH | /api/contacts/:id | Update contact |
| DELETE | /api/contacts/:id | Delete contact |

## cURL Examples

```bash
curl http://localhost:3000/

curl http://localhost:3000/api/contacts

curl http://localhost:3000/api/contacts/ID

curl -X POST http://localhost:3000/api/contacts \
-H "Content-Type: application/json" \
-d '{"name":"Ali","email":"ali@example.com","phone":"123456","group":"friends"}'

curl -X PUT http://localhost:3000/api/contacts/ID \
-H "Content-Type: application/json" \
-d '{"name":"Ali","email":"ali@example.com","phone":"123456","group":"work"}'

curl -X PATCH http://localhost:3000/api/contacts/ID \
-H "Content-Type: application/json" \
-d '{"name":"Alisher"}'

curl -X DELETE http://localhost:3000/api/contacts/ID

curl "http://localhost:3000/api/contacts?group=friends"
```

Replace ID with an existing contact ID.

## Project Structure

- src/server.js - HTTP server and logging
- src/router.js - request routing
- src/handlers.js - CRUD operations
- src/storage.js - JSON file storage
- src/validate.js - input validation
- src/utils.js - helper functions
- data/contacts.json - contact data
- postman/ - Postman collection

## Testing

Postman collection: postman/assignment1.postman_collection.json

All 12 requests were tested manually.

## AI Usage

AI was used to explain technical terms and help identify and fix errors.
The project was tested locally by the student.