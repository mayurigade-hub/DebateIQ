export default function Feedback({ score, feedback, onReset }) {
  return (
    <div className="feedback-overlay">
      <div className="feedback-card">
        <h2>Debate Performance</h2>
        <div className="score">{score}/100</div>
        <p className="feedback-text">{feedback}</p>
        <button onClick={onReset}>Try Another Debate</button>
      </div>
    </div>
  )
}
