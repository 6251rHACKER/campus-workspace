import { useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Single Firestore collection: "notes" { title, content, userId, createdAt }
export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return;
    // Only this user's documents are requested (and the security rules enforce it too).
    const q = query(collection(db, "notes"), where("userId", "==", uid));
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        // Sort newest first on the client (avoids needing a composite index). Pending writes have no timestamp yet.
        list.sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()));
        setNotes(list);
        setLoading(false);
        setError("");
      },
      () => {
        setError("Could not load your notes. Check your connection and that your email is verified.");
        setLoading(false);
      }
    );
  }, [uid]);

  const addNote = ({ title, content }) =>
    addDoc(collection(db, "notes"), { title, content, userId: uid, createdAt: serverTimestamp() });
  const updateNote = (id, { title, content }) => updateDoc(doc(db, "notes", id), { title, content });
  const removeNote = (id) => deleteDoc(doc(db, "notes", id));

  return { notes, loading, error, addNote, updateNote, removeNote };
}
