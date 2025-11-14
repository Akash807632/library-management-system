Library Management System — Full Stack Project (React + Spring Boot)

Overview:
---------
This project is a modern web application for digital library management. It lets both administrators and users manage books, movies, memberships, transactions, and reporting from a simple browser interface. The technology stack includes React for the frontend, Spring Boot for the backend, and a relational database (H2, MySQL, or PostgreSQL).

Features:
---------
- Secure login and register (separate for Admin/User, role-based access)
- Admin functionalities:
    * Add, update, delete, and list books/movies
    * Add and manage users and memberships
    * Issue and return books
    * Payment and tracking of fines
    * Reports on books, active issues, and overdues
- User functionalities:
    * Register, login, and maintain membership
    * Search and view available books/movies
    * Issue and return their own books
    * Pay fines and view own transactions/reports

Technology Stack:
-----------------
- Frontend: React, Axios, React Router, CSS
- Backend: Spring Boot, Spring Security, REST API
- Database: Default H2, but easily switchable to MySQL/PostgreSQL

Project Structure:
------------------
project-root/
|- backend/      (Spring Boot backend code)
|    |- src/
|    |- pom.xml
|    |- application.properties
|- frontend/     (React frontend code)
|    |- src/
|    |- package.json
|    |- css/styles.css
|- README.txt     (this file)

Setup and Running (Step-by-Step):
---------------------------------

1. Clone the Project:
    git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    cd YOUR_REPO_NAME

2. Backend Setup:
    - Go to the backend folder: cd backend
    - Make sure Java (v17+) and Maven are installed
    - Build project:    mvn install
    - Run backend:      mvn spring-boot:run
    - Backend starts at http://localhost:8081

3. Frontend Setup:
    - Go to the frontend folder: cd ../frontend
    - Make sure Node.js and npm are installed
    - Install dependencies: npm install
    - Start frontend:       npm start
    - Frontend opens at http://localhost:5173 or http://localhost:3000

4. Database:
    - Default: H2 in-memory (nothing to do for demo)
    - For MySQL/PostgreSQL:
        - Edit backend/src/main/resources/application.properties and input DB settings

5. Connectivity:
    - React frontend is configured to call backend at http://localhost:8081
    - Backend CORS config allows requests from frontend’s port (5173 or 3000).
    - If you change ports or frontend url, update backend’s CORS allowed origin.

6. Using the Application:
    - Open frontend in your browser
    - Register and login (choose Admin or User role)
    - Admins can manage books, users, memberships, transactions, and reports
    - Users can search books, issue/return, pay fines, view own data

Troubleshooting:
----------------
- If CORS error or 401 Unauthorized, confirm backend is running, correct ports, and roles assigned.
- If reports/pages are empty, check backend API endpoints and load sample data.
- For database errors, verify connection details in application.properties.
- For other problems, check browser console and Spring Boot logs.

Extras:
-------
- .gitignore recommended for /node_modules, /build, /target, *.class, .env, .DS_Store
- Screenshots can be added to demonstrate UI/dashboard.

License:
--------
MIT

Contributions:
--------------
Feedback, issues, and PRs welcome — fork and improve!

-------------------------------------------------------

Copy-paste this file as your README.txt (or README.md) and share it on GitHub—anyone can follow these steps to use your project!
