// Firebase cloud sync (Auth + Firestore) — optional and local-first.
// If the VITE_FIREBASE_* env vars are missing, `firebaseConfigured` is false
// and the app runs exactly as a local-only tracker (localStorage).
// The SDK is loaded lazily (dynamic import) only when configured, so the
// local-only build stays light on low-end phones / limited data.
// The web apiKey is NOT a secret: security comes from Firestore security
// rules (only the owner can read/write users/{uid}) + authorised domains.
//
// DATA SAFETY — shared Firebase project with MERN Quest:
// MERN Quest stores its progress in users/{uid}.progress (+ updatedAt).
// Spring Boot Quest MUST NEVER touch those fields. It stores its own
// progress in the SAME document under separate fields:
//   users/{uid}.springProgress (+ springUpdatedAt)
// Every write uses setDoc(..., { merge: true }) so the MERN fields are
// preserved untouched, and every read only looks at the spring* fields.
// The existing owner-only rule on /users/{uid} already covers this.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const firebaseConfigured = Boolean(config.apiKey && config.projectId && config.appId)

let sdkPromise = null
function loadSdk() {
  if (!sdkPromise) {
    sdkPromise = (async () => {
      const [{ initializeApp }, authMod, fsMod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ])
      const app = initializeApp(config)
      return { authMod, fsMod, auth: authMod.getAuth(app), db: fsMod.getFirestore(app) }
    })()
  }
  return sdkPromise
}

export function subscribeAuth(callback) {
  if (!firebaseConfigured) return () => {}
  let unsub = null
  let cancelled = false
  loadSdk().then(({ authMod, auth }) => {
    if (!cancelled) unsub = authMod.onAuthStateChanged(auth, callback)
  }).catch(() => callback(null))
  return () => { cancelled = true; if (unsub) unsub() }
}

export async function signInWithGoogle() {
  const { authMod, auth } = await loadSdk()
  const result = await authMod.signInWithPopup(auth, new authMod.GoogleAuthProvider())
  return result.user
}

export async function signOutUser() {
  if (!firebaseConfigured) return
  const { authMod, auth } = await loadSdk()
  await authMod.signOut(auth)
}

// One document per user, shared with MERN Quest:
// users/{uid} = { progress, updatedAt,            <- MERN Quest (never touched here)
//                 springProgress, springUpdatedAt } <- Spring Boot Quest
export async function loadCloudProgress(uid) {
  const { fsMod, db } = await loadSdk()
  const snap = await fsMod.getDoc(fsMod.doc(db, 'users', uid))
  if (!snap.exists()) return null
  const data = snap.data()
  return {
    progress: data.springProgress || null,
    updatedAtMs: data.springUpdatedAt?.toMillis ? data.springUpdatedAt.toMillis() : 0,
  }
}

export async function saveCloudProgress(uid, progress) {
  const { fsMod, db } = await loadSdk()
  // merge: true — only springProgress/springUpdatedAt are written;
  // MERN Quest's progress/updatedAt in the same document are preserved.
  await fsMod.setDoc(
    fsMod.doc(db, 'users', uid),
    { springProgress: progress, springUpdatedAt: fsMod.serverTimestamp() },
    { merge: true },
  )
}

export function listenCloudProgress(uid, callback, onError) {
  let unsub = null
  let cancelled = false
  loadSdk().then(({ fsMod, db }) => {
    if (cancelled) return
    unsub = fsMod.onSnapshot(
      fsMod.doc(db, 'users', uid),
      (snap) => {
        if (!snap.exists()) { callback(null); return }
        const data = snap.data()
        callback({
          progress: data.springProgress || null,
          updatedAtMs: data.springUpdatedAt?.toMillis ? data.springUpdatedAt.toMillis() : 0,
          pending: snap.metadata.hasPendingWrites,
        })
      },
      onError,
    )
  }).catch(onError)
  return () => { cancelled = true; if (unsub) unsub() }
}
