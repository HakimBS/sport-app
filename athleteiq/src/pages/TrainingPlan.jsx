import { useState } from 'react'
import AIResult from '../components/AIResult'
import { useClaude } from '../hooks/useClaude'
import { SPORTS, getPositions, EXPERIENCE_LEVELS } from '../utils/constants'

export default function TrainingPlan() {
  const [form, setForm] = useState({
    sport:    'Football',
    position: 'Quarterback',
    level:    'Intermediate',
    goal:     'Increase speed and agility',
    weeks:    4,
  })

  const { result, loading, run } = useClaude()
  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleBuild = () => {
    const prompt = `You are an elite strength and conditioning coach. Build a detailed ${form.weeks}-week training plan.

Athlete:
Sport: ${form.sport}, Position: ${form.position}, Experience level: ${form.level}
Primary goal: ${form.goal}

Provide a week-by-week training plan with:
- Weekly theme / focus
- Monday through Sunday schedule (rest days included)
- Each session: duration, exercises with sets / reps, and intensity notes
- Progressive overload strategy across the weeks
- Recovery protocols

Format each week clearly as "WEEK 1: [Theme]" etc.
Be specific with exercises, sets, reps, and rest periods. Tailor everything to the sport and position.`
    run(prompt)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">SMART <span>TRAINING</span> PLAN</h1>
        <p className="page-sub">Week-by-week periodized training tailored to your sport and goals</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* ── Inputs ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <p className="card-title">Plan Configuration</p>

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
              <label className="label">Experience Level</label>
              <select className="select" value={form.level} onChange={(e) => set('level', e.target.value)}>
                {EXPERIENCE_LEVELS.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>

            <div className="field">
              <label className="label">Primary Training Goal</label>
              <input className="input" value={form.goal}
                onChange={(e) => set('goal', e.target.value)}
                placeholder="e.g. Increase speed and agility…" />
            </div>

            <div className="field">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="label">Plan Duration</label>
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>{form.weeks} weeks</span>
              </div>
              <div className="range-wrap">
                <input type="range" min="1" max="12" step="1" value={form.weeks}
                  onChange={(e) => set('weeks', Number(e.target.value))} />
              </div>
            </div>
          </div>

          <button className="btn" onClick={handleBuild} disabled={loading}
            style={{ width: '100%', justifyContent: 'center' }}>
            {loading
              ? <><div className="spinner" /> Building Plan…</>
              : '📅 Generate Training Plan'}
          </button>
        </div>

        {/* ── Result ── */}
        <div>
          <AIResult text={result} loading={loading} />
        </div>
      </div>
    </div>
  )
}
