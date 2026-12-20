import EditTask from './EditTask'

function ListTask({
  tasks,
  editingTask,
  onEdit,
  onSave,
  onCancelEdit,
  onDelete,
}) {
  if (tasks.length === 0) {
    return <p className="text-secondary">No tasks yet. Add one above.</p>
  }

  return (
    <ul className="list-group">
      {tasks.map((task) => (
        <li
          className="list-group-item d-flex justify-content-between align-items-center gap-3"
          key={task.id}
        >
          {editingTask?.id === task.id ? (
            <EditTask
              key={task.id}
              task={task}
              onSave={onSave}
              onCancel={onCancelEdit}
            />
          ) : (
            <>
              <span>{task.name}</span>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-primary btn-sm"
                  type="button"
                  onClick={() => onEdit(task)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  type="button"
                  onClick={() => onDelete(task.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}

export default ListTask
