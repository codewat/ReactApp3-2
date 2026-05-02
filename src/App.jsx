// src/App.jsx
import { useTasks } from './hooks/useTasks'
import AddTaskForm from './components/AddTaskForm'
import TaskList from './components/TaskList'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  const { tasks, loading, error, addTask, toggleTask, removeTask } = useTasks()

  const done  = tasks.filter(t => t.completed == 1).length
  const total = tasks.length

  return (
    <div className="app">
      {/* ── background grid ── */}
      <div className="bg-grid" aria-hidden />

      {/* ── header ── */}
      <header className="header">
        <div className="header-inner">
          <div className="wordmark">
            <span className="wordmark-accent">◆</span>
            <span className="wordmark-text">TASKLOG</span>
          </div>
          {total > 0 && (
            <div className="progress-wrap">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(done / total) * 100}%` }} />
              </div>
              <span className="progress-label">{done}/{total} done</span>
            </div>
          )}
        </div>
      </header>

      {/* ── main ── */}
      <main className="main">
        <div className="container">

          {/* hero line */}
          <div className="hero">
            <h1 className="hero-title">YOUR<br/>TASKS.</h1>
            <p className="hero-sub">Track, complete, move forward.</p>
          </div>

          <AddTaskForm onAdd={addTask} />

          {loading && (
            <div className="state-msg">
              <span className="spinner" />
              Loading tasks…
            </div>
          )}

          {error && (
            <div className="state-msg error">
              ⚠ {error}
            </div>
          )}

          {!loading && !error && (
            <TaskList tasks={tasks} onToggle={toggleTask} onDelete={removeTask} />
          )}
        </div>
      </main>
    </div>
  )
}
