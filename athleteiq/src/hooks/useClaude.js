import { useState, useCallback } from 'react'
import { callClaude } from '../utils/claude'

/**
 * Custom hook that wraps the Claude streaming API.
 *
 * Returns:
 *   result   — accumulated streamed text
 *   loading  — true while streaming
 *   run(prompt) — triggers an API call, resets result first
 *   reset    — clears result manually
 */
export function useClaude() {
  const [result,  setResult]  = useState('')
  const [loading, setLoading] = useState(false)

  const run = useCallback(async (prompt) => {
    setResult('')
    setLoading(true)
    await callClaude(prompt, (chunk) => {
      setResult((prev) => prev + chunk)
    })
    setLoading(false)
  }, [])

  const reset = useCallback(() => {
    setResult('')
    setLoading(false)
  }, [])

  return { result, loading, run, reset }
}
