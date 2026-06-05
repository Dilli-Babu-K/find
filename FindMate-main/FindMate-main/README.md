<div align="center">

# 🏠 FindMate
### Smart Roommate & Flatmate Finder System

*Connect with compatible roommates. Find your perfect home.*

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.x-47A248?logo=mongodb&logoColor=white)](https://mongodb.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101?logo=socket.io&logoColor=white)](https://socket.io)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)

</div>

---

## 📌 About

**FindMate** is a full-stack web application that helps users find compatible roommates and flatmates. It features intelligent matching, real-time chat, listing management, reviews, an admin dashboard, and Google Sign-In — all in one platform.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email/password login + Google Sign-In via Firebase |
| 🏘️ **Listings** | Create, browse, filter, and manage room/flat listings with image uploads |
| 🤝 **Smart Matching** | Algorithm-based roommate compatibility matching |
| 💬 **Real-time Chat** | Socket.IO powered instant messaging between matched users |
| ⭐ **Reviews** | Leave and view reviews for listings and users |
| 🚨 **Reports** | Report inappropriate listings or users |
| 🛡️ **Admin Dashboard** | Manage users, listings, reports, and platform statistics |
| 🆘 **Support System** | In-app help & support ticket submission |
| 📊 **Public Stats** | Live platform statistics on the login/register pages |

---

## 🖼️ Screenshots

> Add screenshots here after deployment.

| Login Page | Browse Listings | Smart Matching |
|---|---|---|
| *(screenshot)* | *(screenshot)* | *(screenshot)* |

| Real-time Chat | Profile Page | Admin Dashboard |
|---|---|---|
| *(screenshot)* | *(screenshot)* | *(screenshot)* |

---

## 🛠️ Technologies Used

**Backend**
- [Node.js](https://nodejs.org) – Runtime
- [Express.js](https://expressjs.com) – Web framework
- [MongoDB](https://mongodb.com) + [Mongoose](https://mongoosejs.com) – Database & ODM
- [Socket.IO](https://socket.io) – Real-time bidirectional communication
- [JWT](https://jwt.io) – Stateless authentication
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) – Password hashing
- [Multer](https://github.com/expressjs/multer) – File/image uploads
- [Helmet](https://helmetjs.github.io) + [CORS](https://github.com/expressjs/cors) – Security

**Frontend**
- Vanilla HTML5, CSS3, JavaScript (no framework — no build step required)
- [Firebase](https://firebase.google.com) (v10 CDN) – Google Sign-In
- [Socket.IO Client](https://socket.io/docs/v4/client-api/) – Real-time chat

---

## 📁 Project Structure

```
findmate/
├── src/                        ← Backend source code
│   ├── config/
│   │   └── db.js               ← MongoDB connection
│   ├── controllers/            ← Business logic per feature
│   │   ├── authController.js
│   │   ├── listingController.js
│   │   ├── matchingController.js
│   │   ├── chatController.js
│   │   ├── reviewController.js
│   │   ├── profileController.js
│   │   ├── supportController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js             ← JWT protect + isAdmin
│   │   ├── upload.js           ← Multer image upload config
│   │   ├── errorHandler.js     ← Global error handler
│   │   └── notFound.js         ← 404 handler
│   ├── models/                 ← Mongoose schemas
│   │   ├── User.js
│   │   ├── Listing.js
│   │   ├── Message.js
│   │   ├── Review.js
│   │   ├── Report.js
│   │   └── Support.js
│   ├── routes/                 ← Express route definitions
│   ├── socket/
│   │   └── socketHandler.js    ← Socket.IO event handlers
│   ├── utils/
│   │   ├── matchingAlgorithm.js
│   │   └── apiResponse.js
│   ├── app.js                  ← Express setup + static serving
│   └── server.js               ← Entry point (HTTP + Socket.IO)
├── frontend/                   ← Static frontend (served by Express)
│   ├── css/                    ← Page-specific stylesheets
│   ├── js/                     ← Page-specific JavaScript
│   │   ├── config.js           ← Shared API URL config (auto-detects host)
│   │   └── firebase.js         ← Firebase Google Sign-In setup
│   ├── login.html
│   ├── register.html
│   ├── home.html
│   ├── listings.html
│   ├── add-listing.html
│   ├── profile.html
│   ├── matchings.html
│   ├── chat.html
│   ├── admin-dashboard.html
│   └── help.html
├── uploads/                    ← User-uploaded images (git-ignored)
│   └── .gitkeep
├── create-admin.js             ← One-time admin account setup script
├── .env                        ← Local environment variables (git-ignored)
├── .env.example                ← Template — copy this to .env
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org) **v18 or later** — `node --version`
- [MongoDB](https://www.mongodb.com/try/download/community) (local) **or** a free [MongoDB Atlas](https://cloud.mongodb.com) account
- A [Firebase project](https://console.firebase.google.com) with **Authentication → Google Sign-In** enabled

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/findmate.git
cd findmate
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Configure Environment Variables

```bash
# Copy the template
cp .env.example .env
```

Then open `.env` and fill in your values (see [Environment Variables](#-environment-variables) below).

### Step 4 — Configure Firebase (Google Sign-In)

1. Open `frontend/js/firebase.js`
2. Replace the placeholder values with your real Firebase project credentials from **Firebase Console → Project Settings → Your apps → Web app**

### Step 5 — Create Admin Account

```bash
npm run create-admin
```

This creates the admin account using `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env`.

### Step 6 — Start the Server

```bash
# Development (auto-restarts on changes)
npm run dev

# Production
npm start
```

### Step 7 — Open the App

Visit **[http://localhost:5000](http://localhost:5000)** — it opens the login page automatically.

---

## 🔑 Environment Variables

Create a `.env` file in the project root (use `.env.example` as your template):

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: `5000`) |
| `NODE_ENV` | No | `development` or `production` |
| `MONGO_URI` | ✅ Yes | MongoDB connection string |
| `JWT_SECRET` | ✅ Yes | Long random secret for JWT signing |
| `JWT_EXPIRES_IN` | No | Token expiry (default: `7d`) |
| `ALLOWED_ORIGINS` | No | CORS allowed origins (comma-separated) |
| `MAX_IMAGE_SIZE_MB` | No | Upload limit in MB (default: `5`) |
| `FIREBASE_API_KEY` | ✅ Yes | From Firebase Console |
| `FIREBASE_AUTH_DOMAIN` | ✅ Yes | From Firebase Console |
| `FIREBASE_PROJECT_ID` | ✅ Yes | From Firebase Console |
| `FIREBASE_STORAGE_BUCKET` | ✅ Yes | From Firebase Console |
| `FIREBASE_MESSAGING_SENDER_ID` | ✅ Yes | From Firebase Console |
| `FIREBASE_APP_ID` | ✅ Yes | From Firebase Console |
| `ADMIN_EMAIL` | No | Admin account email (default: `admin@findmate.com`) |
| `ADMIN_PASSWORD` | No | Admin account password (default: `ChangeMe@123`) |

---

## 📡 API Endpoints

### Health
| Method | URL | Auth |
|---|---|---|
| GET | `/api/health` | None |

### Authentication
| Method | URL | Auth |
|---|---|---|
| POST | `/api/auth/register` | None |
| POST | `/api/auth/login` | None |
| POST | `/api/auth/google` | None |
| GET | `/api/auth/me` | Required |

### Listings
| Method | URL | Auth |
|---|---|---|
| GET | `/api/listings` | None |
| GET | `/api/listings/:id` | None |
| POST | `/api/listings` | Required |
| PUT | `/api/listings/:id` | Required |
| DELETE | `/api/listings/:id` | Required |

### Other Modules
- `/api/profile` — user profile management
- `/api/matchings` — roommate matching
- `/api/chat` — message history
- `/api/reviews` — listing reviews
- `/api/reports` — report listings/users
- `/api/support` — help tickets
- `/api/admin` — admin controls *(admin role required)*
- `/api/stats` — public platform statistics

---

## ▶️ Run Commands

```bash
npm run dev          # Start development server (nodemon)
npm start            # Start production server
npm run create-admin # Create admin account
```

---

## 🔒 Security Notes

- **`.env` is git-ignored** — never commit it
- **JWT_SECRET** must be a long, random string in production (e.g. `openssl rand -hex 32`)
- **Firebase client keys** are safe to expose in frontend code — access is controlled by Firebase Security Rules and your authorised domain list
- **Admin credentials** are read from `.env` — change defaults before deploying
- All passwords are hashed with **bcryptjs** before storage
- HTTP headers secured with **Helmet**
- File uploads validated and size-limited with **Multer**

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 👤 Author

**FindMate** — Built with ❤️

> Replace this section with your name, GitHub profile, and contact info.

---

## 📄 License

This project is licensed under the **MIT License**.

---

<div align="center">
Made with ☕ and Node.js
</div>
