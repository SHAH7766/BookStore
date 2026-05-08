# Build a Simple RESTful API for a Bookstore

This project implements a simple RESTful API for managing bookstore data.

## Overview

- **Project type:** Node.js / Express REST API
- **Purpose:** Create, read, update, and delete book records
- **Main files:** `Server.js`, `Routes/route.js`, `Controllers/BookController.js`, `Models/Books.js`

## API Endpoints

- `GET /api/books/books` - List books with optional pagination and search
  - Query parameters:
    - `page` (integer, optional, default: 1)
    - `limit` (integer, optional, default: 10)
    - `search` (string, optional) searches title, author, and ISBN
- `GET /api/books/book/:id` - Get a book by ID
- `POST /api/books/addbook` - Add a new book
  - Body fields: `title`, `author`, `price`, `isbn`, `publishDate`, `userId`
- `PUT /api/books/book/:id` - Update a book by ID
  - Body fields: `title`, `author`, `price`, `isbn`, `publishDate`, `userId`
- `DELETE /api/books/book/:id` - Delete a book by ID

- `GET /api/users/` - List users and their books
- `GET /api/users/:id` - Get a user by ID (including associated books)
- `POST /api/users/` - Add a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node Server.js
   ```

## Notes

- Update `Config/Database.js` with your database credentials.
- Ensure your MongoDB or chosen database is running before starting the app.
