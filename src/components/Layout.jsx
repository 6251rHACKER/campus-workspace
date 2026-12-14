import { Link, NavLink, Outlet } from "react-router-dom";
import { BookOpen, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }) =>
  cn(
    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
    isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
  );

export default function Layout() {
  const { user, isAllowed, signOut } = useAuth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-card">
        <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <Link to="/" className="mr-2 flex items-center gap-2 font-serif text-lg font-semibold">
            <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            Campus Workspace
          </Link>

          <div className="flex flex-1 flex-wrap items-center gap-1">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            {isAllowed && (
              <>
                <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
                <NavLink to="/notes" className={linkClass}>My Notes</NavLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isAllowed ? (
              <>
                <span className="max-w-[200px] truncate text-sm text-muted-foreground" title={user.email}>{user.email}</span>
                <Button variant="outline" size="sm" onClick={signOut}>
                  <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
                </Button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>Sign in</NavLink>
                <NavLink to="/register" className={linkClass}>Register</NavLink>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-12">
        <Outlet />
      </main>

      <footer className="border-t py-5 text-center text-sm text-muted-foreground">
        CSE-2340 Software Development I · International Islamic University Chittagong
      </footer>
    </div>
  );
}
