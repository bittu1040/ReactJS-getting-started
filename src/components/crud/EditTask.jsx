import { useState } from 'react'

function EditTask({ task, onSave, onCancel }) {
  const [taskName, setTaskName] = useState(task.name)

  function handleSubmit(event) {
    event.preventDefault()

    const name = taskName.trim()
    if (!name) return

    if (name === task.name) {
      onCancel()
      return
    }

    onSave(name)
  }

  const normalizedName = taskName.trim()
  const isUnchanged = normalizedName === task.name
  const isEmpty = normalizedName.length === 0

  return (
    <form className="d-flex gap-2 flex-grow-1" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor={`edit-task-${task.id}`}>
        Edit task
      </label>
      <input
        id={`edit-task-${task.id}`}
        className="form-control"
        type="text"
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
        autoFocus
      />
      <button
        className="btn btn-primary btn-sm"
        type="submit"
        disabled={isEmpty || isUnchanged}
      >
        Save
      </button>
      <button
        className="btn btn-secondary btn-sm"
        type="button"
        onClick={onCancel}
      >
        Cancel
      </button>
    </form>
  )
}

export default EditTask
