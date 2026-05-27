import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import AIResult from '../components/AIResult'
import { useClaude } from '../hooks/useClaude'

const STORAGE_KEY = 'athleteiq_logs'

function loadLogs() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') } catch { return [] }
}

function saveLogs(logs) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(logs)) } catch {}
}

const today = new Date().toISOString().split('T')[0]

const TOOLTIP_STYLE = {
  background: '#18181f',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  color: '#e8e6f0',
}

const CHART_LINES = [
  { key: 'speed',    label: 'Speed',    color: '#c8f53a' },
  { key: 'stamina',  label: 'Stamina',  color: '#a78bfa' },
  { key: 'strength', label: 'Strength', color: '#f59e0b' },
]

export default function Progress() {
  const [logs, setLogs] = useState(loadLogs)
  const [form, setForm] = useState({ date: today, speed: 7, stamina: 7, strength: 7, notes: '' })
  const { result, loading, run } = useClaude()

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const addLog = () => {
    const updated = [...logs, { ...form, id: Date.now() }]
    setLogs(updated)
    saveLogs(updated)
    setForm((prev) => ({ ...prev, notes: '' }))
  }

  const getInsight = () => {
    const recent = logs.slice(-5)
      .map((l) => `${l.date}: Speed ${l.speed}/10, Stamina ${l.stamina}/10, Strength ${l.strength}/10${l.notes ? ' | Notes: ' + l.notes : ''}`)
      .join('\n')

    run(`You are an elite sports coach. Analyze this athlete's recent progress and give a 3–4 sentence commentary covering:
1. Overall trend (improving / declining / plateauing)
2. Which metric needs the most attention
3. One specific, actionable recommendation for next week

Data (most recent 5 entries):
${recent}

Be direct and motivating. Keep it concise.`)
  }

  // Chart: scale 1–10 scores to 0–100 for readability
  const chartData = logs.slice(-10).map((l) => ({
    date:     l.date.slice(5),
    speed:    l.speed    * 10,
    stamina:  l.stamina  * 10,
    strength: l.strength * 10,
  }))

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">PROGRESS <span>TRACKER</span></h1>
        <p className="page-sub">Log weekly stats and get AI commentary on your improvement</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', marginBottom: 24 }}>
        {/* ── Log form ── */}
        <div className="card">
          <p className="card-title">Log This Week</p>

          <div className="field">
            <label className="label">Date</label>
            <input className="input" type="date" value={form.date}
              onChange={(e) => set('date', e.target.value)} />
          </div>

          {[['Speed', 'speed'], ['Stamina', 'stamina'], ['Strength', 'strength']].map(([label, key]) => (
            <div className="field" key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="label">{label}</label>
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>{form[key]}/10</span>
              </div>
              <div className="range-wrap">
                <input type="range" min="1" max="10" step="1" value={form[key]}
                  onChange={(e) => set(key, Number(e.target.value))} />
              </div>
            </div>
          ))}

          <div className="field">
            <label className="label">Notes (optional)</label>
            <textarea className="textarea" style={{ minHeight: 60 }} value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="How did training feel this week?" />
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" onClick={addLog} style={{ flex: 1, justifyContent: 'center' }}>
              ➕ Log Entry
            </button>
            {logs.length >= 2 && (
              <button className="btn-ghost" onClick={getInsight} disabled={loading}>
                {loading ? '…' : '🤖 AI Insight'}
              </button>
            )}
          </div>
        </div>

        {/* ── Chart ── */}
        <div>
          {chartData.length > 0 ? (
            <div className="card">
              <p className="card-title">Progress Chart</p>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" tick={{ fill: '#7a7890', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#7a7890', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  {CHART_LINES.map((l) => (
                    <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color}
                      strokeWidth={2} dot={false} name={l.label} />
                  ))}
                </LineChart>
              </ResponsiveContainer>

              {/* Legend */}
              <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                {CHART_LINES.map((l) => (
                  <div key={l.key} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--muted)' }}>
                    <div style={{ width: 10, height: 3, background: l.color, borderRadius: 2 }} />
                    {l.label}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📊</div>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>Log at least 2 entries to see your progress chart</p>
            </div>
          )}

          <AIResult text={result} loading={loading} />
        </div>
      </div>

      {/* ── Log history ── */}
      {logs.length > 0 && (
        <div className="card">
          <p className="card-title">Log History ({logs.length} entries)</p>
          {[...logs].reverse().slice(0, 5).map((log) => (
            <div className="progress-entry" key={log.id}>
              <div className="progress-date">{log.date}</div>
              <div className="metric-row">
                {[['Speed', log.speed], ['Stamina', log.stamina], ['Strength', log.strength]].map(([k, v]) => (
                  <div className="metric-chip" key={k}>{k}: <span>{v}/10</span></div>
                ))}
              </div>
              {log.notes && (
                <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>{log.notes}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
