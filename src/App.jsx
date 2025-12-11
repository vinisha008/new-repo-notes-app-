import { useState } from "react";
import NoteInput from "./NoteInput";
import NotesList from "./NotesList";

function App() {
  const [notes, setNotes] = useState([]);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  const editNote = (index, newText) => {
    const updated = notes.map((note, i) =>
      i === index ? newText : note
    );
    setNotes(updated);
  };

  return (
    <div style={{ width: "500px", margin: "50px auto" }}>
      <h1>Notes App</h1>
      <NoteInput onAddNote={addNote} />
      <NotesList notes={notes} onDelete={deleteNote} onEdit={editNote} />
    </div>
  );
}

export default App;
