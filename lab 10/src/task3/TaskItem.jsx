function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task3-item">
      <input
        type="checkbox"
        checked={task.isCompleted}
        onChange={() => onToggle(task.id)}
        aria-label={`Toggle ${task.text}`}
      />
      <span className={task.isCompleted ? 'task3-text task3-text--done' : 'task3-text'}>{task.text}</span>
      <button type="button" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  )
}

export default TaskItem
