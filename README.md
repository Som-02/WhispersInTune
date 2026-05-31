# 🎶 Whispers In Tune

A web application that lets people express the feelings they can't put into words — by combining a heartfelt message with a song that speaks for them.

Users can write a message for someone, attach a YouTube song that captures their emotions, and have it appear on a public **Browse Messages** page where others can read and listen to shared moments.

> *"Sometimes a song says what words never could."*

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running Locally](#running-locally)
- [Contributing](#contributing)

---

## ✨ Features

- 💌 **Send a Message with a Song** — Write a message for someone, mention their name, and attach a YouTube song that represents your emotions
- 🎵 **YouTube Song Previews** — Each shared message displays an embedded YouTube preview so readers can hear the feeling behind the words
- 📖 **Browse Messages** — A public gallery where all submitted messages are displayed for others to discover and connect with
- 🌐 **Full-Stack Architecture** — Clean separation between a static frontend and a persistent Node.js backend
- ☁️ **Cloud Deployed** — Frontend on Netlify, backend API on Render

---

## 🛠 Tech Stack

| Layer      | Technology                           |
|------------|--------------------------------------|
| Frontend   | HTML5, CSS3, Vanilla JavaScript      |
| Backend    | Node.js, Express.js                  |
| Database   | MongoDB (via Mongoose)               |
| Media      | YouTube Embed API                    |
| Hosting    | Netlify (frontend), Render (backend) |

---

## 📁 Project Structure

```
WhispersInTune/
├── public/              # Frontend — HTML, CSS, JS
│   ├── index.html       # Home page (compose & send a message)
│   └── browse.html      # Browse all shared messages
├── server/              # Backend — Express API
│   ├── index.js         # Server entry point
│   ├── routes/          # API route handlers
│   └── models/          # Mongoose data models
├── read.txt             # Project description
└── .gitattributes
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)
- A [MongoDB](https://www.mongodb.com/) database (MongoDB Atlas recommended)

### Clone the Repository

```bash
git clone https://github.com/Som-02/WhispersInTune.git
cd WhispersInTune
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `server/` directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

> ⚠️ Never commit your `.env` file. Add it to `.gitignore`.

---

## 🏃 Running Locally

### 1. Start the Backend

```bash
cd server
npm install
npm start
```

The Express server will run at `http://localhost:5000`.

### 2. Open the Frontend

Open `public/index.html` in your browser, or use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.

> Make sure any API base URLs in the frontend JS point to `http://localhost:5000` when running locally.

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add: your feature description"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

<div align="center">
  Made with 💙 by <a href="https://github.com/Som-02">Somnath</a>
</div>
