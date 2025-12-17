

# Nua Fullstack Storage Assignment

A secure file storage and sharing application built with **React.js**, **Node.js**, **Express**, **MongoDB**, and **Cloudinary**.

---

## 📁 Directory Structure

```
└── sajid-tech-nua-fullstack-storage-assignment/
    ├── backend/          # Node.js/Express backend
    └── client/            # React.js frontend
```

---

## 🚀 Features

- **User Authentication**: Register, login, and logout.
- **File Management**: Upload, view, share, and delete files.
- **Audit Logs**: Track all file activities and security events.
- **Secure Sharing**: Share files via email or generate shareable links with expiration.
- **Responsive UI**: Built with **Tailwind CSS** and **shadcn/ui** components.

---

## 🛠️ Tech Stack

| Category       | Technology                                                                 |
|----------------|-----------------------------------------------------------------------------|
| **Frontend**   | React.js, Vite, Tailwind CSS, shadcn/ui, React Router, TanStack Query       |
| **Backend**    | Node.js, Express, MongoDB, Mongoose, Cloudinary, JWT, Multer              |
| **Database**   | MongoDB (Cloud Atlas)                                                      |
| **Storage**    | Cloudinary (for file uploads)                                             |
| **Auth**       | JWT (JSON Web Tokens)                                                      |
| **State**      | React Query, Context API                                                   |
| **UI/UX**      | Radix UI, Lucide Icons, Sonner (toasts)                                   |

---

## 📦 Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Variables

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.s8oiuzg.mongodb.net/nua-storage?retryWrites=true&w=majority&appName=Cluster0
PORT=3000
JWT_SECRET_KEY=your_jwt_secret_key
FRONTEND_ORIGIN_PORT=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 3. Run the Backend

```bash
npm run dev
```
- The backend will start at `http://localhost:3000`.

---

## 🖥️ Frontend Setup

### 1. Install Dependencies

```bash
cd client
npm install
```

### 2. Set Base URL

Edit `client/src/config/base-url.jsx`:

```jsx
const BASE_URL = "http://localhost:3000"; // For local development
// const BASE_URL = "https://nua-backend-2yej.onrender.com"; // For production
export default BASE_URL;
```

### 3. Run the Frontend

```bash
npm run dev
```
- The frontend will start at `http://localhost:5173`.

---

## 🌐 How to Use

### **User Authentication**
- Register a new account or log in with existing credentials.
- Protected routes require authentication.

### **File Management**
- Upload files via the dashboard.
- View, share, and delete your files.
- Share files via email or generate a shareable link.

### **Audit Logs**
- View all file activities and security events in the "Logs" section.

---

## 📄 API Endpoints

| Endpoint                | Method | Description                     |
|-------------------------|--------|---------------------------------|
| `/api/auth/register`    | POST   | Register a new user             |
| `/api/auth/login`       | POST   | Login user                      |
| `/api/auth/me`          | GET    | Get current user                |
| `/api/auth/logout`      | GET    | Logout user                     |
| `/api/files/upload`     | POST   | Upload files                    |
| `/api/files`            | GET    | List user files                 |
| `/api/files/:id/share`  | POST   | Share file with user            |
| `/api/files/:id/link`   | POST   | Generate shareable link         |
| `/api/files/shared/:token` | GET | Access shared file via link    |
| `/api/files/:id`        | DELETE | Delete file                     |
| `/api/logs`             | GET    | Get user audit logs             |

---

## 📝 Notes

- **Cloudinary**: You need a Cloudinary account and credentials for file uploads.
- **MongoDB**: You need a MongoDB Atlas cluster for the database.
- **CORS**: Ensure your frontend URL is added to the backend CORS whitelist.

---
---

**Happy coding!** 🚀
