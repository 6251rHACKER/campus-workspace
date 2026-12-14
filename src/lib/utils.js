import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => twMerge(clsx(inputs));

// Accepts name@ac.bd and name@sub.ac.bd (e.g. student@iiuc.ac.bd).
// The same pattern is enforced in firestore.rules.
const INSTITUTIONAL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i;
export const isInstitutionalEmail = (email = "") => INSTITUTIONAL.test(email.trim());

export const EMAIL_DOMAIN_MESSAGE =
  "Use your institutional email address ending in @ac.bd (for example student@iiuc.ac.bd).";

export function friendlyAuthError(error) {
  const map = {
    "auth/email-already-in-use": "An account with this email already exists. Try signing in instead.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/wrong-password": "Email or password is incorrect.",
    "auth/user-not-found": "Email or password is incorrect.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
    "auth/popup-closed-by-user": "The Google sign-in window was closed before finishing.",
    "auth/network-request-failed": "Network problem. Check your connection and try again.",
  };
  return map[error?.code] || "Something went wrong. Please try again.";
}
