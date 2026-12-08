
import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import {
  applyActionCode,
  verifyPasswordResetCode,
  confirmPasswordReset
} from 'firebase/auth'
import { auth } from '../firebase'
import {
  ShieldCheck,
  MailCheck,
  AlertCircle,
  ArrowLeft,
  KeyRound
} from 'lucide-react'
import './AuthAction.css'

function AuthAction() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const mode = searchParams.get('mode')
  const actionCode = searchParams.get('oobCode')

  const [status, setStatus] = useState('pending')
  const [loading, setLoading] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const isValidLink = Boolean(actionCode) &&
    ['verifyEmail', 'resetPassword', 'recoverEmail'].includes(mode)

  const handleAction = async () => {
    if (!actionCode || !['verifyEmail', 'recoverEmail'].includes(mode)) {
      setStatus('error')
      return
    }

    try {
      setLoading(true)
      await applyActionCode(auth, actionCode)
      setStatus('success')
    } catch (error) {
      console.error('Email action error:', error)
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordReset = async (event) => {
    event.preventDefault()
    setErrorMessage('')

    if (!actionCode || mode !== 'resetPassword') {
      setStatus('error')
      return
    }

    if (password.length < 6) {
      setErrorMessage('Password must contain at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.')
      return
    }

    try {
      setLoading(true)

      await verifyPasswordResetCode(auth, actionCode)
      await confirmPasswordReset(auth, actionCode, password)

      setStatus('success')
    } catch (error) {
      console.error('Password reset error:', error)

      setErrorMessage(
        error.code === 'auth/expired-action-code' ||
        error.code === 'auth/invalid-action-code'
          ? 'This reset link has expired or has already been used.'
          : 'Unable to reset your password. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const isPasswordReset = mode === 'resetPassword'
  const isRecovery = mode === 'recoverEmail'
  const isVerification = mode === 'verifyEmail'

  return (
    <div className="action-page">
      <div className="action-card">

        <div className={`action-icon ${status}`}>
          {status === 'success' ? (
            <ShieldCheck size={42} />
          ) : status === 'error' ? (
            <AlertCircle size={42} />
          ) : isPasswordReset ? (
            <KeyRound size={42} />
          ) : (
            <MailCheck size={42} />
          )}
        </div>

        {status === 'pending' && (
          <>
            {!isValidLink ? (
              <>
                <span className="action-label">INVALID LINK</span>
                <h1>Invalid Action Link</h1>
                <p>
                  This link is invalid or incomplete.
                  Please return to DoNext and request a new email.
                </p>
              </>
            ) : isPasswordReset ? (
              <>
                <span className="action-label">DONEXT SECURITY</span>
                <h1>Reset Your Password</h1>
                <p>
                  Create a new password for your DoNext account.
                </p>

                <form onSubmit={handlePasswordReset}>
                  <input
                    className="action-input"
                    type="password"
                    placeholder="New password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />

                  <input
                    className="action-input"
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                  />

                  {errorMessage && (
                    <p className="action-error">{errorMessage}</p>
                  )}

                  <button
                    className="action-button"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </>
            ) : (
              <>
                <span className="action-label">DONEXT SECURITY</span>

                <h1>
                  {isRecovery ? 'Recover Your Email' : 'Verify Your Email'}
                </h1>

                <p>
                  {isRecovery
                    ? 'Confirm this action to recover your previous email address.'
                    : "You're one step away from getting started. Confirm your email address to activate your DoNext account."}
                </p>

                <button
                  className="action-button"
                  onClick={handleAction}
                  disabled={loading}
                >
                  {loading
                    ? 'Processing...'
                    : isRecovery
                      ? 'Recover Email Address'
                      : 'Verify Email Address'}
                </button>
              </>
            )}
          </>
        )}

        {status === 'success' && (
          <>
            <span className="action-label">
              {isPasswordReset
                ? 'PASSWORD UPDATED'
                : isRecovery
                  ? 'EMAIL RECOVERED'
                  : 'VERIFICATION COMPLETE'}
            </span>

            <h1>
              {isPasswordReset
                ? 'Password Reset Successful!'
                : isRecovery
                  ? 'Email Recovered!'
                  : 'Email Verified!'}
            </h1>

            <p>
              {isPasswordReset
                ? 'Your password has been updated. You can now log in using your new password.'
                : isRecovery
                  ? 'Your previous email address has been successfully recovered.'
                  : 'Your email address has been successfully verified. Your DoNext account is now ready to use.'}
            </p>

            <button
              className="action-button"
              onClick={() => navigate('/login')}
            >
              Continue to Login
            </button>
          </>
        )}

        {status === 'error' && (
          <>
            <span className="action-label">ACTION FAILED</span>

            <h1>Something Went Wrong</h1>

            <p>
              This link may have expired or already been used.
              Please return to DoNext and request a new email.
            </p>

            <button
              className="action-button"
              onClick={() => navigate('/login')}
            >
              Back to Login
            </button>
          </>
        )}

        <button
          className="action-back"
          onClick={() => navigate('/')}
        >
          <ArrowLeft size={15} />
          Back to Home
        </button>

        <div className="action-footer">
          <span>✦</span> DoNext — One task at a time.
        </div>

      </div>
    </div>
  )
}

export default AuthAction
