import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [text, setText] = useState('')

  const handleAdd = () => {
    const t = text.trim()
    if (!t) return
    onAddTask(t)
    setText('')
  }

  return (
    <div className="task3-input-row">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        placeholder="New task…"
        aria-label="New task"
      />
      <button type="button" onClick={handleAdd}>
        Add Task
      </button>
    </div>
  )
}

export default TaskInput
