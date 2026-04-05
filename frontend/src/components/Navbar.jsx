import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MessageSquare, Settings, LogIn, MonitorOffIcon, Brain } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  if (location.pathname === '/setup') return null
  const isLanding = location.pathname === '/'

  const handleNavClick = (id) => {
    if (isLanding) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 300)
    }
  }

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <Brain size={36} style={{ color: '#8B5CF6' }} />
        <span className="nav-logo-text">Debate <span className="logo-iq-highlight">IQ</span></span>
      </Link>
      
      <div className="nav-links">
        <span className="nav-link" onClick={() => handleNavClick('features')}>Features</span>
        <span className="nav-link" onClick={() => handleNavClick('how-it-works')}>How it works</span>
        <Link to="/setup" className="nav-link">Get Started</Link>
      </div>
      
      <div className="nav-ctas">
        <Link to="/setup" className="btn btn-secondary-nav">
          Start Now
        </Link>
      </div>
    </nav>
  )
}
