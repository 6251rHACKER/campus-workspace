import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-5xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">The page you are looking for does not exist or has moved.</p>
      <Button asChild className="mt-6"><Link to="/">Back to home</Link></Button>
    </div>
  );
}
