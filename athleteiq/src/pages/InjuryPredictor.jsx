import { useState } from 'react'
import AIResult from '../components/AIResult'
import { useClaude } from '../hooks/useClaude'
import { SPORTS } from '../utils/constants'

const RISK_COLOR = { low: 'var(--success)', moderate: 'var(--warn)', high: 'var(--danger)' }
const RISK_PCT   = { low: 20, moderate: 55, high: 85 }

function detectRisk(text) {
  const t = text.toUpperCase()
  if (t.includes('HIGH'))     return 'high'
  if (t.includes('MODERATE')) return 'moderate'
  if (t.includes('LOW'))      return 'low'
  return null
}

export default function InjuryPredictor() {
  const [form, setForm] = useState({
    sport:       'Football',
    painPoints:  '',
    sleep:       7,
    hydration:   7,
    frequency:   5,
  })

  const { result, loading, run } = useClaude()
  const riskLevel = detectRisk(result)

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handlePredict = () => {
    const prompt = `You are an elite sports medicine physician and injury prevention specialist.

Athlete data:
Sport: ${form.sport}
Current pain / discomfort areas: ${form.painPoints || 'None reported'}
Average sleep (hours / night): ${form.sleep}
Hydration rating (1–10): ${form.hydration}
Training sessions per week: ${form.frequency}

Provide:
1. INJURY RISK LEVEL: [LOW / MODERATE / HIGH] — state this clearly at the very start
2. Top 3 injury risks based on the data (with % likelihood estimate)
3. Early warning signs to watch for
4. 7-day injury prevention protocol (specific exercises and recovery methods)
5. When to see a professional

Be clinical, specific, and evidence-based.`
    run(prompt)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">INJURY <span>RISK</span> PREDICTOR</h1>
        <p className="page-sub">AI-powered injury assessment and prevention protocols</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* ── Inputs ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <p className="card-title">Assessment Input</p>

            <div className="field">
              <label className="label">Sport</label>
              <select className="select" value={form.sport} onChange={(e) => set('sport', e.target.value)}>
                {SPORTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="field">
              <label className="label">Current Pain / Discomfort Areas</label>
              <textarea className="textarea" value={form.painPoints}
                onChange={(e) => set('painPoints', e.target.value)}
                placeholder="e.g. left knee soreness, lower back tightness after training…" />
            </div>

            {[
              ['Sleep (hours / night)',   'sleep',     4,  12, 'h'],
              ['Hydration Level (1–10)',  'hydration', 1,  10, '/10'],
              ['Training Days / Week',    'frequency', 1,  14, 'd'],
            ].map(([label, key, min, max, unit]) => (
              <div className="field" key={key}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label className="label">{label}</label>
                  <span style={{ fontSize: 12, color: 'var(--accent)' }}>{form[key]}{unit}</span>
                </div>
                <div className="range-wrap">
                  <input type="range" min={min} max={max} step="1" value={form[key]}
                    onChange={(e) => set(key, Number(e.target.value))} />
                </div>
              </div>
            ))}
          </div>

          <button className="btn" onClick={handlePredict} disabled={loading}
            style={{ width: '100%', justifyContent: 'center' }}>
            {loading
              ? <><div className="spinner" /> Assessing Risk…</>
              : '🦵 Predict Injury Risk'}
          </button>
        </div>

        {/* ── Results ── */}
        <div>
          {riskLevel && (
            <div className="card fade-in" style={{ marginBottom: 16 }}>
              <p className="card-title">Risk Assessment</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 48,
                  color: RISK_COLOR[riskLevel], lineHeight: 1,
                }}>
                  {riskLevel.toUpperCase()}
                </div>
                <span className={`badge badge-${riskLevel === 'low' ? 'green' : riskLevel === 'moderate' ? 'warn' : 'danger'}`}>
                  Risk Level
                </span>
              </div>
              <div className="risk-bar">
                <div className="risk-fill" style={{
                  width: `${RISK_PCT[riskLevel]}%`,
                  background: RISK_COLOR[riskLevel],
                }} />
              </div>
            </div>
          )}

          <AIResult text={result} loading={loading} />
        </div>
      </div>
    </div>
  )
}
