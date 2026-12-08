import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function TaskItem({ task, onToggle, onEdit, onDelete }) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id })

  const today = new Date().toLocaleDateString('en-CA')

  const isOverdue =
    task.dueDate &&
    task.dueDate < today &&
    !task.completed

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-item ${isDragging ? 'dragging' : ''}`}
    >

      <div className="task-info">

        {/* Drag Handle */}

        <button
          type="button"
          className="task-drag-handle"
          {...attributes}
          {...listeners}
          title="Drag to reorder"
        >
          ⠿
        </button>

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <div>
          <h3 className={task.completed ? 'completed' : ''}>
            {task.title}
          </h3>

          <span>{task.category}</span>

          {task.dueDate && (
            <p className={`due-date ${isOverdue ? 'overdue' : ''}`}>
              {isOverdue ? '⚠ Overdue: ' : '📅 Due: '}
              {task.dueDate}
            </p>
          )}

        </div>

      </div>

      <div className="task-actions">

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>

        {!task.completed && (
          <button
            className="edit-btn"
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>

      </div>

    </div>
  )
}

export default TaskItem
