import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { EMAIL_DOMAIN_MESSAGE, friendlyAuthError, isInstitutionalEmail } from "@/lib/utils";

export default function Register() {
  const { isAllowed, register } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isAllowed) return <Navigate to="/dashboard" replace />;

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!isInstitutionalEmail(email)) return setError(EMAIL_DOMAIN_MESSAGE);
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    try {
      await register(email, password); // creates the account and sends the verification email
      navigate("/login"); // Login shows the "verify your email" panel for unverified users
    } catch (err) {
      setError(err.custom ? err.message : friendlyAuthError(err));
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create your account</CardTitle>
          <CardDescription>We will email a verification link to your @ac.bd address.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4" noValidate>
            {error && <Alert variant="destructive">{error}</Alert>}
            <div>
              <label htmlFor="reg-email" className="mb-1 block text-sm font-medium">Institutional email</label>
              <Input id="reg-email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="reg-password" className="mb-1 block text-sm font-medium">Password</label>
              <Input id="reg-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="reg-confirm" className="mb-1 block text-sm font-medium">Confirm password</label>
              <Input id="reg-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
          </form>
          <p className="mt-4 text-sm text-muted-foreground">
            Already registered? <Link to="/login" className="font-medium text-primary underline underline-offset-2">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
