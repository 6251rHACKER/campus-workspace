import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error, addNote, updateNote, removeNote } = useNotes(user.uid);

  return (
    <>
      <PageHeading title="My Notes" description="Add, edit and remove your personal notes. Only you can see them." />
      {error && <Alert variant="destructive" className="mb-4">{error}</Alert>}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card className="h-fit">
          <CardHeader><CardTitle>New note</CardTitle></CardHeader>
          <CardContent><NoteForm onSubmit={addNote} /></CardContent>
        </Card>

        <section aria-label="Your notes" className="space-y-4">
          {loading && <p className="text-muted-foreground">Loading notes…</p>}
          {!loading && notes.length === 0 && !error && (
            <Alert>No notes yet. Use the form to write your first one.</Alert>
          )}
          {notes.map((n) => (
            <NoteItem key={n.id} note={n} onUpdate={updateNote} onDelete={removeNote} />
          ))}
        </section>
      </div>
    </>
  );
}
