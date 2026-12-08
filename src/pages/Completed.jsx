
import { useState } from 'react'
import TaskItem from '../components/TaskItem'
import ConfirmModal from '../components/ConfirmModal'

function Completed({ tasks, setTasks, showToast }) {

  const [deleteId, setDeleteId] = useState(null)

  const completedTasks = tasks.filter(task => task.completed)

  const toggleTask = (id) => {

    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))

    showToast('Task moved back to pending.')
  }

  const confirmDelete = () => {

    setTasks(tasks.filter(task => task.id !== deleteId))

    setDeleteId(null)

    showToast('Task deleted successfully!')
  }

  return (
    <section className="tasks-section">

      <div className="section-header">
        <h2>Completed Tasks</h2>
        <p>Look at everything you've accomplished.</p>
      </div>

      <div className="task-list">

        {completedTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={() => setDeleteId(task.id)}
          />
        ))}

        {completedTasks.length === 0 && (
          <p className="empty-message">
            No completed tasks yet.
          </p>
        )}

      </div>

      {deleteId !== null && (
        <ConfirmModal
          message="Are you sure you want to permanently delete this completed task?"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

    </section>
  )
}

export default Completed
