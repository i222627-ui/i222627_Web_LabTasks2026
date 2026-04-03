import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  if (!tasks.length) {
    return <p className="task3-empty">No tasks found.</p>
  }
  return (
    <ul className="task3-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} onDelete={onDeleteTask} />
      ))}
    </ul>
  )
}

export default TaskList
