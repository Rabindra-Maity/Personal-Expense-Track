# ExpenseFlow – Personal Expense Tracker

ExpenseFlow is a personal expense management web application designed to help users track their income and expenses in one place. It provides user authentication and transaction management through a simple and user-friendly interface.

The project is built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

## Features

- **User Authentication** – User registration and login functionality.
- **Secure Password Storage** – Passwords are hashed using bcryptjs.
- **JWT Authentication** – Uses JSON Web Tokens stored in HTTP-only cookies.
- **Transaction Management** – Create, view, update, and delete transactions.
- **Income & Expense Tracking** – Manage both income and expense records.
- **MongoDB Database** – Stores user and transaction information.
- **Responsive Frontend** – Simple interface built with HTML, CSS, and JavaScript.

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Cookie-parser

## Project Structure

```text
Monthly_expence_tracker/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controller/
│   │   │   ├── auth.controller.js
│   │   │   └── transaction.controller.js
│   │   ├── middleware/
│   │   │   └── auth.middleware.js
│   │   ├── models/
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── transaction.routes.js
│   │   └── app.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       ├── auth.js
│       └── dashboard.js
│
└── README.md
```

## Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Rabindra-Maity/Personal-Expense-Track.git
```

### 2. Navigate to the backend directory

```bash
cd Personal-Expense-Track/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

Replace the placeholder values with your own MongoDB connection string and JWT secret.

### 5. Start the backend server

```bash
npm start
```

The backend server will run at:

`http://localhost:3000`

### 6. Run the frontend

Open the `frontend/index.html` file using VS Code Live Server.

The frontend will be available at:

`http://localhost:5500`

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/auth/logout` | Logout user |

### Transaction Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/transactions` | Create a transaction |
| GET | `/api/transactions/getAll` | Get all transactions |
| GET | `/api/transactions/:id` | Get a single transaction |
| PUT | `/api/transactions/:id` | Update a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used for JWT authentication |
| `NODE_ENV` | Application environment |

**Security Note:** Never commit your `.env` file or expose your database credentials and JWT secret on GitHub.

## Deployment

The application is configured for deployment using Render.

- **Backend & Frontend Hosting:** Render
- **Database:** MongoDB Atlas
- **Version Control:** Git & GitHub

Live Website: https://expenseflow-nkzk.onrender.com

## What I Learned

While building ExpenseFlow, I gained practical experience with:

- Building RESTful APIs using Node.js and Express.js.
- Implementing user authentication and authorization concepts.
- Password hashing and JWT-based authentication.
- Managing HTTP-only cookies.
- Performing CRUD operations with MongoDB and Mongoose.
- Connecting frontend applications with backend APIs using Fetch.
- Handling environment variables and deployment configurations.
- Using Git and GitHub for version control.

## Future Improvements

- Interactive expense analytics and visual charts.
- Monthly and yearly expense reports.
- Budget planning and spending limits.
- Improved dashboard insights.
- Enhanced user experience and interface.

---

**Developed by Rabindranath Maity**

GitHub: [Rabindra-Maity](https://github.com/Rabindra-Maity)
