// src/components/TaskList.jsx
import { useState } from 'react'
import TaskCard from './TaskCard'

const FILTERS = ['all', 'active', 'completed']

export default function TaskList({ tasks, onToggle, onDelete }) {
  const [filter, setFilter] = useState('all')

  const visible = tasks.filter(t => {
    if (filter === 'active')    return t.completed == 0
    if (filter === 'completed') return t.completed == 1
    return true
  })

  const counts = {
    all:       tasks.length,
    active:    tasks.filter(t => t.completed == 0).length,
    completed: tasks.filter(t => t.completed == 1).length,
  }

  return (
    <div className="task-list-section">
      <div className="filter-tabs">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.toUpperCase()}
            <span className="tab-count">{counts[f]}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">◎</span>
          <p>No {filter === 'all' ? '' : filter} tasks</p>
        </div>
      ) : (
        <div className="task-cards">
          {visible.map(task => (
            <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
