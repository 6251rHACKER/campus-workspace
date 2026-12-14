import { Link } from "react-router-dom";
import { Clock, StickyNote } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const latest = notes[0];

  return (
    <>
      <PageHeading title={`Welcome, ${user.email.split("@")[0]}`} description="Here is a quick look at your notes.">
        <Button asChild><Link to="/notes">Go to My Notes</Link></Button>
      </PageHeading>

      {error && <Alert variant="destructive" className="mb-4">{error}</Alert>}

      <div className="grid gap-4 sm:grid-cols-2">
        <SummaryCard icon={StickyNote} label="Total notes" value={loading ? "…" : notes.length} hint={notes.length === 0 && !loading ? "You have not written any notes yet." : "Saved to your account"} />
        <SummaryCard icon={Clock} label="Latest note" value={loading ? "…" : latest?.title || "None yet"} hint={latest?.createdAt?.toDate ? latest.createdAt.toDate().toLocaleDateString([], { dateStyle: "medium" }) : undefined} />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent notes</CardTitle>
          <CardDescription>Your three newest notes.</CardDescription>
        </CardHeader>
        <CardContent>
          {notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nothing here yet. <Link to="/notes" className="font-medium text-primary underline underline-offset-2">Write your first note.</Link></p>
          ) : (
            <ul className="divide-y">
              {notes.slice(0, 3).map((n) => (
                <li key={n.id} className="py-3">
                  <p className="font-medium">{n.title}</p>
                  <p className="line-clamp-1 text-sm text-muted-foreground">{n.content || "No text."}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </>
  );
}
