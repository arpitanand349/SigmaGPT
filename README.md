# SigmaGPT 🤖

SigmaGPT is a full-stack AI Chat Assistant application built using **React (Vite)** on the frontend and **Node.js (Express)** with **MongoDB** on the backend. The chat capabilities are powered by the **Groq API** running the fast and powerful `llama-3.3-70b-versatile` model.

## 🚀 Features

- **Multi-Thread Conversations**: Create, retrieve, and delete chat threads.
- **Persistent Chat History**: Conversations and messages are saved in MongoDB.
- **Rich Message Rendering**: Full Markdown support including code block syntax highlighting.
- **Live Response Streaming**: Dynamic loading states and smooth rendering.
- **Sleek UI/UX**: Built with React, featuring clean layouts and responsive design.

---

## 🛠️ Tech Stack

### Frontend
- **React** (v19)
- **Vite** (Build Tool)
- **React Markdown** & **Rehype Highlight** (Markdown & code syntax rendering)
- **React Spinners** (Loading indicators)

### Backend
- **Node.js** & **Express**
- **MongoDB** via **Mongoose** (Database ORM)
- **Groq AI SDK / Fetch API** (AI engine)
- **Dotenv** (Environment variable management)
- **Nodemon** (Development server auto-reload)

---

## 📂 Project Structure

```text
SigmaGPT/
├── Backend/          # Node.js + Express backend server
│   ├── models/       # Mongoose schemas (Thread, Messages)
│   ├── routes/       # Express router endpoints (Chat logic)
│   ├── utils/        # Utility helpers (Groq API connection)
│   ├── server.js     # Entry point for backend
│   └── package.json
│
├── Frontend/         # React + Vite client application
│   ├── public/       # Static assets
│   ├── src/          # React components, styles, and hooks
│   ├── index.html    # Entry HTML
│   ├── vite.config.js
│   └── package.json
│
└── .gitignore        # Root gitignore rules
```

---

## ⚙️ Getting Started

### Prerequisites
Make sure you have the following installed on your machine:
- **Node.js** (v18+ recommended)
- **MongoDB** (Local instance or MongoDB Atlas URI)
- **Groq API Key** (Get one from [Groq Console](https://console.groq.com/))

### 1. Setup the Backend

1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `Backend` folder:
   ```env
   MONGO_URI=mongodb://localhost:27017/sigmagpt
   apiKey=your_groq_api_key_here
   ```
4. Start the server:
   ```bash
   npm start
   # Or run directly with nodemon:
   npx nodemon server.js
   ```
   *The backend will run on `http://localhost:8080`.*

### 2. Setup the Frontend

1. Navigate to the `Frontend` directory:
   ```bash
   cd ../Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will run on `http://localhost:5173`.*

---

## 🔒 Security Note

The root `.gitignore` is configured to exclude sensitive credential files like `Backend/.env` and bulky dependency folders like `node_modules/`. **Never commit your `.env` file or API keys to public repositories.**
