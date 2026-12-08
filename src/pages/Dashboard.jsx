function Dashboard({ tasks }) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter(
    task => task.completed
  ).length
  const pendingTasks = totalTasks - completedTasks
  const completionRate = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100)
  const categories = ['Study', 'Personal', 'Work']
  return (
    <>
      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-content">
          <p className="welcome-label">WELCOME BACK 👋</p>
          <h2>Let's make today productive.</h2>
          <p>Focus on what matters. Do the next thing.</p>
        </div>
        <div className="welcome-effects">
          <span className="glow-orb orb-one"></span>
          <span className="glow-orb orb-two"></span>
          <span className="floating-star star-one">✦</span>
          <span className="floating-star star-two">✧</span>
          <span className="floating-star star-three">✦</span>
          <span className="floating-star star-four">✧</span>
          <span className="floating-star star-five">·</span>
        </div>
        <div className="welcome-icon">✦</div>
      </section>

      {/* Statistics */}
      <section className="stats-grid">
        <div className="stat-card">
          <p>Total Tasks</p>
          <h2>{totalTasks}</h2>
          <span>All your tasks</span>
        </div>
        <div className="stat-card">
          <p>Pending Tasks</p>
          <h2>{pendingTasks}</h2>
          <span>Waiting to be done</span>
        </div>

        <div className="stat-card">
          <p>Completed</p>
          <h2>{completedTasks}</h2>
          <span>Tasks finished</span>
        </div>
      </section>

      {/* Productivity Progress */}

      <section className="analytics-section">
        <div className="analytics-header">
          <div>
            <h2>Productivity Overview</h2>
            <p>Track your progress and stay motivated.</p>
          </div>
          <span className="progress-percentage">
            {completionRate}%
          </span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        <p className="progress-caption">
          {completedTasks} out of {totalTasks} tasks completed
        </p>
      </section>
      {/* Category Overview */}
      <section className="category-overview">
        <h2>Tasks by Category</h2>
        <div className="category-grid">
          {categories.map(category => {
            const count = tasks.filter(
              task => task.category === category
            ).length
            return (
              <div className="category-card" key={category}>
                <h3>{category}</h3>
                <p>{count}</p>
                <span>
                  {count === 1 ? 'Task' : 'Tasks'}
                </span>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
export default Dashboard
