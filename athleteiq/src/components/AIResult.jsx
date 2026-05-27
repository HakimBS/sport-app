import './AIResult.css'

/**
 * Displays the streaming AI response with a status indicator.
 * Shows nothing when both loading=false and text is empty.
 */
export default function AIResult({ text, loading }) {
  if (!loading && !text) return null

  return (
    <div className="ai-result fade-in">
      <div className="ai-result__label">
        {loading ? (
          <>
            <div className="spinner" aria-hidden="true" />
            Analyzing…
          </>
        ) : (
          <>
            <div className="dot-live" aria-hidden="true" />
            AI Analysis
          </>
        )}
      </div>

      <div className="ai-result__body">
        {text}
        {loading && <span className="ai-result__cursor" aria-hidden="true">▍</span>}
      </div>
    </div>
  )
}
