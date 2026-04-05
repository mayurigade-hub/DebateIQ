import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Target, BarChart, Shield, ShieldQuestionIcon, CheckCircle, Clock, Brain, FileText, MessageSquare, BarChart3 } from 'lucide-react'

export default function Landing() {
  const [timer, setTimer] = useState(120)
  const [visibleMessages, setVisibleMessages] = useState(0)

  // Restore live timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 120))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Animate chat messages
  useEffect(() => {
    const timeouts = [
      setTimeout(() => setVisibleMessages(1), 500),
      setTimeout(() => setVisibleMessages(2), 2000),
      setTimeout(() => setVisibleMessages(3), 3500),
      setTimeout(() => setVisibleMessages(4), 4500),
      setTimeout(() => setVisibleMessages(5), 6000),
    ]
    return () => timeouts.forEach(t => clearTimeout(t))
  }, [])

  const formatTime = (s) => {
    const m = Math.floor(s / 60)
    const rs = s % 60
    return `${m.toString().padStart(2, '0')}:${rs.toString().padStart(2, '0')}`
  }

  return (
    <div className="landing-page">
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-left">
          <div className="badge">
            <div className="pulse-dot"></div>
            <span className="mono">Debaters active: 2,492 online</span>
          </div>
          <h1>Improve your <br /> <i>debating skills.</i></h1>
          <p>Practice debating with an AI and learn to build stronger arguments. It helps you find flaws in logic and improve how you speak in real-time.</p>
          <div className="nav-ctas">
            <Link to="/setup" className="btn btn-primary-hero">Start Debating <ArrowRight size={18} /></Link>
            <a href="#how-it-works" className="btn btn-ghost">How it works</a>
          </div>
          <div className="hero-stats">
            <div>
              <h4 className="serif">98%</h4>
              <span className="mono">Logic Score</span>
            </div>
            <div>
              <h4 className="serif">1.2M</h4>
              <span className="mono">Practice Rounds</span>
            </div>
            <div>
              <h4 className="serif">24/7</h4>
              <span className="mono">AI Support</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="preview-card" style={{ height: '520px', display: 'flex', flexDirection: 'column', padding: '1.5rem 2rem' }}>
            <div className="arena-timer" style={{ position: 'absolute', top: '-15px', right: '30px', zIndex: 10 }}>{formatTime(timer)}</div>
            
            <div style={{ flex: 1, padding: '0.5rem 0' }}>
              {visibleMessages >= 1 && (
                <div className="chat-bubble ai animate-fade-in" style={{ marginBottom: '1rem' }}>
                  Social media is bad because it wastes a lot of time.
                </div>
              )}
              {visibleMessages >= 2 && (
                <div className="chat-bubble user animate-fade-in" style={{ marginBottom: '1rem' }}>
                  It's actually good for staying connected with friends.
                </div>
              )}
              {visibleMessages >= 3 && (
                <div className="fallacy-tag animate-fade-in" style={{ marginBottom: '1rem', display: 'block', width: 'fit-content' }}>
                  ISSUE: WEAK ARGUMENT DETECTED
                </div>
              )}
              {visibleMessages >= 4 && (
                <div className="chat-bubble ai animate-fade-in" style={{ marginBottom: '1rem' }}>
                  Connecting is fine, but it doesn't replace real interaction.
                </div>
              )}
              {visibleMessages >= 5 && (
                <div className="chat-bubble user animate-fade-in" style={{ marginBottom: '0' }}>
                  It helps people reach out when they're alone. Is that bad?
                </div>
              )}
            </div>

            <div className="score-bar-container" style={{ marginTop: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span className="mono">Your Progress</span>
                <span className="mono" style={{ color: '#8B5CF6' }}>{visibleMessages >= 5 ? '88%' : '30%'}</span>
              </div>
              <div className="score-bar">
                <div className="score-fill" style={{ width: visibleMessages >= 5 ? '88%' : '30%', transition: 'width 2s ease' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <div style={{ textAlign: 'center', marginTop: '120px' }} id="features">
        <div className="mono card-label" style={{ marginBottom: '1rem' }}>Smarter Training</div>
        <h2 className="serif" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Simple & Powerful.</h2>
        <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto' }}>Everything you need to improve your rhetorical skills in one clean interface.</p>
      </div>
      
      <section className="features-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gridTemplateRows: 'repeat(2, 220px)',
        gap: '2.5rem',
        padding: '100px 6%'
      }}>
        <div className="features-bg-glow"></div>
        <div className="floating-orb" style={{ top: '10%', left: '5%' }}></div>
        <div className="floating-orb" style={{ bottom: '10%', right: '5%', background: '#a855f7' }}></div>

        {/* HIGHLIGHT CARD */}
        <div className="glass-card highlight-card">
          <div className="feature-icon">
            <Zap size={24} />
          </div>
          <div>
            <h3 className="feature-title">Get instant feedback on your arguments</h3>
            <p className="feature-desc">Our AI analyzes your logic in real-time, pointing out fallacies and suggesting stronger rebuttals as you type.</p>
          </div>
          <div style={{ background: 'rgba(139, 92, 246, 0.05)', padding: '1rem', borderRadius: '12px', marginTop: 'auto', border: '1px solid rgba(139, 92, 246, 0.1)' }}>
            <div className="mono" style={{ fontSize: '0.6rem', color: '#8B5CF6', marginBottom: '0.5rem' }}>Feedback Core Active</div>
            <div className="chat-bubble user" style={{ marginBottom: '0.5rem', background: '#111827', maxWidth: '100%', fontSize: '0.75rem', color: '#94A3B8' }}>"This is true because everyone believes it."</div>
            <div className="fallacy-tag" style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', borderColor: '#F59E0B', fontSize: '0.55rem', padding: '0.15rem 0.5rem' }}>AD POPULUM DETECTED</div>
          </div>
        </div>

        {/* SMALL CARDS */}
        <div className="glass-card">
          <div className="feature-icon">
            <Brain size={24} />
          </div>
          <h3 className="feature-title">Start debating in seconds</h3>
          <p className="feature-desc">No complicated setup. Pick a topic and jump straight into the arena of logic.</p>
        </div>

        <div className="glass-card">
          <div className="feature-icon">
            <BarChart size={24} />
          </div>
          <h3 className="feature-title">Track your scores easily</h3>
          <p className="feature-desc">Visual progress bars and data-driven scores for every debate you complete.</p>
        </div>

        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <div className="feature-icon" style={{ marginBottom: 0 }}>
              <FileText size={24} />
            </div>
            <div>
              <h3 className="feature-title" style={{ marginBottom: '0.25rem' }}>See clear improvement tips</h3>
              <p className="feature-desc" style={{ marginBottom: '1rem' }}>Receive a surgical breakdown of your speech including logical consistency, rebuttal quality, and evidence strength. Our AI identifies your best points and provides actionable advice for any future session.</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <span className="mono" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: '4px' }}>Logic: 9/10</span>
                <span className="mono" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: '4px' }}>Impact: 8/10</span>
                <span className="mono" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: '4px' }}>Diction: High</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <div style={{ textAlign: 'center', marginTop: '120px' }} id="how-it-works">
        <span className="mono card-label">Simple Protocol</span>
        <h2 className="serif" style={{ fontSize: '3.5rem', marginTop: '1rem' }}>Practice. Debate. Improve.</h2>
        <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0.9rem auto 0' }}>Three simple steps to build your confidence and logic skills.</p>
      </div>
      
      <div className="steps-wrapper">
        <div className="flow-line"></div>
        <section className="steps-container">
          <div className="step-card">
            <div className="step-num-bg">01</div>
            <div className="step-icon-box">
              <Target size={28} />
            </div>
            <h3 className="serif" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Choose topic</h3>
            <p className="feature-desc">Pick anything you want to talk about.</p>
          </div>

          <div className="step-card highlight-middle">
            <div className="step-num-bg">02</div>
            <div className="step-icon-box">
              <MessageSquare size={28} />
            </div>
            <h3 className="serif" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Debate with AI</h3>
            <p className="feature-desc">Chat with our AI and exchange arguments.</p>
          </div>

          <div className="step-card">
            <div className="step-num-bg">03</div>
            <div className="step-icon-box">
              <BarChart3 size={28} />
            </div>
            <h3 className="serif" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>See your score</h3>
            <p className="feature-desc">Get a simple score and clear feedback.</p>
          </div>
        </section>
      </div>

      {/* CTA SECTION */}
      <div className="cta-box">
        <h2 className="serif" style={{ fontSize: '4rem', marginBottom: '2rem' }}>Ready to <i>practice?</i></h2>
        <Link to="/setup" className="btn btn-primary-hero" style={{ fontSize: '1.25rem', padding: '1.5rem 4rem' }}>Start Now</Link>
      </div>
    </div>
  )
}
