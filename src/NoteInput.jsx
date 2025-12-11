import { useState } from "react";

function NoteInput({ onAddNote }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;
    onAddNote(text);
    setText("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <textarea
        placeholder="Write your note here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", height: "80px", padding: "10px" }}
      ></textarea>
      <button onClick={handleAdd} style={{ marginTop: "10px" }}>
        Add Note
      </button>
    </div>
  );
}

export default NoteInput;
