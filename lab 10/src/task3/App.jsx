import { useState, useEffect, useMemo } from 'react'
import TaskInput from './TaskInput.jsx'
import FilterControls from './FilterControls.jsx'
import TaskList from './TaskList.jsx'
import './task3.css'

const INITIAL_TASKS = [
  { id: 1, text: 'Read React documentation', isCompleted: false },
  { id: 2, text: 'Build a small project', isCompleted: true },
  { id: 3, text: 'Write lab report', isCompleted: false },
]

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = window.setTimeout(() => {
      setTasks(INITIAL_TASKS)
      setLoading(false)
    }, 1000)
    return () => window.clearTimeout(id)
  }, [])

  const handleAddTask = (text) => {
    setTasks((prev) => [...prev, { id: Date.now(), text, isCompleted: false }])
  }

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)),
    )
  }

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.isCompleted)
    if (filter === 'completed') return tasks.filter((t) => t.isCompleted)
    return tasks
  }, [tasks, filter])

  if (loading) {
    return <p>Loading tasks...</p>
  }

  return (
    <div className="task3">
      <h2>Personal Task Manager</h2>
      <TaskInput onAddTask={handleAddTask} />
      <FilterControls currentFilter={filter} onFilterChange={setFilter} />
      <TaskList tasks={visibleTasks} onToggleTask={handleToggleTask} onDeleteTask={handleDeleteTask} />
    </div>
  )
}

export default App
