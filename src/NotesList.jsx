import { useState } from "react";

function NotesList({ notes, onDelete, onEdit }) {
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (index, currentText) => {
    setEditIndex(index);
    setEditText(currentText);
  };

  const saveEdit = () => {
    onEdit(editIndex, editText);
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div>
      {notes.map((note, index) => (
        <div
          key={index}
          style={{
            background: "#f2f2f2",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {editIndex === index ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                style={{ width: "70%" }}
              />
              <button onClick={saveEdit}>Save</button>
            </>
          ) : (
            <>
              <span>{note}</span>
              <div>
                <button onClick={() => startEdit(index, note)}>Edit</button>
                <button onClick={() => onDelete(index)} style={{ marginLeft: "10px" }}>
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default NotesList;
