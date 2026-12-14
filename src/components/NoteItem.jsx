import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import NoteForm from "@/components/NoteForm";

const fmt = (ts) =>
  ts?.toDate ? ts.toDate().toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "Saving…";

export default function NoteItem({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);

  if (editing) {
    return (
      <Card>
        <CardContent className="pt-5">
          <NoteForm
            initial={note}
            submitLabel="Save changes"
            onCancel={() => setEditing(false)}
            onSubmit={async (values) => { await onUpdate(note.id, values); setEditing(false); }}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{note.title}</CardTitle>
        <CardDescription>{fmt(note.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap break-words text-sm">{note.content || <span className="text-muted-foreground">No text.</span>}</p>
      </CardContent>
      <CardFooter>
        {confirming ? (
          <>
            <span className="text-sm text-muted-foreground">Delete this note?</span>
            <Button size="sm" variant="destructive" onClick={() => onDelete(note.id)}>Delete</Button>
            <Button size="sm" variant="outline" onClick={() => setConfirming(false)}>Keep</Button>
          </>
        ) : (
          <>
            <Button size="sm" variant="outline" onClick={() => setEditing(true)}><Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit</Button>
            <Button size="sm" variant="ghost" onClick={() => setConfirming(true)}><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete</Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
