import React, { useState, useEffect } from "react";
import { db } from "../config/firebase.js";
import '../App.css'
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

const Items = () => {
  const [notes, setnotes] = useState([]);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [editId, setEditId] = useState(null);
  const [copiedId, setCopiedId] = useState(null); 

  const notesCollection = collection(db, "data");

  const getNotes = async () => {
    try {
      const notesdata = await getDocs(notesCollection);
      const noteslist = notesdata.docs.map((m) => ({
        id: m.id,
        ...m.data(),
      }));
      setnotes(noteslist);
    } catch (error) {
      console.log(`Error Is : ${error}`);
    }
  };

  useEffect(() => {
    getNotes();
  
  }, []);

  const addNote = async () => {
    if (title.trim() === "" || details.trim() === "") {
      alert("Please fill both fields");
      return;
    }
    await addDoc(notesCollection, { Title: title, Details: details });
    setTitle("");
    setDetails("");
    getNotes();
  };

  const deleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    await deleteDoc(doc(db, "data", id));
    getNotes();
  };

  const startEdit = (note) => {
    setEditId(note.id);
    setTitle(note.Title || "");
    setDetails(note.Details || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveEdit = async () => {
    if (editId) {
      const noteRef = doc(db, "data", editId);
      await updateDoc(noteRef, { Title: title, Details: details });
      setEditId(null);
      setTitle("");
      setDetails("");
      getNotes();
    }
  };

  const copyText = async (text, id) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <div className="notes-container">
      <div className="note-form">
        <input
          type="text"
          placeholder="Title (short)"
          value={title}
          maxLength={120}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Details (can be long — card will scroll)"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <div className="form-actions">
          {editId ? (
            <>
              <button className="btn save" onClick={saveEdit}>Save Changes</button>
              <button
                className="btn cancel"
                onClick={() => { setEditId(null); setTitle(""); setDetails(""); }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button className="btn add" onClick={addNote}>Add Note</button>
          )}
        </div>
      </div>

      <div className="notes-list">
        {notes.length === 0 && <p className="empty">No notes yet — add one above.</p>}
        {notes.map((note) => (
          <div className="note-card" key={note.id}>
            <h2 className="note-title" title={note.Title}>{note.Title}</h2>

            <div className="note-details">
              <p>{note.Details}</p>
            </div>

            <div className="note-actions">
              <div className="left-actions">
                <button className="btn small edit" onClick={() => startEdit(note)}>Edit</button>
                <button className="btn small del" onClick={() => deleteNote(note.id)}>Delete</button>
              </div>

              <div className="right-actions">
                <button
                  className="copy-btn"
                  aria-label="Copy details"
                  onClick={() => copyText(note.Details || "", note.id)}
                >
                  📋
                </button>
                {copiedId === note.id && <span className="copied">Copied!</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Items;
