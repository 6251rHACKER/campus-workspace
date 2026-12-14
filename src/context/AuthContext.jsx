import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as fbSignOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { EMAIL_DOMAIN_MESSAGE, isInstitutionalEmail } from "@/lib/utils";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until Firebase restores the session (keeps refresh from signing users out)
  const [, bump] = useState(0);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      // Safety net: never keep a non-institutional session alive.
      if (u && !isInstitutionalEmail(u.email || "")) {
        await fbSignOut(auth);
        setUser(null);
      } else {
        setUser(u);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const domainError = () => Object.assign(new Error(EMAIL_DOMAIN_MESSAGE), { custom: true });

  const register = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) throw domainError();
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(cred.user);
    return cred.user;
  }, []);

  const login = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) throw domainError();
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return cred.user;
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const cred = await signInWithPopup(auth, new GoogleAuthProvider());
    if (!isInstitutionalEmail(cred.user.email || "") || !cred.user.emailVerified) {
      await fbSignOut(auth);
      throw domainError();
    }
    return cred.user;
  }, []);

  const resendVerification = useCallback(async () => {
    if (auth.currentUser) await sendEmailVerification(auth.currentUser);
  }, []);

  // After the user clicks the link in their inbox: reload the profile and refresh the ID token
  // so Firestore rules see email_verified == true.
  const refreshVerification = useCallback(async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    setUser(auth.currentUser);
    bump((n) => n + 1);
    return auth.currentUser.emailVerified;
  }, []);

  const signOut = useCallback(() => fbSignOut(auth), []);

  const value = useMemo(() => {
    const isAllowed = Boolean(user && user.emailVerified && isInstitutionalEmail(user.email || ""));
    return { user, loading, isAllowed, register, login, loginWithGoogle, resendVerification, refreshVerification, signOut };
  }, [user, loading, register, login, loginWithGoogle, resendVerification, refreshVerification, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
