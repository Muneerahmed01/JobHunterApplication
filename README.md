# JobHunt — Application & Interview Tracker (Module 1)

A MERN stack web application developed as part of the **Zynvex Solutions Internship (Batch 6)** to help users organize and track their job applications and interview progress.

This repository contains **Module 1**, which covers the core backend setup, local MongoDB connection, Mongoose data modeling (`User` and `JobApplication` with nested interview stages), JWT authentication, and API testing via Postman.

## 🛠️ Tech Stack

* **Backend Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Local Instance) & Mongoose ODM
* **Authentication & Security:** `jsonwebtoken` (JWT) & `bcryptjs`
* **Configuration & Middleware:** `dotenv`, `cors`, `express.json()`
* **API Testing:** Postman

## 📂 Project Structure

```
jobhunt-backend/
├── config/
│   └── db.js                 # Local MongoDB connection setup
├── controllers/
│   └── authController.js     # Register & Login controller logic
├── middleware/
│   └── authMiddleware.js     # JWT Bearer token verification middleware
├── models/
│   ├── User.js               # User schema with bcryptjs password hashing
│   └── JobApplication.js     # JobApplication schema with nested interview stages
├── routes/
│   └── authRoutes.js         # Authentication routes (/api/auth)
├── .env                      # Environment variables (PORT, MONGO_URI, JWT_SECRET)
├── package.json
└── server.js                 # Main Express server entry point
```

## ✅ What Was Built in Module 1

1. **Express Server & MongoDB Connection:**
   * Set up the Node.js & Express backend server with `cors` and JSON parsing.
   * Configured `config/db.js` to connect to the local MongoDB database (`mongodb://127.0.0.1:27017/jobhunt`).

2. **Database Models (Mongoose Schemas):**
   * **`User` Model:** Includes `name`, `email`, and `password`, using a `bcryptjs` pre-save hook to hash passwords securely before storing them in MongoDB, along with a password comparison method for login.
   * **`JobApplication` Model:** Linked to the `User` via `ObjectId` reference. Stores `company`, `position`, `status`, `jobUrl`, `salary`, `notes`, and an embedded array of **nested interview stages** (`stageName`, `date`, `status`, `feedback`).

3. **Authentication & Route Protection:**
   * Built `registerUser` and `loginUser` controllers that validate input, handle user credentials, and return a signed JWT token.
   * Created `authMiddleware.js` (`protect` middleware) to verify incoming JWT tokens from the `Authorization: Bearer <token>` header for upcoming protected routes.

4. **Postman Verification:**
   * Tested user registration, duplicate email validation, user login, password verification, and JWT generation using **Postman**.

## ⚙️ Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/jobhunt-tracker.git
   cd jobhunt-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/jobhunt
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the Server:**
   Ensure your local MongoDB service is running on port `27017`, then run:
   ```bash
   npm run dev
   ```

## 🔗 Implemented API Endpoints (Module 1)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user & generate JWT token | Public |
| `POST` | `/api/auth/login` | Authenticate user credentials & return JWT token | Public |
 
MERN Stack Intern — Zynvex Solutions (Batch 6)
