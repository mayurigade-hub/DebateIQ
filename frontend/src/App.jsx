import { useState, useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navbar from './components/Navbar'
import Landing from './components/Landing'
import Setup from './components/Setup'
import Chat from './components/Chat'
import Feedback from './components/Feedback'
import Login from './components/Login'
import './index.css'

const API_BASE = 'http://localhost:5000/api'

function App() {
  const navigate = useNavigate()
  const [topic, setTopic] = useState('')
  const [side, setSide] = useState('For')
  const [messages, setMessages] = useState([])
  const [userInput, setUserInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedbackData, setFeedbackData] = useState(null)
  
  const [mode, setMode] = useState('default')
  const [timerSettings, setTimerSettings] = useState({ h: 0, m: 0, s: 0 })
  const [timeLeft, setTimeLeft] = useState(0)
  const [isDebateEnded, setIsDebateEnded] = useState(false)
  const [endReason, setEndReason] = useState('')
  
  const scrollRef = useRef(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 })

  // Global Cursor Tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const handleFollow = () => {
      setRingPos(prev => ({
        x: prev.x + (cursorPos.x - prev.x - 15) * 0.15,
        y: prev.y + (cursorPos.y - prev.y - 15) * 0.15
      }))
    }
    const raf = requestAnimationFrame(handleFollow)
    return () => cancelAnimationFrame(raf)
  }, [cursorPos])

  // Timer Countdown Logic
  useEffect(() => {
    let interval;
    if (mode === 'timer' && timeLeft > 0 && !isDebateEnded) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1000) {
            setIsDebateEnded(true)
            setEndReason('timer')
            return 0
          }
          return prev - 1000
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [mode, timeLeft, isDebateEnded])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleStart = () => {
    if (!topic.trim()) {
      alert('Please enter a topic')
      return false
    }
    
    if (mode === 'timer') {
      const ms = (timerSettings.h * 3600 + timerSettings.m * 60 + timerSettings.s) * 1000
      if (ms <= 0) {
        alert('Please set a valid duration for the timer mode.')
        return false
      }
      setTimeLeft(ms)
    }
    
    setMessages([])
    setIsDebateEnded(false)
    setEndReason('')
    setFeedbackData(null)
    
    // Explicitly pass via state as requested
    navigate('/debate', { 
      state: { topic, side, mode } 
    })
    return true
  }

  const handleSend = async () => {
    if (!userInput.trim() || loading || isDebateEnded) return

    const newUserMessage = { role: 'user', content: userInput }
    const updatedMessages = [...messages, newUserMessage]
    setMessages(updatedMessages)
    const currentInput = userInput
    setUserInput('')
    setLoading(true)

    try {
      const response = await fetch("http://localhost:5000/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentInput,
          topic,
          side
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error("API failed")
      
      const newAiMessage = { role: 'assistant', content: data.reply || "I'm analyzing the logic flaws in your statement." }
      setMessages(prev => [...prev, newAiMessage])
    } catch (error) {
      console.error('Gemini Error:', error)
      alert('Failed to get AI response. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  const requestFeedback = async () => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          side,
          messages
        })
      })

      const data = await response.json()
      setFeedbackData(data)
    } catch (error) {
      console.error('Feedback Error:', error)
      alert('Failed to generate final analysis.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setTopic('')
    setMessages([])
    setFeedbackData(null)
    setIsDebateEnded(false)
    setTimeLeft(0)
    setUserInput('')
    navigate('/')
  }

  return (
    <>
      <div className="cursor-dot" style={{ left: cursorPos.x, top: cursorPos.y }}></div>
      <div className="cursor-ring" style={{ left: ringPos.x, top: ringPos.y }}></div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/setup" element={
          <Setup 
            topic={topic} setTopic={setTopic} 
            side={side} setSide={setSide} 
            onStart={handleStart}
            mode={mode} setMode={setMode}
            timerSettings={timerSettings} setTimerSettings={setTimerSettings}
          />
        } />
        <Route path="/debate" element={
          <>
            <Chat 
              topic={topic} side={side} messages={messages}
              userInput={userInput} setUserInput={setUserInput}
              onSend={handleSend} onReset={() => reset()}
              loading={loading} scrollRef={scrollRef}
              isDebateEnded={isDebateEnded} endReason={endReason}
              timeLeft={timeLeft} mode={mode}
              onEndDebate={() => { setIsDebateEnded(true); setEndReason('manual'); }}
              onShowScore={requestFeedback}
            />
            {feedbackData && <Feedback 
              score={feedbackData.score} 
              feedback={feedbackData.feedback} 
              onReset={() => { setFeedbackData(null); reset(); }} 
            />}
          </>
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App
