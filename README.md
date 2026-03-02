# Wallet Dashboard

A modern, responsive financial dashboard built with React (Vite) and Node.js (Express). Features include balance management, real-time transaction updates, and bank account integration.

## 🚀 Features
- **Modern UI**: Dark-themed design with glassmorphism and smooth animations.
- **Wallet Actions**: Real-time deposit and withdrawal functionality.
- **Account Management**: Support for multiple wallet and bank accounts.
- **Analytics**: Visualized data insights using interactive charts.

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Lucide React (Icons), CSS Variables.
- **Backend**: Node.js, Express, Body-parser, CORS.

---

## 💻 Local Setup

### 1. Prerequisites
- Node.js (v16+)
- npm

### 2. Backend Setup
```bash
cd api
npm install
npm start
```
The server will run on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## 🌐 Deployment Guide

### Backend (Render / Railway)
1. Push the code to a GitHub repository.
2. Create a new Web Service on Render/Railway.
3. Set the **Root Directory** to `api`.
4. Set the **Start Command** to `npm start`.
5. Add an environment variable `PORT=5000`.

### Frontend (Vercel / Netlify)
1. Push the code to GitHub.
2. Link the repository to Vercel/Netlify.
3. Set the **Root Directory** to `client`.
4. Set the **Build Command** to `npm run build`.
5. Set the **Output Directory** to `dist`.
6. Add an environment variable `VITE_API_URL` pointing to your deployed backend URL.

---

## 📄 Submission Notes
Created as a technical task for building a functional and aesthetically pleasing wallet management interface.
