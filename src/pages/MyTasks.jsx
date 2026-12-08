
import { useState, useEffect, useRef } from 'react'

import {
  DndContext,
  closestCenter
} from '@dnd-kit/core'

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove
} from '@dnd-kit/sortable'

import TaskItem from '../components/TaskItem'
import ConfirmModal from '../components/ConfirmModal'

function MyTasks({ tasks, setTasks, showToast, isVerified }) {

  const [newTask, setNewTask] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [category, setCategory] = useState('Personal')
  const [dueDate, setDueDate] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  const [deleteId, setDeleteId] = useState(null)

  const taskInputRef = useRef(null)
  const searchInputRef = useRef(null)

  const resetForm = () => {
    setNewTask('')
    setPriority('Medium')
    setCategory('Personal')
    setDueDate('')
    setEditingId(null)
  }

  // Add or update task
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!isVerified) return

    if (!newTask.trim()) {
      showToast('Please enter a task name.', 'error')
      return
    }

    if (editingId !== null) {

      setTasks(tasks.map(task =>
        task.id === editingId
          ? {
              ...task,
              title: newTask.trim(),
              priority,
              category,
              dueDate
            }
          : task
      ))

      showToast('Task updated successfully!')

    } else {

      setTasks([...tasks, {
        id: Date.now(),
        title: newTask.trim(),
        priority,
        category,
        dueDate,
        completed: false
      }])

      showToast('Task added successfully!')

    }

    resetForm()
  }

  const editTask = (task) => {
    if (!isVerified) return

    setNewTask(task.title)
    setPriority(task.priority)
    setCategory(task.category || 'Personal')
    setDueDate(task.dueDate || '')
    setEditingId(task.id)
  }

  const deleteTask = (id) => {
    if (!isVerified) return
    setDeleteId(id)
  }

  const confirmDelete = () => {

    if (!isVerified) return

    setTasks(tasks.filter(task => task.id !== deleteId))

    if (editingId === deleteId) {
      resetForm()
    }

    setDeleteId(null)
    showToast('Task deleted successfully!')
  }

  const toggleTask = (id) => {

    if (!isVerified) return

    const selectedTask = tasks.find(task => task.id === id)

    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ))

    showToast(
      selectedTask.completed
        ? 'Task marked as pending.'
        : 'Task completed successfully!'
    )
  }

  // Search and filters
  const filteredTasks = tasks.filter(task => {

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesStatus =
      filter === 'All' ||
      (filter === 'Pending' && !task.completed) ||
      (filter === 'Completed' && task.completed)

    const matchesCategory =
      categoryFilter === 'All' ||
      task.category === categoryFilter

    return matchesSearch && matchesStatus && matchesCategory
  })

  // Sorting
  const priorityOrder = {
    High: 1,
    Medium: 2,
    Low: 3
  }

  const sortedTasks = [...filteredTasks]

  if (sortBy !== 'manual') {

    sortedTasks.sort((a, b) => {

      switch (sortBy) {

        case 'oldest':
          return a.id - b.id

        case 'priority-high':
          return priorityOrder[a.priority] - priorityOrder[b.priority]

        case 'priority-low':
          return priorityOrder[b.priority] - priorityOrder[a.priority]

        case 'title':
          return a.title.localeCompare(b.title)

        case 'dueDate':
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return a.dueDate.localeCompare(b.dueDate)

        case 'newest':
        default:
          return b.id - a.id
      }

    })
  }

  // Drag and drop
  const handleDragEnd = (event) => {

    if (!isVerified) return

    const { active, over } = event

    if (!over || active.id === over.id) return

    const oldIndex = sortedTasks.findIndex(
      task => task.id === active.id
    )

    const newIndex = sortedTasks.findIndex(
      task => task.id === over.id
    )

    if (oldIndex === -1 || newIndex === -1) return

    const reorderedTasks = arrayMove(
      sortedTasks,
      oldIndex,
      newIndex
    )

    const reorderedIds = reorderedTasks.map(task => task.id)
    const visibleIds = new Set(reorderedIds)

    const updatedTasks = [
      ...reorderedTasks,
      ...tasks.filter(task => !visibleIds.has(task.id))
    ]

    setTasks(updatedTasks)
  }

  // Keyboard shortcuts
  useEffect(() => {

    const handleKeyDown = (e) => {

      const activeElement = document.activeElement

      const isTyping =
        activeElement.tagName === 'INPUT' ||
        activeElement.tagName === 'TEXTAREA' ||
        activeElement.tagName === 'SELECT' ||
        activeElement.isContentEditable

      if (
        e.key.toLowerCase() === 'n' &&
        !isTyping &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey
      ) {
        if (!isVerified) return

        e.preventDefault()
        taskInputRef.current?.focus()
      }

      if (e.key === '/' && !isTyping) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }

      if (e.key === 'Escape') {
        setSearch('')
        searchInputRef.current?.blur()
      }

      if (
        e.ctrlKey &&
        e.key === 'Enter' &&
        document.activeElement !== searchInputRef.current
      ) {
        if (!isVerified) return

        e.preventDefault()
        taskInputRef.current?.form?.requestSubmit()
      }

    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [isVerified])

  return (

    <section className="tasks-section">

      <div className="section-header">
        <h2>My Tasks</h2>
        <p>Manage everything you need to get done.</p>
      </div>

      {/* Task Form */}

      {isVerified ? (

        <form className="add-task-form" onSubmit={handleSubmit}>

          <input
            ref={taskInputRef}
            type="text"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
          />

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>

          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />

          <button type="submit">
            {editingId !== null ? 'Update Task' : '+ Add Task'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </form>

      ) : (

        <div className="add-task-form">
          <p>Please log in to manage your tasks.</p>
        </div>

      )}

      {/* Search */}

      <div className="search-box">

        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search your tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

      </div>

      {/* Filters */}

      <div className="filter-section">

        <div className="filter-buttons">

          {['All', 'Pending', 'Completed'].map(item => (
            <button
              key={item}
              type="button"
              className={
                filter === item
                  ? 'filter-btn selected'
                  : 'filter-btn'
              }
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}

        </div>

        <select
          className="category-filter"
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
        </select>

        <select
          className="sort-filter"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="manual">Manual Order</option>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="priority-high">Priority: High to Low</option>
          <option value="priority-low">Priority: Low to High</option>
          <option value="title">Title: A to Z</option>
          <option value="dueDate">Due Date: Earliest First</option>
        </select>

      </div>

      {/* Task List */}

      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >

        <SortableContext
          items={sortedTasks.map(task => task.id)}
          strategy={verticalListSortingStrategy}
        >

          <div className="task-list">

            {sortedTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={editTask}
                onDelete={deleteTask}
              />
            ))}

            {sortedTasks.length === 0 && (
              <p className="empty-message">
                {isVerified
                  ? 'No matching tasks found.'
                  : 'No tasks yet. Log in to get started.'}
              </p>
            )}

          </div>

        </SortableContext>

      </DndContext>

      {/* Delete Confirmation */}

      {isVerified && deleteId !== null && (
        <ConfirmModal
          message="Are you sure you want to delete this task? This action cannot be undone."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

    </section>

  )
}

export default MyTasks
