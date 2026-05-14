# TechTalks - Full-Stack MERN Blog Platform

**TechTalks** is a dynamic blogging application designed for tech enthusiasts to share insights and interact. This project demonstrates full-stack proficiency, utilizing the MERN (MongoDB, Express.js, React, Node.js) architecture with secure JWT authentication and real-time social engagement features.



## 🚀 Key Features

* **User Authentication:** Secure registration and login system with persistent session handling via React Context API.
* **Complete CRUD:** Full ownership-based management allowing users to Create, Read, Update, and Delete their own posts.
* **Search & Discovery:** Real-time search functionality on the Home page to filter posts by **Title** or **Category**.
* **Social Engagement:** * **Like System:** Toggle likes on posts to show appreciation.
* **Commenting:** Threaded comments for community discussion.


* **Global Navigation:** Optimized layout with a single-source Navbar to ensure a consistent UI across all routes.
* **Responsive Design:** Modern, clean interface styled for high readability and professional presentation.



## 🛠️ Technical Stack

| Technology | Usage |
|     |     |
| **Frontend** | React.js (Vite), Axios, React Router, Context API |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Security** | JSON Web Tokens (JWT), Bcrypt password hashing |



## 📂 Project Structure

   text
blog-platform/
├── backend/
│   ├── models/         # MongoDB Schemas (User.js, Post.js)
│   ├── routes/         # API Endpoints (auth.js, posts.js)
│   ├── middleware/     # Auth protecting routes
│   └── server.js       # Main server entry point
├── frontend/
│   ├── src/
│   │   ├── api/        # Axios configuration
│   │   ├── components/ # Reusable UI (Navbar, PostCard)
│   │   ├── context/    # AuthContext for global state
│   │   └── pages/      # View components (Home, CreatePost, Profile)
│   └── index.html      # Vite entry point
└── README.md



## ⚙️ Setup and Installation

### 1. Prerequisites

* Node.js & npm installed
* MongoDB running locally or a MongoDB Atlas connection string

### 2. Backend Setup

   bash
cd backend
npm install
# Update your MongoDB connection string in server.js or .env
npm run dev



### 3. Frontend Setup

   bash
cd ../frontend
npm install
npm run dev



The application will be accessible at **http://localhost:5173**.



## 🧪 API Documentation & Testing

Included in this repository are the **Postman Collection and Environment** files for backend verification.

* **Location:** `/postman_files`
* **Files:** `TechTalks_Collection.json`, `TechTalks_Env.json`
* **Base URL:** `http://localhost:5005/api`

To test, import the files into Postman and ensure the backend server is running.



## 👤 Author

**Muhammad Usman** **FAST NUCES, Islamabad Campus** *6th Semester | BS Financial Technology (Fintech)* *Focus: Full-Stack Development & AI in Finance*



### Final Submission Note

This project fulfills all requirements for the blog platform assignment, including the implementation of the Social Interaction module and a clean, bug-free global navigation structure.