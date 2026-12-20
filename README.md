# Books REST API (Node.js + Express)

Task 3 – Web Development Internship (Elevate Labs).
A simple REST API for CRUD operations on books. Data is stored **in memory** (no database), so it resets when the server restarts.

## Tech
Node.js, Express.js, Postman (for testing)

## Run locally
```bash
npm install
npm start
```
Server runs at `http://localhost:3000`.

## Endpoints
| Method | Endpoint      | Description          | Success |
|--------|---------------|----------------------|---------|
| GET    | `/books`      | Get all books        | 200     |
| GET    | `/books/:id`  | Get one book (bonus) | 200     |
| POST   | `/books`      | Add a new book       | 201     |
| PUT    | `/books/:id`  | Update a book        | 200     |
| DELETE | `/books/:id`  | Delete a book        | 200     |

Book shape: `{ "id": 1, "title": "Clean Code", "author": "Robert C. Martin" }`

### Example requests
**POST /books**
```json
{ "title": "Atomic Habits", "author": "James Clear" }
```
**PUT /books/1** (send `title`, `author` or both)
```json
{ "title": "Clean Code (2nd Edition)" }
```

## Error handling
- `400` – missing/empty `title` or `author`, or invalid JSON
- `404` – book or route not found
- `500` – unexpected server error

## Concepts used
REST API, Express routing, HTTP methods, JSON parsing (`express.json()`), custom middleware (logger, 404 handler, error handler), CRUD.

## Testing with Postman
1. Start the server with `npm start`.
2. Create a request for each endpoint above (set body to **raw → JSON** for POST/PUT).
3. Add your screenshots to a `screenshots/` folder.

## Author
Vansh Mishra
