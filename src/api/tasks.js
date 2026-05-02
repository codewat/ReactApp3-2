// src/api/tasks.js
// All CRUD via Firebase Firestore

import { db } from '../firebase'

import {
  collection,
  doc,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'


const COL = 'tasks'
const ref = () => collection(db, COL)

/** Normalize Firestore doc → plain object */
const toTask = (snap) => ({
  id:          snap.id,
  title:       snap.data().title,
  description: snap.data().description ?? '',
  priority:    snap.data().priority    ?? 'medium',
  completed:   snap.data().completed   ?? false,
  created_at:  snap.data().created_at?.toDate?.()?.toISOString() ?? new Date().toISOString(),
})

/** GET all tasks, newest first */
export const getTasks = async () => {
  const q    = query(ref(), orderBy('created_at', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(toTask)
}

/** POST — create a task */
export const createTask = async ({ title, description = '', priority = 'medium' }) => {
  const docRef = await addDoc(ref(), {
    title,
    description,
    priority,
    completed:  false,
    created_at: serverTimestamp(),
  })
  return {
    id: docRef.id,
    title,
    description,
    priority,
    completed:  false,
    created_at: new Date().toISOString(),
  }
}

/** PUT — update a task (partial) */
export const updateTask = async (id, fields) => {
  await updateDoc(doc(db, COL, id), fields)
  return { id, ...fields }
}

/** DELETE a task */
export const deleteTask = async (id) => {
  await deleteDoc(doc(db, COL, id))
  return { success: true, id }
}

/** Toggle completed flag */
export const toggleTask = (task) =>
  updateTask(task.id, { completed: !task.completed })
