
import { useState } from 'react'

function Upcoming({ tasks }) {

  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString('en-CA')
  )

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const today = new Date().toLocaleDateString('en-CA')

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const startingDay = (firstDay + 6) % 7

  const calendarDays = [
    ...Array(startingDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ]

  const formatDate = (day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  const changeMonth = (amount) => {
    setCurrentDate(new Date(year, month + amount, 1))
  }

  const selectedTasks = tasks.filter(
    task => task.dueDate === selectedDate
  )

  const monthName = currentDate.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric'
  })

  return (
    <section className="tasks-section">

      <div className="section-header">
        <h2>Upcoming Tasks</h2>
        <p>Plan your days and stay on schedule.</p>
      </div>

      <div className="calendar-container">

        {/* Calendar Header */}

        <div className="calendar-header">

          <h3>{monthName}</h3>

          <div className="calendar-navigation">

            <button
              type="button"
              onClick={() => changeMonth(-1)}
            >
              ❮
            </button>

            <button
              type="button"
              onClick={() => setCurrentDate(new Date())}
            >
              Today
            </button>

            <button
              type="button"
              onClick={() => changeMonth(1)}
            >
              ❯
            </button>

          </div>

        </div>

        {/* Week Days */}

        <div className="calendar-grid">

          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
            <div className="calendar-weekday" key={day}>
              {day}
            </div>
          ))}

          {/* Calendar Dates */}

          {calendarDays.map((day, index) => {

            if (day === null) {
              return <div className="calendar-day empty" key={index}></div>
            }

            const date = formatDate(day)

            const hasTasks = tasks.some(
              task => task.dueDate === date
            )

            const isToday = date === today
            const isSelected = date === selectedDate

            return (
              <button
                type="button"
                key={date}
                className={`calendar-day
                  ${isToday ? 'today' : ''}
                  ${isSelected ? 'selected-day' : ''}
                `}
                onClick={() => setSelectedDate(date)}
              >

                <span>{day}</span>

                {hasTasks && <span className="calendar-dot"></span>}

              </button>
            )
          })}

        </div>

      </div>

      {/* Selected Date Tasks */}

      <div className="calendar-task-section">

        <h3>
          Tasks for {new Date(
            `${selectedDate}T00:00:00`
          ).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </h3>

        <div className="task-list">

          {selectedTasks.map(task => {

            const isOverdue =
              task.dueDate < today && !task.completed

            return (
              <div className="task-item" key={task.id}>

                <div className="task-info">

                  <div>
                    <h3 className={task.completed ? 'completed' : ''}>
                      {task.title}
                    </h3>

                    <span>{task.category}</span>
                  </div>

                </div>

                <div className="task-actions">

                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>

                  {isOverdue && (
                    <span className="overdue-label">
                      Overdue
                    </span>
                  )}

                  {task.completed && (
                    <span className="completed-label">
                      Completed
                    </span>
                  )}

                </div>

              </div>
            )
          })}

          {selectedTasks.length === 0 && (
            <p className="empty-message">
              No tasks scheduled for this date.
            </p>
          )}

        </div>

      </div>

    </section>
  )
}

export default Upcoming
