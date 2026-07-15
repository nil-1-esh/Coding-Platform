# CodeJudge(Coding Platform)

A full-stack coding platform built with a separate backend and frontend architecture. The project enables users to solve coding problems, submit code in multiple programming languages, and receive execution results through the Judge0 API. It also includes secure user authentication and problem management features.

## Project Info

**CodeJudge** is an online coding platform consisting of two major parts:

* **Backend**: An Express.js server responsible for authentication, problem management, code submission, and communication with external services. User data and problems are stored in MongoDB. Redis is used to maintain a blacklist of invalidated JWTs after user logout, preventing logged-out tokens from being reused. Code execution is handled through the **Judge0 API**, allowing users to compile and run solutions in multiple programming languages.
* **Frontend**: A React application that provides an intuitive interface for browsing coding problems, writing code, submitting solutions, and managing user accounts.

The backend integrates the following technologies:

* Express.js
* MongoDB / Mongoose
* Redis (JWT blacklist after logout)
* Judge0 API
* JWT Authentication
* bcrypt
* cookie-parser
* CORS
* dotenv
* Cloudinary
* Axios
* Google GenAI SDK

## Features

* Secure user registration and login
* JWT-based authentication with HTTP-only cookies
* Logout token invalidation using Redis
* Browse and solve coding problems
* Submit code in multiple programming languages
* Compile and execute code using the Judge0 API
* Problem management for administrators
* MongoDB-based persistent storage
* Cloudinary integration for media storage
* Modular REST API architecture
* Modern React frontend with reusable components and global state management
* Separate frontend and backend architecture for easier development and maintenance

## Tech Stack

**Frontend**

* React
* JavaScript

**Backend**

* Node.js
* Express.js
* MongoDB
* Redis
* Judge0 API
* JWT
* bcrypt
* Cloudinary
* Google GenAI SDK

# Getting Started

Follow the steps below to set up and run the project locally.

## Prerequisites

Ensure the following are installed on your system:

* **Node.js** (v18 or later recommended)
* **npm**
* **MongoDB** (local instance or MongoDB Atlas)
* **Redis**
* A **Judge0 API** instance (local or hosted via RapidAPI)
* **Cloudinary** account (for media storage)

---

## 1. Clone the Repository

```bash
git clone https://github.com/nil-1-esh/Coding-Platform.git
cd Coding-Platform
```

---

## 2. Backend Setup

Navigate to the backend directory and install the required dependencies.

```bash
cd backend
npm install
```

### Configure Environment Variables

Create a `.env` file inside the `backend` directory and configure the required environment variables.

Example:

```env
PORT=5000

MONGODB_URI=<your_mongodb_connection_string>

JWT_SECRET=<your_jwt_secret>

REDIS_URL=<your_redis_connection_string>

JUDGE0_API_URL=<your_judge0_endpoint>
JUDGE0_API_KEY=<your_judge0_api_key>

CLOUDINARY_CLOUD_NAME=<your_cloud_name>
CLOUDINARY_API_KEY=<your_api_key>
CLOUDINARY_API_SECRET=<your_api_secret>

GOOGLE_API_KEY=<your_google_genai_api_key>
```

> **Note:** The exact variable names should match those used in your project.

### Start the Backend Server

```bash
npm run dev
```

The backend server will start on the configured port (default: **5000**).

---

## 3. Frontend Setup

Open a new terminal and navigate to the frontend directory.

```bash
cd frontend
npm install
```

If your frontend requires environment variables (such as the backend API URL), create a `.env` file inside the `frontend` directory before starting the application.

Example:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server.

```bash
npm run dev
```

The terminal will display a local URL (typically `http://localhost:5173`) where the application can be accessed.

---

## 4. Running the Application

Before using the platform, make sure all required services are running:

* MongoDB
* Redis
* Backend Server
* Frontend Development Server
* Judge0 API (or ensure your hosted Judge0 endpoint is accessible)

Once everything is running:

1. Open the frontend in your browser.
2. Register a new account or log in.
3. Browse available coding problems.
4. Write your solution in the code editor.
5. Submit your code to execute it through the Judge0 API.
6. View the execution results and output.



# Troubleshooting

If the application does not start correctly:

* Verify all required environment variables are present.
* Ensure MongoDB and Redis are running.
* Confirm the Judge0 endpoint and API key are valid.
* Make sure the frontend is pointing to the correct backend URL.
* Check the terminal logs for any startup errors.
