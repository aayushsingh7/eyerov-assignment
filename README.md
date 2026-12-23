# EyeROV Equipment Tracker

A full-stack app to track equipment (`name`, `type`, `status`) with MongoDB, live cross-tab WebSocket updates, cookie-based login, an activity log, and Docker support.

**Demo Video:** [Watch the demo video (2–3 mins)](YOUR_DEMO_VIDEO_LINK_HERE)

---

## Setup

### [IMPORTANT] Both client and server use a single `.env` file at the project root. Create a `.env` file there by copying `.env.example`.

### Option A: Docker (Recommended)

Requires Docker Desktop. Leave `MONGO_URI` as-is (or replace it with your MongoDB Atlas URI), then run:

```bash
docker compose up --build
```

| Service | URL |
| --- | --- |
| Client | http://localhost:5173 |
| Server | http://localhost:5000 |
| Health | http://localhost:5000/api/health |
| MongoDB | mongodb://localhost:27017/equipment_tracker |

Stop with `docker compose down`.

---

### Option B: Local Dev

Requires Node.js (v20+), npm, and MongoDB (local or Atlas). Set `MONGO_URI` in `.env` accordingly.

**Server:**

> Make sure MongoDB is running locally, or update MONGO_URI in the root .env to your MongoDB Atlas connection string.

```bash
cd server
npm install
npm run dev
```

**Client** (new terminal):

```bash
cd client
npm install
npm run dev
```

| Service | URL |
| --- | --- |
| Client | http://localhost:5173 |
| Server | http://localhost:5000 |
| Health | http://localhost:5000/api/health |

> If Vite switches to another port (e.g. `5174`), update `CLIENT_URL` in `.env` and restart the server.

---

## Features

### Core
- **Equipment CRUD:** Add, edit, delete, and list items (`name`, `type`, `status`) in MongoDB.
- **Inline Status Updates:** Color-coded status dropdown directly in each table row with per-row loading/error state.
- **Realtime Updates:** Broadcasts created, updated (name, type, or status), and deleted items live to every open tab over Socket.IO, with a live `Online` / `Offline` status pill.

### Extra
- **Auth & Protected Routes:** Separate Login/Register pages, `bcryptjs` hashing, HTTP-only JWT cookies, logout, and session-verified route protection.
- **Search, Filters & Pagination:** 400ms debounced search, optional type/status filters, server-side pagination, and live stat cards.
- **Updated-By Tracking:** Records who last modified each item (name in the table, name + email in the edit modal, synced via WebSockets).
- **Activity Audit Log:** Paginated modal with color-coded cards for created, updated, and deleted actions plus field-level `old → new` diffs.
- **Docker & Single `.env`:** One-command `docker compose up --build` for client, server, and MongoDB, sharing one root `.env`.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, `react-icons`, `socket.io-client`
- **Backend:** Node.js, Express.js, Socket.IO, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`
- **Database:** MongoDB + Mongoose
- **Setup:** Docker & Docker Compose

---

## API Endpoints

All equipment and activity routes require authentication via the JWT cookie.

### Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account and set auth cookie |
| `POST` | `/api/auth/login` | Sign in and set auth cookie |
| `POST` | `/api/auth/logout` | Clear auth cookie |
| `GET` | `/api/auth/me` | Return the logged-in user |

### Equipment
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/equipment` | List equipment (`?search=&type=&status=&page=&limit=`) |
| `GET` | `/api/equipment/stats` | Get status counts |
| `GET` | `/api/equipment/:id` | Get a single item |
| `POST` | `/api/equipment` | Add an item |
| `PUT` | `/api/equipment/:id` | Update an item |
| `DELETE` | `/api/equipment/:id` | Delete an item |

### Activity Log
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/activities` | List paginated activity logs (`?page=1&limit=20`) |

---

## WebSocket Events

Every connected client joins the `equipment` room. The server emits:

| Event | Trigger |
| --- | --- |
| `equipment:created` | Item added |
| `equipment:updated` | Item `name`, `type`, or `status` changed |
| `equipment:deleted` | Item deleted |

Each event sends the updated item (with populated `updatedBy` name/email), or `{ _id }` for deletions.
