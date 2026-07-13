# day 1 : setup learn
Day1 progress 

# day 2 : Task Manager REST API

A simple REST API built with **Node.js** and **Express.js** that performs CRUD operations on tasks.

## Features

- Get all tasks
- Get a task by ID
- Create a new task
- Update an existing task
- Delete a task

## Technologies Used

- Node.js
- Express.js

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node app.js
```

The server runs at:

```
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Status Codes

- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found