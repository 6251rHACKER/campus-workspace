# Campus Workspace

React SPA with Firebase Authentication and Firestore for CSE-2340 Mini Project 5-6 (International Islamic University Chittagong). It extends the earlier Secure Login Portal and Notes project.

## Features
- Landing page, login, registration, dashboard, My Notes, and a not-found page (React Router).
- Shared layout with active-page navigation, the signed-in email, and sign out.
- Email/password registration and login restricted to `@ac.bd` (including subdomains such as `student@iiuc.ac.bd`).
- Email verification is compulsory; unverified users cannot open `/dashboard` or `/notes`.
- Optional Google sign-in with the same domain and verified-email checks.
- Session persists across refresh (`onAuthStateChanged`); protected routes redirect to `/login`.
- Notes CRUD in a single Firestore collection `notes` (`title`, `content`, `userId`, `createdAt`); each user sees only their own notes.
- ShadCN/ui-style components: Button, Card, Input/Textarea, Alert. Responsive, Tailwind CSS.

## Installation
```bash
npm install
cp .env.example .env     # then fill in your Firebase values
npm run dev              # http://localhost:5173
npm run build            # production build in dist/
```

## Environment variables
Copy `.env.example` to `.env` and fill in the values from Firebase console > Project settings > Your apps > Web app. Never commit `.env` (it is in `.gitignore`). On your host (Vercel/Netlify), add the same `VITE_FIREBASE_*` variables in the project settings.

## Firebase configuration
1. Create a Firebase project and add a Web app.
2. Authentication > Sign-in method: enable **Email/Password** (and **Google** if you want it).
3. Authentication > Settings > Authorized domains: add your deployed domain.
4. Create a Firestore database (production mode).
5. Publish the rules in `firestore.rules` (Firestore > Rules, or `firebase deploy --only firestore:rules`).

## Firestore rules (summary)
`firestore.rules` allows access to `notes/{id}` only when the user is signed in, `email_verified` is true, the email matches `*@ac.bd` / `*@*.ac.bd`, and the note's `userId` equals `request.auth.uid`. Writes must contain exactly `title`, `content`, `userId`, `createdAt`; `createdAt` must equal the server time on create and cannot change on update. Everything else is denied.

## Deployment
- **Vercel / Netlify:** import the GitHub repo, build command `npm run build`, output `dist`, add env variables. `vercel.json` and `public/_redirects` make routes such as `/notes` work on refresh.
- **Firebase Hosting:** `npm run build && firebase deploy` (`firebase.json` is included).
After deploying, test: register, verify email, login, refresh, note create/edit/delete, sign out, then open `/notes` again (should redirect to login).
