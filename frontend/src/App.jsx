import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await axios.get(
      "http://localhost:5000/notes"
    );

    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!title.trim()) return;

    await axios.post(
      "http://localhost:5000/notes",
      { title }
    );

    setTitle("");

    fetchNotes();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App</h1>

      <input
        type="text"
        placeholder="Enter note"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addNote}>
        Add Note
      </button>

      <hr />

      {notes.map((note) => (
        <div key={note._id}>
          {note.title}
        </div>
      ))}
    </div>
  );
}

export default App;
