import { Send, LogOut, Brain } from 'lucide-react'

export default function Chat({ 
  topic, side, messages, userInput, setUserInput, onSend, onReset, 
  loading, scrollRef, isDebateEnded, endReason, timeLeft, mode, 
  onEndDebate, onShowScore 
}) {
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000)
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="chat-container">
      <header className="chat-header">
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '1.4rem', margin: 0, letterSpacing: '-0.02em', color: 'white' }}>{topic}</h2>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.6rem' }}>
            <span className="side-badge">SIDE: {side}</span>
            {mode === 'timer' && (
              <span className="mono" style={{ color: 'var(--accent-amber)', fontSize: '0.65rem' }}>
                TIME: {formatTime(timeLeft)}
              </span>
            )}
          </div>
        </div>
        {!isDebateEnded && (
          <button 
            className="btn"
            onClick={onEndDebate}
            style={{ 
              background: 'transparent', 
              border: '1px solid rgba(239, 68, 68, 0.4)', 
              color: '#ef4444',
              padding: '0.6rem 1.2rem',
              fontSize: '0.8rem',
              borderRadius: '100px',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = 'white'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#ef4444'; }}
          >
            <LogOut size={14} style={{ marginRight: '6px' }} />
            Stop Debate
          </button>
        )}
      </header>

      <div className="messages" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="animate-fade-in" style={{ textAlign: 'center', color: 'var(--text-dim)', marginTop: '8rem', opacity: 0.6 }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Brain size={40} style={{ color: 'var(--primary)' }} />
            </div>
            <h3 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '0.5rem' }}>The Arena is Ready</h3>
            <p>Start by typing your first argument below.</p>
          </div>
        )}
        
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role === 'user' ? 'user' : 'ai'}`}>
            {m.content}
          </div>
        ))}

        {loading && (
          <div className="message ai">
            <div className="typing-indicator">
              <div className="typing-dot" style={{ animationDelay: '0s' }}></div>
              <div className="typing-dot" style={{ animationDelay: '0.2s' }}></div>
              <div className="typing-dot" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        )}
        
        {isDebateEnded && (
          <div className="end-banner">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>
              {endReason === 'timer' ? '⏱️ Time Finished' : '🏁 Debate Concluded'}
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>The match has ended. Analysis is ready.</p>
            <button className="btn-score" onClick={onShowScore}>
              VIEW LOGIC SCORE
            </button>
          </div>
        )}
      </div>

      <div className="chat-input-container">
        <input 
          autoFocus
          type="text" 
          className="chat-input-field"
          placeholder={isDebateEnded ? "Arena is now closed." : "Type your opening argument..."}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          disabled={loading || isDebateEnded}
        />
        <button 
          className="btn-send"
          onClick={onSend} 
          disabled={loading || !userInput.trim() || isDebateEnded}
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  )
}
