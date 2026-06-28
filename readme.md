# DecodeLabs Internship Task 2 - Frontend & Backend Integration

## 📌 Project Overview

This project was developed as part of **Internship Task 2**. The objective was to connect a React frontend with an Express.js backend.

The application allows users to fill out a registration form. After submitting the form, the backend automatically generates a unique **Roll Number** for each user. The user can then use this roll number in the URL to retrieve their submitted information through a **GET request**.

---

## 🚀 Features

- User Registration Form
- React Frontend
- Express.js Backend
- Frontend & Backend Integration
- Automatic Roll Number Generation
- Form Submission using POST Request
- Retrieve Student Information using GET Request
- REST API Implementation

---

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- CORS

---

## 📂 API Endpoints

### 1. Submit Student Information

**POST**

```http
POST /insert
```

### Request Body

```json
{
  "name": "Ali",
  "email": "ali@example.com",
  "course": "Web Development",
  "from": "2026-06-01",
  "to": "2026-07-01"
}
```

### Response

```json
{
  "message": "Form submitted successfully",
  "rollNo": 1
}
```

---

### 2. Get Student Information

**GET**

```http
GET /:rollNo
```

### Example

```http
GET /1
```

### Response

```json
{
  "rollNo": 1,
  "name": "Ali",
  "email": "ali@example.com",
  "course": "Web Development",
  "from": "2026-06-01",
  "to": "2026-07-01"
}
```

---

## ▶️ How to Run

### Clone Repository

```bash
git clone <repository-url>
```

### Backend

```bash
cd backend
npm install
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

---

## 📖 Project Workflow

1. The user opens the registration form.
2. The user enters the required information.
3. The React frontend sends the data to the Express server using a **POST** request.
4. The Express server generates a unique **Roll Number**.
5. The submitted data is stored on the server.
6. The generated Roll Number is returned to the frontend.
7. The user can access their information by visiting:

```text
http://localhost:5000/{rollNo}
```

Example:

```text
http://localhost:5000/1
```

The server returns the corresponding student information in JSON format.

---

## 📌 Note

- This project currently stores data in server memory (Array).
- If the server is restarted, all stored data will be lost.
- A database such as MongoDB or MySQL can be integrated in the future for permanent data storage.