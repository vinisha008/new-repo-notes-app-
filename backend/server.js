const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const DB_FILE = "db.json";

// Helper to read data
const readNotes = () => {
  const data = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(data);
};

// Helper to write data
const writeNotes = (notes) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(notes, null, 2));
};

// Get all notes
app.get("/notes", (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

// Add a new note
app.post("/notes", (req, res) => {
  const notes = readNotes();
  notes.push(req.body.text);
  writeNotes(notes);
  res.json(notes);
});

// Edit a note
app.put("/notes/:index", (req, res) => {
  const notes = readNotes();
  const idx = parseInt(req.params.index);
  notes[idx] = req.body.text;
  writeNotes(notes);
  res.json(notes);
});

// Delete a note
app.delete("/notes/:index", (req, res) => {
  const notes = readNotes();
  const idx = parseInt(req.params.index);
  notes.splice(idx, 1);
  writeNotes(notes);
  res.json(notes);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
