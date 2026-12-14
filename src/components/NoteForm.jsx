import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";

// Used for both "add" and "edit": pass initial values + onSubmit (+ onCancel when editing).
export default function NoteForm({ initial = { title: "", content: "" }, onSubmit, onCancel, submitLabel = "Add note" }) {
  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return setError("Give your note a title.");
    if (t.length > 120) return setError("Title must be 120 characters or fewer.");
    if (content.length > 5000) return setError("Note text must be 5,000 characters or fewer.");
    setSaving(true);
    setError("");
    try {
      await onSubmit({ title: t, content: content.trim() });
      if (!onCancel) { setTitle(""); setContent(""); } // clear only the "add" form
    } catch {
      setError("Could not save the note. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && <Alert variant="destructive">{error}</Alert>}
      <div>
        <label htmlFor="note-title" className="mb-1 block text-sm font-medium">Title</label>
        <Input id="note-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="e.g. Week 13 lecture summary" />
      </div>
      <div>
        <label htmlFor="note-content" className="mb-1 block text-sm font-medium">Note</label>
        <Textarea id="note-content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your note here" />
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={saving}>{saving ? "Saving…" : submitLabel}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
