import { useState } from 'react'

function AddTask({ onAdd }) {
  const [taskName, setTaskName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const name = taskName.trim()
    if (!name) return

    onAdd(name)
    setTaskName('')
  }

  return (
    <form className="d-flex gap-2 mb-4" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="task-name">
        Task name
      </label>
      <input
        id="task-name"
        className="form-control"
        type="text"
        placeholder="Enter a task"
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
      />
      <button className="btn btn-primary" type="submit">
        Add
      </button>
    </form>
  )
}

export default AddTask
