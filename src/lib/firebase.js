/* import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, doc, getDoc } from "firebase/firestore";

// ⚠️ Apna khud ka Firebase project banao (console.firebase.google.com)
// Project Settings → General → "Your apps" mein ye config milega
const firebaseConfig = {
  
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function createGift(payload) {
  const docRef = await addDoc(collection(db, "gifts"), {
    ...payload,
    createdAt: Date.now(),
  });
  return { id: docRef.id };
}

export async function fetchGift(id) {
  const snap = await getDoc(doc(db, "gifts", id));
  if (!snap.exists()) throw new Error("Gift not found");
  return { id: snap.id, ...snap.data() };
}

 */

import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, get, set } from "firebase/database";

// ⚠️ Apna khud ka Firebase project banao (console.firebase.google.com)
// Project Settings → General → "Your apps" mein ye config milega
// NOTE: databaseURL zaroor add karna (Realtime Database wala URL) — ye
// Firestore config se ek field zyada hai.
const firebaseConfig = {
  apiKey: "AIzaSyDmgZ4OK2g329toTCSugaxvmilKDU_X7zI",
  authDomain: "whimsical-c95d7.firebaseapp.com",
  projectId: "whimsical-c95d7",
  storageBucket: "whimsical-c95d7.firebasestorage.app",
  messagingSenderId: "257537939249",
  appId: "1:257537939249:web:c6f8af13603c2115b9c210",
  measurementId: "G-Q6RXCY1N3N"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

export async function createGift(payload) {
  const giftsRef = ref(db, "gifts");
  const newGiftRef = push(giftsRef);
  await set(newGiftRef, {
    ...payload,
    createdAt: Date.now(),
  });
  return { id: newGiftRef.key };
}

export async function fetchGift(id) {
  const snap = await get(ref(db, `gifts/${id}`));
  if (!snap.exists()) throw new Error("Gift not found");
  return { id, ...snap.val() };
}