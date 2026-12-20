import { useState } from 'react'
import AddTask from './AddTask'
import ListTask from './ListTask'


function CrudUI() {
    const [tasks, setTasks] = useState([])
    const [editingTask, setEditingTask] = useState(null)

    function handleAdd(name) {
        setTasks((currentTasks) => [
            ...currentTasks,
            { id: Date.now(), name },
        ])

        console.log('Task added:', name);
        console.log('Total tasks:', [...tasks, { id: Date.now(), name }]);
    }

    function handleSaveEdit(name) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === editingTask.id ? { ...task, name } : task,
            ),
        )
        setEditingTask(null)
    }

    function handleDelete(id) {
        setTasks((currentTasks) =>
            currentTasks.filter((task) => task.id !== id),
        )
        setEditingTask((currentTask) =>
            currentTask && currentTask.id === id ? null : currentTask,
        )
    }

    return (
        <main id="home" className="main-content">
            <section className="container py-5">
                <h1 className="mb-4">Simple Task List</h1>

                <AddTask onAdd={handleAdd} />

                <ListTask
                    tasks={tasks}
                    editingTask={editingTask}
                    onEdit={setEditingTask}
                    onSave={handleSaveEdit}
                    onCancelEdit={() => setEditingTask(null)}
                    onDelete={handleDelete}
                />
            </section>
        </main>
    )
}


export default CrudUI