import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import AIResult from '../components/AIResult'
import { useClaude } from '../hooks/useClaude'
import { SPORTS, getPositions } from '../utils/constants'

const TOOLTIP_STYLE = {
  background: '#18181f',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  color: '#e8e6f0',
}

export default function Analyzer() {
  const [form, setForm] = useState({
    sport:    'Football',
    position: 'Quarterback',
    age:      '22',
    speed:    7,
    stamina:  6,
    strength: 6,
    hours:    10,
  })

  const { result, loading, run } = useClaude()

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleAnalyze = () => {
    const prompt = `You are an elite sports scientist. Analyze this athlete:
Sport: ${form.sport}, Position: ${form.position}, Age: ${form.age}
Self-rated metrics (1–10): Speed: ${form.speed}, Stamina: ${form.stamina}, Strength: ${form.strength}
Weekly training hours: ${form.hours}

Provide a deep, structured performance analysis with:
1. Overall assessment (2–3 sentences)
2. Key strengths (2 points)
3. Critical weaknesses to address (3 points with specific fixes)
4. Priority training focus for the next 4 weeks
5. One elite-level technique insight specific to their position

Be direct, specific, and data-driven. Tailor everything to the athlete's sport and position.`
    run(prompt)
  }

  const barData = [
    { name: 'Speed',    value: form.speed   * 10 },
    { name: 'Stamina',  value: form.stamina * 10 },
    { name: 'Strength', value: form.strength * 10 },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">PERFORMANCE <span>ANALYZER</span></h1>
        <p className="page-sub">Deep AI breakdown of your athletic metrics and improvement path</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* ── Left column: inputs ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Profile */}
          <div className="card">
            <p className="card-title">Athlete Profile</p>
            <div className="grid-2">
              <div className="field">
                <label className="label">Sport</label>
                <select className="select" value={form.sport} onChange={(e) => set('sport', e.target.value)}>
                  {SPORTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="field">
                <label className="label">Position</label>
                <select className="select" value={form.position} onChange={(e) => set('position', e.target.value)}>
                  {getPositions(form.sport).map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label className="label">Age</label>
              <input className="input" type="number" value={form.age} min="14" max="50"
                onChange={(e) => set('age', e.target.value)} />
            </div>
          </div>

          {/* Sliders */}
          <div className="card">
            <p className="card-title">Self-Assessment (1–10)</p>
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
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="label">Weekly Training Hours</label>
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>{form.hours}h</span>
              </div>
              <div className="range-wrap">
                <input type="range" min="1" max="30" step="1" value={form.hours}
                  onChange={(e) => set('hours', Number(e.target.value))} />
              </div>
            </div>
          </div>

          <button className="btn" onClick={handleAnalyze} disabled={loading}
            style={{ width: '100%', justifyContent: 'center' }}>
            {loading
              ? <><div className="spinner" /> Analyzing…</>
              : '⚡ Analyze My Performance'}
          </button>
        </div>

        {/* ── Right column: chart + result ── */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <p className="card-title">Metric Snapshot</p>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={barData} layout="vertical">
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#7a7890', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#7a7890', fontSize: 12 }} axisLine={false} tickLine={false} width={60} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Bar dataKey="value" fill="#c8f53a" fillOpacity={0.8} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <AIResult text={result} loading={loading} />
        </div>
      </div>
    </div>
  )
}
