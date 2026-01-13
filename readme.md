# Expense Tracker API

A backend REST API built using Node.js, Express, and MongoDB that allows users to manage personal expenses securely.  
The application supports authentication, expense CRUD operations, analytics, and advanced filtering.

---

## 🚀 Features

- User authentication using JWT
- Secure protected routes
- Create, view, and delete expenses
- Category-wise expense analytics
- Total expense summary
- Filter expenses by category and date range
- MongoDB data persistence using Mongoose

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT
- **Tools:** Nodemon, dotenv

---

## 📌 API Endpoints

### Auth Routes
| Method | Endpoint | Description |
|------|---------|------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get logged-in user |

---

### Expense Routes (Protected)
| Method | Endpoint | Description |
|------|---------|------------|
| POST | `/api/expenses` | Add expense |
| GET | `/api/expenses` | Get all expenses (supports filters) |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/expenses/summary` | Total expense summary |
| GET | `/api/expenses/categories` | Category-wise analytics |

---

## 🔍 Filters

