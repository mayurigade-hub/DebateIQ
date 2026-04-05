import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageSquare, Clock, ArrowLeft, ChevronDown } from 'lucide-react'

export default function Setup({ topic, setTopic, side, setSide, onStart, mode, setMode, timerSettings, setTimerSettings }) {
  const navigate = useNavigate()
  const [isSideOpen, setIsSideOpen] = useState(false)
  const [isModeOpen, setIsModeOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const handleTimerChange = (field, value) => {
    setTimerSettings(prev => ({ ...prev, [field]: parseInt(value) || 0 }))
  }

  const handleStartInternal = () => {
    if (!topic.trim()) {
      alert('Please enter a topic')
      return
    }
    setIsLoading(true)
    onStart()
  }

  return (
    <div className="setup-page">
      <div className="setup-orb" style={{ top: '-10%', right: '-5%' }}></div>
      <div className="setup-orb" style={{ bottom: '-10%', left: '-5%', background: 'radial-gradient(circle, rgba(EC4899, 0.05) 0%, transparent 70%)' }}></div>

      <button className="setup-back-btn" onClick={() => navigate('/')}>
        <ArrowLeft size={20} /> <span>Back to Home</span>
      </button>

      <div className="setup-card">
        <h1>Start Your Debate</h1>
        <p>Choose your topic and settings to enter the arena.</p>
        
        <div className="setup-group">
          <label className="setup-label">Enter Topic</label>
          <input 
            autoFocus
            type="text" 
            className="setup-input"
            placeholder="e.g. Is social media good or bad?" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1.5rem' }}>
          {/* CUSTOM SIDE SELECT */}
          <div className="setup-group" style={{ marginBottom: 0 }}>
            <label className="setup-label">Choose Your Side</label>
            <div className="custom-select-container">
              <div className={`custom-select-trigger ${isSideOpen ? 'active' : ''}`} onClick={() => setIsSideOpen(!isSideOpen)}>
                <span>{side}</span>
                <ChevronDown size={18} className={`chevron ${isSideOpen ? 'rotate' : ''}`} />
              </div>
              {isSideOpen && (
                <div className="custom-select-options animate-fade-in-quick">
                  <div className="option" onClick={() => { setSide('For'); setIsSideOpen(false); }}>For</div>
                  <div className="option" onClick={() => { setSide('Against'); setIsSideOpen(false); }}>Against</div>
                </div>
              )}
            </div>
          </div>

          {/* CUSTOM MODE SELECT */}
          <div className="setup-group" style={{ marginBottom: 0 }}>
            <label className="setup-label">Debate Mode</label>
            <div className="custom-select-container">
              <div className={`custom-select-trigger ${isModeOpen ? 'active' : ''}`} onClick={() => setIsModeOpen(!isModeOpen)}>
                <span>{mode === 'default' ? 'No Time Limit' : 'Timer Mode'}</span>
                <ChevronDown size={18} className={`chevron ${isModeOpen ? 'rotate' : ''}`} />
              </div>
              {isModeOpen && (
                <div className="custom-select-options animate-fade-in-quick">
                  <div className="option" onClick={() => { setMode('default'); setIsModeOpen(false); }}>No Time Limit</div>
                  <div className="option" onClick={() => { setMode('timer'); setIsModeOpen(false); }}>Timer Mode</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TIMER CONTROLS */}
        {mode === 'timer' && (
          <div className="setup-group animate-fade-in" style={{ padding: '2rem', background: 'rgba(139, 92, 246, 0.03)', borderRadius: '20px', border: '1px solid rgba(139, 92, 246, 0.1)' }}>
            <label className="setup-label" style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '2rem', justifyContent: 'center' }}>
              <Clock size={16} /> SET ARENA DURATION
            </label>
            
            <div className="time-grid">
              <div className="time-unit-container">
                <input 
                  type="number" 
                  className="setup-input" 
                  placeholder="00" 
                  value={timerSettings.h || ''} 
                  onChange={(e) => handleTimerChange('h', e.target.value)} 
                  onFocus={(e) => e.target.select()}
                  onBlur={(e) => { if (e.target.value === '') handleTimerChange('h', 0) }}
                  min="0" 
                  style={{ textAlign: 'center', fontSize: '1.5rem', height: '70px' }} 
                />
                <span className="time-unit-label">Hours</span>
              </div>
              <div className="time-unit-container">
                <input 
                  type="number" 
                  className="setup-input" 
                  placeholder="00" 
                  value={timerSettings.m || ''} 
                  onChange={(e) => handleTimerChange('m', e.target.value)} 
                  onFocus={(e) => e.target.select()}
                  onBlur={(e) => { if (e.target.value === '') handleTimerChange('m', 0) }}
                  min="0" max="59" 
                  style={{ textAlign: 'center', fontSize: '1.5rem', height: '70px' }} 
                />
                <span className="time-unit-label">Minutes</span>
              </div>
              <div className="time-unit-container">
                <input 
                  type="number" 
                  className="setup-input" 
                  placeholder="00" 
                  value={timerSettings.s || ''} 
                  onChange={(e) => handleTimerChange('s', e.target.value)} 
                  onFocus={(e) => e.target.select()}
                  onBlur={(e) => { if (e.target.value === '') handleTimerChange('s', 0) }}
                  min="0" max="59" 
                  style={{ textAlign: 'center', fontSize: '1.5rem', height: '70px' }} 
                />
                <span className="time-unit-label">Seconds</span>
              </div>
            </div>
          </div>
        )}

        <button onClick={handleStartInternal} className="btn-start-debate">
          <MessageSquare size={22} />
          Start Debate
        </button>
      </div>
    </div>
  )
}
