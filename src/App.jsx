
import { useState, useEffect, useCallback } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation
} from 'react-router-dom'

import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'

import { auth, db } from './firebase'

import Sidebar from './components/Sidebar'
import Toast from './components/Toast'

import Dashboard from './pages/Dashboard'
import MyTasks from './pages/MyTasks'
import Upcoming from './pages/Upcoming'
import Completed from './pages/Completed'
import Login from './pages/Login'
import Verified from './pages/Verified'
import AuthAction from './pages/AuthAction'

import './App.css'

function App() {

  const navigate = useNavigate()
  const location = useLocation()

  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  const [tasks, setTasksState] = useState([])

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('donext-theme') || 'dark'
  })

  const [toast, setToast] = useState({
    message: '',
    type: 'success'
  })

  const [showProfile, setShowProfile] = useState(false)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
  }, [])

  const closeToast = useCallback(() => {
    setToast({ message: '', type: 'success' })
  }, [])

  // Save tasks only for verified users
  const setTasks = useCallback((updatedTasks) => {

    if (!user?.emailVerified) return

    const newTasks = typeof updatedTasks === 'function'
      ? updatedTasks(tasks)
      : updatedTasks

    setTasksState(newTasks)

    const taskRef = doc(
      db,
      'users',
      user.uid,
      'tasks',
      'allTasks'
    )

    setDoc(taskRef, {
      items: newTasks
    }).catch((error) => {
      console.error('Task saving error:', error)
      showToast('Could not save tasks to the cloud.', 'error')
    })

  }, [tasks, user, showToast])

  // Firebase authentication and real-time synchronization
  useEffect(() => {

    let unsubscribeTasks = null

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {

      if (unsubscribeTasks) {
        unsubscribeTasks()
        unsubscribeTasks = null
      }

      setAuthLoading(true)
      setUser(currentUser)
      setShowProfile(false)

      if (currentUser?.emailVerified) {

        const taskRef = doc(
          db,
          'users',
          currentUser.uid,
          'tasks',
          'allTasks'
        )

        unsubscribeTasks = onSnapshot(
          taskRef,

          async (snapshot) => {

            if (snapshot.exists()) {

              setTasksState(snapshot.data().items || [])

            } else {

              let initialTasks = []

              try {
                initialTasks = JSON.parse(
                  localStorage.getItem(`donext-tasks-${currentUser.uid}`)
                ) || []
              } catch {
                initialTasks = []
              }

              try {
                await setDoc(taskRef, {
                  items: initialTasks
                })

                setTasksState(initialTasks)

              } catch (error) {
                console.error('Initial task migration error:', error)
                showToast('Unable to load your tasks.', 'error')
              }

            }

            setAuthLoading(false)

          },

          (error) => {
            console.error('Firestore error:', error)
            setTasksState([])
            setAuthLoading(false)
            showToast('Unable to sync tasks.', 'error')
          }
        )

      } else {

        setTasksState([])
        setAuthLoading(false)

      }

    })

    return () => {
      unsubscribeAuth()

      if (unsubscribeTasks) {
        unsubscribeTasks()
      }
    }

  }, [showToast])

  // Save theme
  useEffect(() => {
    localStorage.setItem('donext-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const getInitials = (name) => {
    return name
      ?.trim()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map(word => word[0].toUpperCase())
      .join('') || 'U'
  }

  // Logout
  const handleLogout = async () => {

    try {
      await signOut(auth)
      setShowProfile(false)
      showToast('Logged out successfully!')
      navigate('/')
    } catch (error) {
      showToast('Unable to log out. Please try again.', 'error')
    }

  }

  if (authLoading) {
    return (
      <div className="auth-loading">
        Loading DoNext...
      </div>
    )
  }

  const isVerified = user?.emailVerified === true
  const visibleTasks = isVerified ? tasks : []

  // Standalone Login page
  if (location.pathname === '/login') {
    return (
      <div className={`${theme}-theme`}>
        <Login />
      </div>
    )
  }

  // Standalone Firebase email action page
  if (location.pathname === '/auth/action') {
    return (
      <div className={`${theme}-theme`}>
        <AuthAction />
      </div>
    )
  }

  // Standalone email verification success page
  if (location.pathname === '/verified') {
    return (
      <div className={`${theme}-theme`}>
        <Verified />
      </div>
    )
  }

  return (

    <div className={`app-container ${theme}-theme`}>

      <Sidebar />

      <main className="main-content">

        <header className="topbar">

          <div>
            <p className="date-text">YOUR PRODUCTIVITY SPACE</p>
            <h1>DoNext Dashboard</h1>
          </div>

          <div className="topbar-actions">

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              type="button"
            >
              {theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode'}
            </button>

            {!isVerified ? (

              <button
                className="login-header-button"
                type="button"
                onClick={() => navigate('/login')}
              >
                Login / Sign Up
              </button>

            ) : (

              <div className="profile-wrapper">

                <button
                  className="profile"
                  type="button"
                  onClick={() => setShowProfile(!showProfile)}
                >
                  {getInitials(user.displayName)}
                </button>

                {showProfile && (

                  <div className="profile-dropdown">

                    <div className="profile-heading">

                      <div className="profile-avatar">
                        {getInitials(user.displayName)}
                      </div>

                      <div>
                        <h3>{user.displayName || 'User'}</h3>
                        <p>{user.email}</p>
                      </div>

                    </div>

                    <hr />

                    <button
                      className="logout-button"
                      type="button"
                      onClick={handleLogout}
                    >
                      ↪ Logout
                    </button>

                  </div>

                )}

              </div>

            )}

          </div>

        </header>

        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />

        <Routes>

          <Route
            path="/"
            element={<Dashboard tasks={visibleTasks} />}
          />

          <Route
            path="/tasks"
            element={
              <MyTasks
                tasks={visibleTasks}
                setTasks={setTasks}
                showToast={showToast}
                isVerified={isVerified}
              />
            }
          />

          <Route
            path="/upcoming"
            element={<Upcoming tasks={visibleTasks} />}
          />

          <Route
            path="/completed"
            element={
              <Completed
                tasks={visibleTasks}
                setTasks={setTasks}
                showToast={showToast}
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

        <footer>
          Made with care by DoNext. ✦
          <span> Crafted by Anwesha.</span>
        </footer>

      </main>

    </div>
  )
}

export default App
