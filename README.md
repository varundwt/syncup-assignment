# Realtime Coaching Feed Application

A production-ready realtime coaching feed system built with a TypeScript Express backend, MongoDB persistence, Redis caching, and a Next.js frontend with Socket.IO live updates. This application demonstrates a complete full-stack implementation with real-time synchronization across multiple clients.

---

## 📋 Project Overview

The Realtime Coaching Feed Application is a modern web application that allows users to view and post coaching feed items in real-time. The system ensures all connected clients are instantly updated whenever a new feed item is created, providing a seamless collaborative experience.

### Key Features

- **Real-time Updates**: Socket.IO enables instant feed updates across all connected clients
- **Intelligent Caching**: Redis caching (60-second TTL) optimizes database queries
- **Feed Management**: GET endpoint with caching, POST endpoint for creating new items
- **Responsive UI**: Modern, mobile-friendly design with Tailwind CSS
- **Admin Interface**: Dedicated admin page for posting new coaching items
- **Error Handling**: Comprehensive error handling and logging
- **Production Ready**: CORS configuration, health checks, and deployment-safe setup
- **TypeScript**: Full type safety across backend and frontend
- **Duplicate Prevention**: Smart socket event handling to prevent duplicate entries

---

## 🏗️ Architecture & Logic

### System Design

```
┌─────────────────────────────────────────────────────────────┐
│                     Realtime Coaching Feed                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────┐              ┌──────────────────┐     │
│  │   Frontend       │              │    Admin Page    │     │
│  │  (Next.js App)   │──────────────┤  (Post Feed)     │     │
│  └────────┬─────────┘              └──────────────────┘     │
│           │                                                   │
│      Socket.IO Connection                                     │
│      (Real-time broadcasts)                                   │
│           │                                                   │
│  ┌────────▼─────────────────────────────────────────┐       │
│  │         Express API Server (Backend)              │       │
│  │  ┌─────────────────────────────────────────────┐ │       │
│  │  │  GET /feed  →  Fetch & Cache Feeds        │ │       │
│  │  │  POST /feed →  Create Feed & Broadcast    │ │       │
│  │  │  /health    →  Health Check               │ │       │
│  │  └─────────────────────────────────────────────┘ │       │
│  └────────┬─────────────────────────────────────────┘       │
│           │                                                   │
│      ┌────┴──────────────────────┐                           │
│      │                           │                           │
│  ┌───▼────────┐          ┌──────▼─────┐                     │
│  │   Redis    │          │  MongoDB   │                     │
│  │  (Cache)   │          │  (Database)│                     │
│  │  TTL: 60s  │          │            │                     │
│  └────────────┘          └────────────┘                     │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **Reading Feed (GET /feed)**
   - Client requests feed data
   - Server checks Redis cache first
   - If cache hit: return cached data instantly
   - If cache miss: fetch from MongoDB, populate cache, return to client
   - Cache expires after 60 seconds

2. **Creating Feed (POST /feed)**
   - Admin submits new feed item with message
   - Server validates input (non-empty string)
   - Feed item saved to MongoDB
   - Redis cache invalidated
   - Socket.IO broadcasts new item to ALL connected clients
   - Frontend updates state and displays new item

3. **Real-time Updates (Socket.IO)**
   - Frontend maintains persistent Socket.IO connection
   - Backend broadcasts 'feed:update' event on new posts
   - Frontend listens for updates and adds to local feed
   - Duplicate prevention ensures no duplicate entries even with reconnects

---

## 🛠️ Tech Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Lightweight web framework for REST API
- **TypeScript**: Type-safe JavaScript for better code quality
- **MongoDB + Mongoose**: Document database with object modeling
- **Redis**: In-memory cache for performance optimization
- **Socket.IO**: Real-time bidirectional communication
- **CORS**: Cross-Origin Resource Sharing for security
- **dotenv**: Environment variable management

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: UI component library
- **TypeScript**: Type-safe component development
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls
- **Socket.IO Client**: Real-time client library
- **PostCSS & Autoprefixer**: CSS processing

### Deployment Platforms
- Backend: Render (Node.js hosting)
- Frontend: Vercel (Next.js optimized hosting)

---

## 📦 Folder Structure

```
syncup-assignment/
├── README.md
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── src/
│       ├── app.ts                 # Express app setup
│       ├── server.ts              # Server entry point
│       ├── config/
│       │   ├── db.ts              # MongoDB connection
│       │   └── redis.ts           # Redis connection
│       ├── controllers/
│       │   └── feedController.ts  # Feed logic (GET, POST)
│       ├── middleware/
│       │   ├── errorMiddleware.ts # Error handling
│       │   └── loggerMiddleware.ts # Request logging
│       ├── models/
│       │   └── feedModel.ts       # MongoDB schema
│       ├── routes/
│       │   └── feedRoutes.ts      # API routes
│       ├── services/
│       │   └── cacheService.ts    # Redis caching logic
│       └── sockets/
│           └── socketHandler.ts   # Socket.IO setup
└── frontend/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.mjs
    ├── tailwind.config.ts
    └── src/
        ├── app/
        │   ├── layout.tsx         # Root layout
        │   ├── page.tsx           # Home feed page
        │   ├── globals.css        # Global styles
        │   └── admin/
        │       └── page.tsx       # Admin page for posting
        ├── components/
        │   └── FeedCard.tsx       # Feed item component
        ├── hooks/
        │   ├── useFeeds.ts        # Feed data hook
        │   └── useSocket.ts       # Socket event hook
        ├── lib/
        │   └── socket.ts          # Socket.IO initialization
        ├── services/
        │   └── api.ts             # API service calls
        └── types/
            └── feed.ts            # TypeScript types
```

---

## 🚀 How to Run Locally

### Prerequisites

- **Node.js**: v20 or higher
- **npm**: v10 or higher
- **MongoDB**: Atlas account with connection string
- **Redis**: Cloud instance with connection string
- **Git**: For cloning the repository

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
# Copy the example (if available)
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=4000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/coaching-feed?retryWrites=true&w=majority
REDIS_URL=redis://:<password>@<host>:<port>
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

5. Start development server:
```bash
npm run dev
```

The backend will start at `http://localhost:4000`

### Frontend Setup

1. Navigate to frontend folder (in a new terminal):
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file (if needed for API configuration):
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
```

4. Start development server:
```bash
npm run dev
```

The frontend will start at `http://localhost:3000`

### Access the Application

- **Home Feed**: http://localhost:3000 (view real-time coaching feed)
- **Admin Page**: http://localhost:3000/admin (post new coaching items)
- **Backend Health**: http://localhost:4000/health (verify backend is running)

---

## 📡 API Endpoints

### GET /feed
Retrieve all coaching feed items with optional caching

**Response:**
```json
{
  "source": "cache|db",
  "feeds": [
    {
      "_id": "65abc123...",
      "message": "Coaching tip: Focus on user feedback",
      "createdAt": "2024-05-20T10:30:00Z"
    }
  ]
}
```

### POST /feed
Create a new coaching feed item

**Request Body:**
```json
{
  "message": "Your coaching message here"
}
```

**Response:**
```json
{
  "feed": {
    "_id": "65abc123...",
    "message": "Your coaching message here",
    "createdAt": "2024-05-20T10:30:00Z"
  }
}
```

### GET /health
Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-05-20T10:30:00Z"
}
```

---

## 🔄 Build & Deployment

### Build Backend
```bash
cd backend
npm run build
npm start
```

### Build Frontend
```bash
cd frontend
npm run build
npm start
```

### Deploy Backend (Render)
1. Connect repository to Render
2. Set environment variables in Render dashboard
3. Deploy from `backend` directory

### Deploy Frontend (Vercel)
1. Import repository to Vercel
2. Specify `frontend` directory as root
3. Set environment variables
4. Deploy

---

## 📝 Key Implementation Details

### Caching Strategy
- Redis cache stores JSON-stringified feed array
- TTL: 60 seconds
- Cache invalidated on POST /feed
- Fallback to MongoDB if cache miss

### Socket.IO Communication
- Broadcast: Server sends `feed:update` event to all clients
- Clients listen and update local state
- Reconnection handling prevents duplicate entries
- Ping/Pong keep-alive every 25 seconds

### Error Handling
- Centralized error middleware
- Request logging for debugging
- Graceful error responses to clients
- Type safety with TypeScript

### CORS Security
- Only allowed origin can access API (configurable)
- Methods restricted to GET and POST
- Production-safe configuration

---

## 👨‍💻 Author

**Varun Pandey**

- 📧 Email: [varundwt@gmail.com](mailto:varundwt@gmail.com)
- 📱 Phone: +91 9627385102
- 🔗 LinkedIn: [https://www.linkedin.com/in/semiintrovert/](https://www.linkedin.com/in/semiintrovert/)
- 🌐 Portfolio: [https://varun-pandey.vercel.app/](https://varun-pandey.vercel.app/)
- 💻 GitHub: [https://github.com/varundwt](https://github.com/varundwt)

---

## 📄 License

MIT License - Feel free to use this project for learning and development purposes.

---

## 🤝 Support

For questions or issues, feel free to reach out via email or LinkedIn.

### Frontend Setup

1. Open a terminal at `frontend/`
2. Install dependencies:

```bash
cd frontend
npm install
```

3. Create `.env.local` from the example:

```bash
copy .env.local.example .env.local
```

4. Confirm the API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

5. Start the frontend:

```bash
npm run dev
```

### Verify Locally

- Open home page: `http://localhost:3000`
- Open admin page: `http://localhost:3000/admin`
- Health check: `http://localhost:4000/health`
- API: `http://localhost:4000/feed`

## MongoDB Atlas Setup

1. Create a free cluster in MongoDB Atlas.
2. Create a database user with a secure password.
3. Add your local IP address to network access.
4. Copy the connection string and replace the username/password.
5. Use the connection string in `backend/.env` as `MONGO_URI`.

## Redis Cloud Setup

1. Create a Redis Cloud or provider instance.
2. Copy the URI or connection string.
3. Set `REDIS_URL` in `backend/.env`.
4. Example value:

```env
REDIS_URL=redis://:<password>@<host>:<port>
```

## Deployment Guide

### Backend Deployment on Render

1. Create a new Render Web Service.
2. Connect the repository.
3. Set the build command:

```bash
npm install
npm run build
```

4. Set the start command:

```bash
npm run start
```

5. Add environment variables on Render:

- `PORT=10000` or leave blank for Render default
- `MONGO_URI`
- `REDIS_URL`
- `FRONTEND_URL=https://<your-frontend-url>`

6. Deploy.

### Frontend Deployment on Vercel

1. Create a Vercel project from the repository.
2. Set environment variable:

- `NEXT_PUBLIC_API_URL=https://<your-backend-url>`

3. Deploy.

## API Reference

### GET `/feed`

Returns the latest feed items.
- Response contains `source` and `feeds`.
- Uses Redis cache for up to 60 seconds.

Example response:

```json
{
  "source": "cache",
  "feeds": [
    { "_id": "...", "message": "...", "createdAt": "..." }
  ]
}
```

### POST `/feed`

Creates a new feed item.
- Request body: `{ "message": "..." }`
- Clears Redis cache.
- Emits `feed:update` to Socket.IO clients.

## Redis Caching Explanation

Redis stores the serialized feed list under a shared cache key.
- `GET /feed` first checks Redis.
- If cache exists, the API returns it immediately.
- If cache miss occurs, the API loads from MongoDB, stores the result in Redis, then responds.
- `POST /feed` deletes the existing cache so the next GET request gets fresh data.

## Socket.IO Explanation

- Backend attaches Socket.IO to the same HTTP server.
- When a new feed item is created, `feed:update` is broadcast to all clients.
- Frontend uses a singleton socket client and a hook to listen only once.
- The client cleans up listeners to prevent duplicate updates.
- Reconnect support is enabled for stable live updates.

## Tradeoffs

- The app uses a single Redis key for the feed list, which is simple and effective for a small realtime feed.
- No user authentication is included, because the requirement is admin functionality without auth.
- The frontend is intentionally simple and beginner-friendly while still being scalable.

## Scalability Improvements

Future improvements could include:
- Pagination and infinite scroll for large feed histories.
- Authentication for admin posting.
- Separate notification channel for private or group feeds.
- Rate limiting for POST requests.
- A dedicated websocket or pub/sub layer for multi-instance backend scaling.

## AI Tools Used

- GitHub Copilot (Raptor mini Preview)

## Challenges Faced

- Keeping the backend simple while adding Redis caching and realtime events.
- Ensuring socket listeners are mounted and removed cleanly in a React App Router environment.
- Supporting both local development and deployed production URLs.

## Future Improvements

- Add admin login and access control.
- Add feed categories or tags.
- Add staff user profiles and more detailed coaching context.
- Add search or filter support to the feed page.
