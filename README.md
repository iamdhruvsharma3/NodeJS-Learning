# Node.js Tutorial

A comprehensive hands-on tutorial covering core Node.js concepts, from basic modules to building HTTP servers and REST APIs.

## 📚 Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Topics Covered](#topics-covered)
  - [1. Core Concepts](#1-core-concepts)
  - [2. Built-in Modules](#2-built-in-modules)
  - [3. Streams & Buffers](#3-streams--buffers)
  - [4. REST APIs](#4-rest-apis)
  - [5. Robust HTTP Server](#5-robust-http-server)
- [Getting Started](#getting-started)
- [Running Examples](#running-examples)

---

## Overview

This project is a learning resource for understanding Node.js fundamentals. It covers essential topics through practical examples, progressing from basic concepts to building fully functional HTTP servers and REST APIs.

## Prerequisites

- **Node.js** (v14 or higher recommended)
- Basic knowledge of JavaScript

## Project Structure

```
NodeJSTut/
├── app.js                    # Main entry point demonstrating various imports
├── hello.js                  # Simple module export example
├── module.js                 # Multiple exports demonstration
├── robust-http.js            # Production-ready HTTP server implementation
│
├── built-in-modules/         # Node.js built-in modules examples
│   ├── os.js                 # Operating system module
│   ├── path.js               # Path manipulation module
│   ├── fs.js                 # File system operations
│   ├── event.js              # Event emitter module
│   └── server.js             # Basic HTTP server
│
├── streams-and-buffers/      # Streams and buffers examples
│   ├── buffer.js             # Buffer basics
│   └── streams/
│       ├── stream.js         # Readable streams
│       ├── writeStream.js    # Writable streams
│       ├── pipeStream.js     # Pipe mechanism
│       └── transformStream.js # Transform streams
│
├── rest-apis/                # REST API implementations
│   ├── 01-rest-api.js        # Basic REST API
│   └── 02-users-api.js       # Full CRUD Users API
│
└── MyFolder/                 # Generated folder for fs.js examples
```

---

## Topics Covered

### 1. Core Concepts

| File | Concepts |
|------|----------|
| `app.js` | `__dirname`, `__filename`, `global`, `process.env`, `require()` |
| `hello.js` | `module.exports` (single function) |
| `module.js` | Exporting multiple functions and values |

**Key Learnings:**
- Global objects (`__dirname`, `__filename`, `global`)
- Environment variables (`process.env`)
- CommonJS module system (`require`, `module.exports`)

---

### 2. Built-in Modules

#### `os` Module (`built-in-modules/os.js`)
```javascript
const os = require("os");
os.uptime()      // System uptime
os.userInfo()    // Current user info
os.type()        // OS name
os.release()     // OS release version
os.totalmem()    // Total memory
os.freemem()     // Free memory
```

#### `path` Module (`built-in-modules/path.js`)
```javascript
const path = require("path");
path.basename()   // Get filename
path.dirname()    // Get directory name
path.extname()    // Get file extension
path.isAbsolute() // Check if path is absolute
path.parse()      // Parse path into components
```

#### `fs` Module (`built-in-modules/fs.js`)
- **Create folder**: `fs.mkdir()`
- **Write file**: `fs.writeFile()` / `fs.writeFileSync()`
- **Read file**: `fs.readFile()` / `fs.readFileSync()`
- **Read directory**: `fs.readdir()`
- **Rename file**: `fs.rename()`
- **Delete file**: `fs.unlink()`

#### `events` Module (`built-in-modules/event.js`)
```javascript
const EventEmitter = require("events");
const myEmitter = new EventEmitter();

myEmitter.on("eventName", callback);  // Listen for event
myEmitter.emit("eventName");          // Emit event
```

#### `http` Module (`built-in-modules/server.js`)
- Creating a basic HTTP server
- Handling different routes (`/`, `/about`, `/contact`)
- Sending HTML responses
- Handling 404 errors

---

### 3. Streams & Buffers

#### Buffers (`streams-and-buffers/buffer.js`)
```javascript
Buffer.alloc(10)      // Create empty buffer of size 10
Buffer.from("Hello")  // Create buffer from string
buffer.toString()     // Convert buffer to string
```

#### Streams (`streams-and-buffers/streams/`)
| File | Description |
|------|-------------|
| `stream.js` | Readable streams with `highWaterMark` configuration |
| `writeStream.js` | Writing data to files using streams |
| `pipeStream.js` | Piping data between streams |
| `transformStream.js` | Transforming data during streaming |

---

### 4. REST APIs

#### Basic REST API (`rest-apis/01-rest-api.js`)
- Simple GET and POST endpoints for `/users`
- JSON response handling
- Request body parsing

#### Full CRUD API (`rest-apis/02-users-api.js`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Get all users |
| GET | `/users/:id` | Get user by ID |
| POST | `/users` | Create new user |
| PUT | `/users/:id` | Update user |
| DELETE | `/users/:id` | Delete user |

**Features:**
- URL parsing with `URL` class
- Route parameter extraction
- Error handling for invalid JSON
- Proper HTTP status codes

---

### 5. Robust HTTP Server

The `robust-http.js` file demonstrates a production-ready HTTP server with:

- ✅ URL parsing utility
- ✅ Request body reading with size limits (1MB default)
- ✅ JSON parsing with error handling
- ✅ Response helpers (`sendJson`, `sendText`, `sendError`)
- ✅ Request/Response timeouts (10 seconds)
- ✅ Request logging with timestamps
- ✅ Error handling for various scenarios
- ✅ Client error handling

**Endpoints:**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/echo` | Echo request details |
| POST | `/json` | Accept JSON payload |

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd NodeJSTut
   ```

2. **No dependencies required** - This tutorial uses only Node.js built-in modules!

---

## Running Examples

```bash
# Run main app
node app.js

# Run built-in module examples
node built-in-modules/os.js
node built-in-modules/path.js
node built-in-modules/fs.js
node built-in-modules/event.js
node built-in-modules/server.js  # Starts server on port 5000

# Run buffer and stream examples
node streams-and-buffers/buffer.js
node streams-and-buffers/streams/stream.js

# Run REST API examples
node rest-apis/01-rest-api.js    # Starts server on port 3000
node rest-apis/02-users-api.js   # Starts server on port 3000

# Run robust HTTP server
node robust-http.js              # Starts server on port 3000
```

### Testing REST APIs

Use `curl` or any API client (Postman, Insomnia) to test:

```bash
# Get all users
curl http://localhost:3000/users

# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice"}'

# Update a user
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated Name"}'

# Delete a user
curl -X DELETE http://localhost:3000/users/1
```

---

## 📝 License

This project is for educational purposes.

---

**Happy Learning! 🚀**
