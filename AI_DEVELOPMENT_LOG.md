# AI-Assisted Development Log

> Fill in the bracketed parts yourself after testing. You must be able to explain every part of the code.

**Task understanding:** [Summarise MP5 (SPA, routing, components, ShadCN, deployment) and MP6 (Firebase auth, @ac.bd + verification, protected routes, Firestore `notes`, rules, env variables, deployment) in your own words.]

**AI assistance used:** Claude generated the initial Vite/React project structure, components, Firebase integration and Firestore rules. [Add anything else you used AI for.]

**Implementation decisions:**
- AuthContext tracks `onAuthStateChanged` and a `loading` flag so a refresh does not sign out valid users.
- `ProtectedRoute` requires signed-in + verified + `@ac.bd`.
- Notes are queried with `where("userId","==",uid)` and sorted on the client to avoid a composite index.
- The domain regex is used in the UI and in Firestore rules.

**Testing performed:** [List what you actually tested on the deployed site: registration, verification email, login, refresh, CRUD, sign out, non-@ac.bd email rejected, direct URL to /notes while signed out.]

**One error investigated and fixed:** [Describe a real error you hit, how you diagnosed it, and the fix. Example candidates: "Missing or insufficient permissions" after verifying email (fixed by refreshing the ID token), or 404 on page refresh on the host (fixed with SPA rewrite).]

**Personal reflection:** [What you learned, what was difficult, what you would improve.]
