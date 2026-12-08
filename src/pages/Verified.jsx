
import { useNavigate } from 'react-router-dom'
import { MailCheck, ArrowRight, ShieldCheck } from 'lucide-react'
import './Verified.css'

function Verified() {
  const navigate = useNavigate()

  return (
    <div className="verified-page">
      <div className="verified-card">

        <div className="verified-logo">
          <ShieldCheck size={24} />
          <span>DoNext</span>
        </div>

        <div className="verified-icon">
          <MailCheck size={42} />
        </div>

        <span className="verified-label">EMAIL VERIFIED</span>

        <h1>You're all set!</h1>

        <p>
          Your email address has been successfully verified.
          Your DoNext account is ready to use.
        </p>

        <button
          className="verified-button"
          onClick={() => navigate('/login')}
        >
          Continue to Login
          <ArrowRight size={18} />
        </button>

        <div className="verified-footer">
          <ShieldCheck size={15} />
          Your account is now verified and secured.
        </div>

      </div>
    </div>
  )
}

export default Verified
