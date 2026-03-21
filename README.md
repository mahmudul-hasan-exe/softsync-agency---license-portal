<div align="center">
  <img src="https://softsync.agency/img/softsync_logo.png" alt="SoftSync Logo" width="180" />
  <h1>SoftSync Agency — License Management Portal</h1>
  <p><strong>Secure, Scalable, and Professional License Control for Software Agencies.</strong></p>
  
  <div align="center">
    <img src="https://img.shields.io/badge/Security-High-blue?style=for-the-badge" alt="Security High" />
    <img src="https://img.shields.io/badge/Stack-React%20%7C%20Node.js-2563EB?style=for-the-badge" alt="Stack" />
    <img src="https://img.shields.io/badge/UI-Modern%20Premium-slate?style=for-the-badge" alt="UI" />
  </div>
</div>

---

## 🚀 Overview

**SoftSync** is an enterprise-grade license management system designed for software agencies who need to protect their intellectual property. It providing a clean, professional portal to issue, manage, and verify software licenses across multiple platforms (primarily Flutter/Dart).

## ✨ Key Features

- **🔐 High-Security Backend**: Includes **Rate Limiting** (5 req/min per IP) to prevent brute-force attacks and **Helmet JS** for HTTP security headers.
- **📊 Master Admin Dashboard**: Oversee all active distributions, revoked keys, and client metadata from a unified interface.
- **📖 Integrated Developer Docs**: Built-in technical reference for Flutter SDK integration, complete with code snippets and security protocols.
- **🎯 Smart Package Locking**: Dynamically binds licenses to specific Android package names or iOS bundle identifiers.
- **🎨 Premium Branding**: Fully themed with SoftSync #2563EB identity, featuring a minimal, high-end flat design.
- **🛡️ Legal & Compliance**: Native support for Terms of Service and Privacy Policy pages within the agency framework.

## 📁 Project Structure (MVC)

### Backend (Server)
- **`server/models/`**: Data schemas and payload definitions.
- **`server/controllers/`**: Core business logic (License verification, etc.).
- **`server/routes/`**: API endpoint definitions with route-specific rate limiting.
- **`server/server.js`**: Security middleware (Helmet, CORS) and entry point.

### Frontend (Client)
- **`models/`**: Centralized TypeScript data models (`types.ts`).
- **`views/`**: Page-level UI screens (PublicHome, Docs, Legal, Login).
- **`components/`**: Reusable UI atoms and molecules (Icons, Footer, Forms, Lists).
- **`App.tsx`**: Main application router and state controller.

## 🛠️ Technical Stack

- **Frontend**: React (TSX) + Tailwind CSS
- **Backend**: Node.js + Express
- **Icons**: Remix Icons
- **Security**: express-rate-limit, helmet, CORS

## 📦 Getting Started

### 1. Prerequisites
Ensure you have **Node.js (v18+)** installed on your system.

### 2. Frontend Development (Portal)
```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

### 3. Backend Implementation (Security Server)
```bash
cd server
npm install
npm run start
```
The server will start on `http://localhost:3000` with the **Rate Limiting** layer active.

## 🔒 Security Configuration

To maintain production-level security:
1. Ensure your backend is hosted over **HTTPS (SSL)**.
2. Do not commit your `.env` secrets to version control.
3. Keep the **Rate Limiting** threshold aligned with your client traffic volume.

## 📄 License

Proprietary © 2026 **SoftSync Agency**. All software rights reserved.
For support or commercial inquiries, contact: `hello@softsync.agency`
