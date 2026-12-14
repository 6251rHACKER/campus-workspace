import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { EMAIL_DOMAIN_MESSAGE, friendlyAuthError, isInstitutionalEmail } from "@/lib/utils";

function VerifyPanel() {
  const { user, resendVerification, refreshVerification, signOut } = useAuth();
  const [msg, setMsg] = useState({ type: "success", text: `A verification link was sent to ${user.email}. Open it, then press the button below.` });
  const [busy, setBusy] = useState(false);

  const run = async (fn, okText) => {
    setBusy(true);
    try {
      const result = await fn();
      setMsg(result === false
        ? { type: "destructive", text: "Your email is not verified yet. Click the link in your inbox (check spam), then try again." }
        : { type: "success", text: okText });
    } catch (e) {
      setMsg({ type: "destructive", text: friendlyAuthError(e) });
    }
    setBusy(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verify your email</CardTitle>
        <CardDescription>Your workspace opens after your institutional email is verified.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Alert variant={msg.type}>{msg.text}</Alert>
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy} onClick={() => run(refreshVerification, "Email verified.")}>I have verified my email</Button>
          <Button disabled={busy} variant="outline" onClick={() => run(resendVerification, "Verification email sent again.")}>Resend email</Button>
          <Button variant="ghost" onClick={signOut}>Sign out</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Login() {
  const { user, loading, isAllowed, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (loading) return <p className="py-20 text-center text-muted-foreground">Loading…</p>;
  if (isAllowed) return <Navigate to={location.state?.from || "/dashboard"} replace />;

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!isInstitutionalEmail(email)) return setError(EMAIL_DOMAIN_MESSAGE);
    setBusy(true);
    try {
      await login(email, password); // unverified users stay on this page and see the verify panel
    } catch (err) {
      setError(err.custom ? err.message : friendlyAuthError(err));
    }
    setBusy(false);
  }

  async function google() {
    setError("");
    try {
      await loginWithGoogle();
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.custom ? err.message : friendlyAuthError(err));
    }
  }

  return (
    <div className="mx-auto max-w-md">
      {user && !user.emailVerified ? (
        <VerifyPanel />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Sign in</CardTitle>
            <CardDescription>Use your institutional @ac.bd email address.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4" noValidate>
              {location.state?.from && <Alert>Sign in to open that page.</Alert>}
              {error && <Alert variant="destructive">{error}</Alert>}
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
                <Input id="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
                <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
              <Button type="button" variant="outline" className="w-full" onClick={google}>Continue with Google</Button>
            </form>
            <p className="mt-4 text-sm text-muted-foreground">
              New here? <Link to="/register" className="font-medium text-primary underline underline-offset-2">Create an account</Link>
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
