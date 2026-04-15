import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDocs, collection } from "firebase/firestore";

// REGISTER WORKER
export const registerWorker = async (data) => {
  try {
    const { name, email, password, phone, skills, location } = data;

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    await setDoc(doc(db, "workers", user.uid), {
      name,
      email,
      phone,
      skills,
      location,
      role: "worker",
      createdAt: new Date()
    });

    alert("Worker Registered Successfully ✅");
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};

// GET ALL WORKERS (ADMIN)
export const getWorkers = async () => {
  const snapshot = await getDocs(collection(db, "workers"));
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};