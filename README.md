# TechTalks — Full-Stack MERN Blog Platform

![Node](https://img.shields.io/badge/Node-18%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

A blogging platform for tech enthusiasts — write posts, like and comment,
follow authors, and browse a personalized feed. Built with the MERN stack,
JWT authentication, and bcrypt password hashing.

## ✨ Features

- **Auth** — register/login with JWT; passwords hashed with bcrypt
- **Posts** — full CRUD, ownership-protected (only authors can edit/delete)
- **Social** — like/unlike toggle, comments, follow/unfollow, notifications
- **Feed** — personalized feed of posts from authors you follow
- **Search** — filter by title, content, category, and author, with pagination
- **Admin** — disable users or hide posts (`role: "admin"` required)
- **Profiles** — public user profiles with their posts

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19 (Vite), Axios, React Router, Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Security | JWT, bcrypt password hashing |

## ⚙️ Setup

### Prerequisites

- Node.js 18+ and npm
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev
```

Required variables (see `backend/.env.example`):

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random string for signing tokens |
| `PORT` | API port (default `5005`) |
| `CLIENT_URL` | Frontend origin(s) for CORS (optional in dev) |

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app opens at http://localhost:5173. For deployments, point the frontend
at the API with a `.env` file:

```
VITE_API_URL=https://your-api-host/api
```

## 📂 Project structure

```
├── backend/
│   ├── config/        # MongoDB connection
│   ├── controllers/   # auth, posts, users, feed, search, admin, notifications
│   ├── middleware/    # JWT auth, admin guard
│   ├── models/        # User, Post (embedded comments), Notification
│   ├── routes/        # API route wiring
│   ├── utils/         # JWT signing, notification helper
│   └── server.js
├── frontend/
│   └── src/
│       ├── api/       # Axios instance (token interceptor)
│       ├── components/# Navbar, PostCard, PrivateRoute
│       ├── context/   # AuthContext
│       └── pages/     # Home, CreatePost, EditPost, MyFeed, profiles, auth
└── README.md
```

## 🔌 API overview

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Log in |
| GET/PUT | `/api/users/profile` | ✅ | Own profile |
| GET | `/api/users/:id` | — | Public user profile + posts |
| POST | `/api/users/:id/follow` | ✅ | Follow a user |
| GET/POST | `/api/posts` | POST ✅ | List / create posts |
| GET/PUT/DELETE | `/api/posts/:id` | PUT/DELETE ✅ | Read / edit / delete |
| PUT | `/api/posts/:id/like` | ✅ | Toggle like |
| POST | `/api/posts/:id/comment` | ✅ | Add comment |
| GET | `/api/feed` | ✅ | Posts from followed authors |
| GET | `/api/search?q=&category=&author=` | — | Search with pagination |
| GET | `/api/notifications` | ✅ | Own notifications |
| GET/PATCH | `/api/admin/...` | 👑 | User & post moderation |

## 📜 License

MIT — see [LICENSE](LICENSE).

---

**Author:** Muhammad Usman · FAST NUCES, Islamabad — BS Financial Technology (FinTech)
