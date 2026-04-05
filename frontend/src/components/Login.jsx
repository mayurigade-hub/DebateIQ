import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, Mail, Lock, UserPlus } from 'lucide-react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    alert('Logged in successfully!')
    navigate('/')
  }

  return (
    <div className="login-container">
      <div className="login-glow"></div>
      <div className="login-card">
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Account Access</h2>
        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Enter your credentials to continue your training.</p>
        
        <form onSubmit={handleLogin}>
          <div className="input-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Mail size={16} /> Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group" style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><Lock size={16} /> Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', display: 'flex', gap: '10px' }}>
            <LogIn size={20} /> Access The Arena
          </button>
        </form>

        <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <span style={{ color: '#94a3b8' }}>New to Debate AI?</span>
          <Link to="/setup" style={{ color: '#6366f1', textDecoration: 'none', fontWeight: 'bold' }}>Create Account</Link>
        </div>
      </div>
    </div>
  )
}
