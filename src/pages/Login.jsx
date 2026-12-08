
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
  sendEmailVerification,
  reload,
  signOut
} from 'firebase/auth'

import { auth } from '../firebase'
import './Login.css'

const verificationActionCodeSettings = {
  url: 'https://donext-6f06e.web.app/verified',
  handleCodeInApp: false
}

const resetActionCodeSettings = {
  url: 'https://donext-6f06e.web.app/login',
  handleCodeInApp: false
}

function Login() {
  const navigate = useNavigate()

  const [isLogin, setIsLogin] = useState(true)
  const [isForgotPassword, setIsForgotPassword] = useState(false)

  const [verificationSent, setVerificationSent] = useState(
    Boolean(auth.currentUser && !auth.currentUser.emailVerified)
  )

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Password strength
  const getPasswordStrength = () => {
    let score = 0

    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    const levels = ['Weak', 'Fair', 'Good', 'Strong']

    return {
      score,
      label: levels[Math.max(0, score - 1)]
    }
  }

  const passwordStrength = getPasswordStrength()

  // Login and Signup
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        )

        const loggedInUser = userCredential.user

        await reload(loggedInUser)

        if (!auth.currentUser?.emailVerified) {
          setVerificationSent(true)
          setError('Please verify your email before accessing your account.')
          return
        }

        navigate('/', { replace: true })

      } else {
        if (!name.trim()) {
          setError('Please enter your name.')
          return
        }

        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        )

        await updateProfile(userCredential.user, {
          displayName: name.trim()
        })

        await sendEmailVerification(
          userCredential.user,
          verificationActionCodeSettings
        )

        setVerificationSent(true)
        setSuccess('Verification email sent! Please check your inbox.')
      }

    } catch (error) {
      switch (error.code) {
        case 'auth/email-already-in-use':
          setError('This email is already registered.')
          break

        case 'auth/invalid-email':
          setError('Please enter a valid email address.')
          break

        case 'auth/weak-password':
          setError('Password must be at least 6 characters.')
          break

        case 'auth/invalid-credential':
          setError('Incorrect email or password.')
          break

        case 'auth/too-many-requests':
          setError('Too many attempts. Please try again later.')
          break

        default:
          setError('Something went wrong. Please try again.')
      }

    } finally {
      setLoading(false)
    }
  }

  // Forgot Password
  const handleForgotPassword = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (!email.trim()) {
      setError('Please enter your email address first.')
      return
    }

    setLoading(true)

    try {
      await sendPasswordResetEmail(
        auth,
        email,
        resetActionCodeSettings
      )

      setSuccess('Password reset email sent! Please check your inbox.')

    } catch (error) {
      switch (error.code) {
        case 'auth/invalid-email':
          setError('Please enter a valid email address.')
          break

        case 'auth/user-not-found':
          setError('No account found with this email address.')
          break

        default:
          setError('Unable to send reset email. Please try again.')
      }

    } finally {
      setLoading(false)
    }
  }

  // Resend Verification Email
  const handleResendVerification = async () => {
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const currentUser = auth.currentUser

      if (!currentUser) {
        setError('Please log in again to resend the verification email.')
        setVerificationSent(false)
        return
      }

      await sendEmailVerification(
        currentUser,
        verificationActionCodeSettings
      )

      setSuccess('Verification email sent again. Please check your inbox.')

    } catch (error) {
      setError('Unable to resend email. Please try again later.')

    } finally {
      setLoading(false)
    }
  }

  // Check Verification Status
  const handleCheckVerification = async () => {
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const currentUser = auth.currentUser

      if (!currentUser) {
        setError('Please log in again.')
        setVerificationSent(false)
        return
      }

      await reload(currentUser)

      if (auth.currentUser?.emailVerified) {
        setSuccess('Email verified successfully! Please log in.')

        await signOut(auth)

        setVerificationSent(false)
        setIsLogin(true)

        setPassword('')
        setShowPassword(false)

      } else {
        setError('Your email is not verified yet. Please check your inbox.')
      }

    } catch (error) {
      setError('Unable to check verification. Please try again.')

    } finally {
      setLoading(false)
    }
  }

  // Information Panel
  const InfoPanel = () => (
    <section className="auth-info-panel">

      <div className="auth-decoration one">✦</div>
      <div className="auth-decoration two">✧</div>
      <div className="auth-decoration three">✦</div>

      <div className="auth-info-content">

        <p className="info-label">
          ✦ DoNext.
        </p>

        <p className="info-label">
          YOUR PRODUCTIVITY COMPANION
        </p>

        <h2>
          {isForgotPassword
            ? <>A fresh start begins <span>here.</span></>
            : isLogin
              ? <>Make every day <span>count.</span></>
              : <>Your goals deserve <span>a plan.</span></>}
        </h2>

        <p className="info-description">
          {isForgotPassword
            ? 'Reset your password and get back to organizing your day.'
            : isLogin
              ? 'Plan smarter. Stay focused. Get things done. Turn your everyday goals into meaningful progress.'
              : 'Create your account and start building better habits, one task at a time.'}
        </p>

        <div className="auth-features">

          <div className="auth-feature">
            <div className="feature-icon">▦</div>
            <div>
              <strong>Plan your day</strong>
              <div>Keep everything organized</div>
            </div>
          </div>

          <div className="auth-feature">
            <div className="feature-icon">✓</div>
            <div>
              <strong>Track your progress</strong>
              <div>See how far you have come</div>
            </div>
          </div>

          <div className="auth-feature">
            <div className="feature-icon">✧</div>
            <div>
              <strong>Achieve your goals</strong>
              <div>Make every small step count</div>
            </div>
          </div>

        </div>

        <div className="auth-info-footer">
          <span>✦</span>
          One task at a time. One goal at a time.
        </div>

      </div>
    </section>
  )

  // Verification Screen
  if (verificationSent) {
    return (
      <div className="auth-page">

        <button
          type="button"
          className="back-home-btn"
          onClick={() => navigate('/')}
        >
          ← Back to Home
        </button>

        <InfoPanel />

        <div className="auth-card">

          <div className="auth-logo">
            <span>✦</span>
            DoNext
          </div>

          <div className="verification-icon">✉️</div>

          <h1>Verify Your Email</h1>

          <p className="auth-subtitle">
            We've sent a verification link to your email address.
            Open the email and click the verification link.
          </p>

          {error && <p className="auth-error">{error}</p>}
          {success && <p className="auth-success">{success}</p>}

          <button
            type="button"
            className="auth-submit"
            onClick={handleCheckVerification}
            disabled={loading}
          >
            {loading ? 'Checking...' : "I've Verified My Email"}
          </button>

          <button
            type="button"
            className="verification-resend"
            onClick={handleResendVerification}
            disabled={loading}
          >
            Resend Verification Email
          </button>

          <div className="auth-switch">
            <button
              type="button"
              onClick={async () => {
                if (auth.currentUser) {
                  await signOut(auth)
                }

                setVerificationSent(false)
                setIsLogin(true)
                setError('')
                setSuccess('')
                setPassword('')
              }}
            >
              ← Back to Login
            </button>
          </div>

        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">

      <button
        type="button"
        className="back-home-btn"
        onClick={() => navigate('/')}
      >
        ← Back to Home
      </button>

      <InfoPanel />

      <div className="auth-card">

        <div className="auth-logo">
          <span>✦</span>
          DoNext
        </div>

        <h1>
          {isForgotPassword
            ? 'Reset Password'
            : isLogin
              ? 'Welcome Back!'
              : 'Create Your Account'}
        </h1>

        <p className="auth-subtitle">
          {isForgotPassword
            ? 'Enter your registered email to receive a password reset link.'
            : isLogin
              ? 'Sign in to continue your productivity journey.'
              : 'Join DoNext and organize your daily tasks.'}
        </p>

        {isForgotPassword ? (
          <form onSubmit={handleForgotPassword}>

            <div className="auth-field">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {error && <p className="auth-error">{error}</p>}
            {success && <p className="auth-success">{success}</p>}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

          </form>
        ) : (
          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="auth-field">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>

              {!isLogin && password.length > 0 && (
                <div className="password-strength">

                  <div className="strength-info">
                    <span>Password Strength</span>
                    <strong>{passwordStrength.label}</strong>
                  </div>

                  <div className="strength-bars">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`strength-bar ${
                          passwordStrength.score >= level
                            ? `strength-${passwordStrength.score}`
                            : ''
                        }`}
                      />
                    ))}
                  </div>

                  <small>
                    Use 8+ characters, uppercase letters, numbers and symbols.
                  </small>

                </div>
              )}
            </div>

            {isLogin && (
              <div className="forgot-password">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(true)
                    setError('')
                    setSuccess('')
                    setShowPassword(false)
                  }}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            {error && <p className="auth-error">{error}</p>}
            {success && <p className="auth-success">{success}</p>}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : isLogin
                  ? 'Login'
                  : 'Create Account'}
            </button>

          </form>
        )}

        {!isForgotPassword && (
          <div className="auth-switch">
            {isLogin
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin)
                setError('')
                setSuccess('')
                setShowPassword(false)
              }}
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </div>
        )}

        {isForgotPassword && (
          <div className="auth-switch">
            <button
              type="button"
              onClick={() => {
                setIsForgotPassword(false)
                setError('')
                setSuccess('')
              }}
            >
              ← Back to Login
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default Login
