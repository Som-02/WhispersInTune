// server/app.js
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const Message = require("./models/Message");

const app = express();
const PORT = 5000;

// --- SIMULATED YOUTUBE DATABASE ---
// We use YouTube Video IDs instead of fragile MP3 links.
// The video ID is saved as the 'preview_url' to maintain client-side compatibility.
const simulatedSongs = require('./songs.json');
// --- END SIMULATED YOUTUBE DATABASE ---


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Local MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/sendmesongDB")
  .then(() => console.log("✅ Local MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

// Multer setup for photo uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "server/uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Routes
// Serve frontend files from /public
app.use(express.static(path.join(__dirname, "../public")));

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Simulated Song Search Endpoint (now returning YouTube IDs)
app.get("/api/search-songs", (req, res) => {
    const query = req.query.q ? req.query.q.toLowerCase() : "";

    // Case-insensitive filtering on song name and artist
    const results = simulatedSongs.filter(song =>
        song.name.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
    );

    const playableResults = results.filter(song => song.preview_url);

    res.json(playableResults.slice(0, 8));
});


// POST new message
app.post("/api/messages", upload.single("photo"), async (req, res) => {
  try {
    const { recipient, message, song } = req.body;
    const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

    // The 'song' field now holds 'Song Name - Artist|YouTube ID'
    const newMessage = new Message({ recipient, message, song, photo: photoPath });
    await newMessage.save();

    res.status(201).json({ success: true, message: "Message uploaded successfully!" });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ success: false, error: "Failed to upload message" });
  }
});

// GET all messages
app.get("/api/messages", async (req, res) => {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json(messages);
});

// Search messages by recipient
app.get("/api/messages/:recipient", async (req, res) => {
  const { recipient } = req.params;
  const messages = await Message.find({ recipient: new RegExp(recipient, "i") });
  res.json(messages);
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));