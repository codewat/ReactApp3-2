// src/hooks/useTasks.js
import { useState, useEffect, useCallback } from 'react'
import * as api from '../api/tasks'

export function useTasks() {
  const [tasks,   setTasks]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setTasks(await api.getTasks())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const addTask = async (body) => {
    const task = await api.createTask(body)
    setTasks(prev => [task, ...prev])
  }

  const toggleTask = async (task) => {
    // Optimistic update
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t))
    try {
      await api.toggleTask(task)
    } catch (e) {
      // Revert on failure
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, completed: task.completed } : t))
    }
  }

  const removeTask = async (id) => {
    await api.deleteTask(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return { tasks, loading, error, addTask, toggleTask, removeTask, reload: load }
}
