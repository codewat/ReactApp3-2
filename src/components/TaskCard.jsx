// src/components/TaskCard.jsx
import { useState } from 'react'

export default function TaskCard({ task, onToggle, onDelete }) {
  const [deleting,  setDeleting]  = useState(false)
  const [toggling,  setToggling]  = useState(false)

  const handleToggle = async () => {
    setToggling(true)
    try { await onToggle(task) } finally { setToggling(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await onDelete(task.id) } catch { setDeleting(false) }
  }

  const date = new Date(task.created_at).toLocaleDateString('en-CA', {
    month: 'short', day: 'numeric',
  })

  return (
    <div className={`task-card priority-border-${task.priority} ${task.completed == 1 ? 'completed' : ''} ${deleting ? 'deleting' : ''}`}>
      <div className="task-left">
        <button
          className={`check-btn ${task.completed == 1 ? 'checked' : ''}`}
          onClick={handleToggle}
          disabled={toggling}
          aria-label="Toggle complete"
        >
          {task.completed == 1 && (
            <svg viewBox="0 0 12 10" fill="none">
              <polyline points="1,5 4.5,9 11,1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>
      </div>

      <div className="task-body">
        <p className="task-title">{task.title}</p>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <span className={`badge priority-${task.priority}`}>{task.priority}</span>
          <span className="task-date">{date}</span>
        </div>
      </div>

      <button className="delete-btn" onClick={handleDelete} disabled={deleting} aria-label="Delete task">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14H6L5 6"/>
          <path d="M10 11v6M14 11v6"/>
          <path d="M9 6V4h6v2"/>
        </svg>
      </button>
    </div>
  )
}
