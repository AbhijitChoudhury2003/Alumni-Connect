# Alumni Connect

A comprehensive Next.js 15 Full-Stack Web Application for University Alumni tracking, mentorship, and networking. Built as a Final Year B.Tech IT Project.

## 🚀 Features

- **Role-Based Authentication**: Secure NextAuth login and registration flows for Students, Alumni, and Admins.
- **AI Career Assistant**: Integration with Google Gemini (`gemini-1.5-flash`) for instant resume reviews, mock interviews, and career advice.
- **Real-Time Messaging**: Built-in messaging system using a standalone Node.js `socket.io` server for end-to-end socket connections between students and mentors.
- **Dynamic Directory**: Search and filter through the verified global alumni network.
- **Job Board**: View internship and full-time job opportunities posted directly by alumni.
- **Beautiful UI**: Built with Tailwind CSS, `lucide-react`, and modern web aesthetics (glassmorphism, subtle micro-animations).

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Database**: MongoDB Atlas via Mongoose
- **Authentication**: NextAuth.js (Credentials Provider)
- **Real-Time Engine**: Socket.io (Standalone Server)
- **AI Engine**: Google Generative AI (Gemini)

## 💻 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup
Create a `.env.local` file in the root directory:
```env
# MongoDB Atlas Connection
MONGODB_URI=your_mongodb_connection_string

# NextAuth Secret
NEXTAUTH_SECRET=your_super_secret_key
NEXTAUTH_URL=http://localhost:3000

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Seed Database
To populate the database with mock Alumni, Students, and Jobs for testing:
```bash
node seed.js
```

### 4. Run Development Servers
This application uses `concurrently` to run both the Next.js Frontend/API and the Socket.io WebSocket server at the same time.

```bash
npm run dev
```

- **Next.js App**: `http://localhost:3000`
- **Socket.io Server**: `http://localhost:3001`

## 👨‍💻 Project Structure
- `/src/app`: Next.js App Router pages (Auth, Dashboard, Directory, etc.)
- `/src/models`: Mongoose database schemas (User, AlumniProfile, Job, Message, etc.)
- `/src/components`: Reusable UI components and Layouts
- `/server.js`: Custom Node.js server for handling Socket.io real-time chat

## 🎓 Academic Submission
This project is built to fulfill the requirements of a Final Year B.Tech IT Project, prioritizing a professional presentation, robust architecture, and feature completeness.
