import { Link } from "react-router-dom";
import { ShieldCheck, NotebookPen, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

const features = [
  { icon: ShieldCheck, title: "Institutional access", text: "Sign in with a verified @ac.bd email address. Nobody else gets in." },
  { icon: NotebookPen, title: "Private notes", text: "Add, edit and delete notes. Only you can read them." },
  { icon: Smartphone, title: "Works anywhere", text: "Use it from a phone between classes or a laptop in the library." },
];

export default function Home() {
  const { isAllowed } = useAuth();
  return (
    <div className="space-y-14">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">A quiet place for your course notes.</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Campus Workspace gives every student a private notebook tied to their institutional email, saved online and ready on any device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {isAllowed ? (
            <Button asChild size="lg"><Link to="/dashboard">Open dashboard</Link></Button>
          ) : (
            <>
              <Button asChild size="lg"><Link to="/login">Sign in</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/register">Create an account</Link></Button>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" aria-label="Features">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="mb-1 h-5 w-5 text-primary" aria-hidden="true" />
              <CardTitle>{title}</CardTitle>
              <CardDescription>{text}</CardDescription>
            </CardHeader>
            <CardContent />
          </Card>
        ))}
      </section>
    </div>
  );
}
