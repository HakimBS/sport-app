import { useState } from 'react'
import AIResult from '../components/AIResult'
import { useClaude } from '../hooks/useClaude'
import { SPORTS, TRAINING_INTENSITIES, NUTRITION_GOALS } from '../utils/constants'

export default function Nutrition() {
  const [form, setForm] = useState({
    sport:     'Football',
    weight:    80,
    intensity: 'High',
    goal:      'Performance & muscle gain',
  })

  const { result, loading, run } = useClaude()
  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleGetPlan = () => {
    const prompt = `You are a sports nutritionist working with elite athletes. Create a complete daily nutrition plan.

Athlete:
Sport: ${form.sport}
Body weight: ${form.weight} kg
Training intensity: ${form.intensity}
Goal: ${form.goal}

Provide:
1. Daily calorie target with macros (protein / carbs / fats in grams)
2. Complete meal plan: pre-workout, breakfast, lunch, dinner, post-workout, and snacks
3. Each meal: specific foods, portions, and timing relative to training
4. Hydration protocol (including electrolytes)
5. 3 key supplement recommendations with dosing
6. Foods to strictly avoid for this sport / goal

Be specific with food choices, portion sizes, and timing. Make it practical and achievable.`
    run(prompt)
  }

  // Rough macro estimates shown before the AI response
  const intensityMultiplier = { Low: 3, Moderate: 4, High: 6, Elite: 8 }
  const macros = [
    { name: 'Protein', value: Math.round(form.weight * 2.2),  unit: 'g/day', color: 'var(--accent)' },
    { name: 'Carbs',   value: Math.round(form.weight * (intensityMultiplier[form.intensity] ?? 4)), unit: 'g/day', color: 'var(--purple)' },
    { name: 'Fats',    value: Math.round(form.weight * 1.2),  unit: 'g/day', color: 'var(--amber)' },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">NUTRITION <span>INTELLIGENCE</span></h1>
        <p className="page-sub">Performance-optimized meal plans built for your sport and body</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* ── Inputs ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <p className="card-title">Nutritional Profile</p>

            <div className="field">
              <label className="label">Sport</label>
              <select className="select" value={form.sport} onChange={(e) => set('sport', e.target.value)}>
                {SPORTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>

            <div className="field">
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label className="label">Body Weight</label>
                <span style={{ fontSize: 12, color: 'var(--accent)' }}>{form.weight} kg</span>
              </div>
              <div className="range-wrap">
                <input type="range" min="45" max="130" step="1" value={form.weight}
                  onChange={(e) => set('weight', Number(e.target.value))} />
              </div>
            </div>

            <div className="field">
              <label className="label">Training Intensity</label>
              <select className="select" value={form.intensity} onChange={(e) => set('intensity', e.target.value)}>
                {TRAINING_INTENSITIES.map((i) => <option key={i}>{i}</option>)}
              </select>
            </div>

            <div className="field">
              <label className="label">Nutrition Goal</label>
              <select className="select" value={form.goal} onChange={(e) => set('goal', e.target.value)}>
                {NUTRITION_GOALS.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>

          {/* Estimated macros preview */}
          <div className="card">
            <p className="card-title">Estimated Macro Targets</p>
            {macros.map((m) => (
              <div key={m.name} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 0', borderBottom: '1px solid var(--border)',
              }}>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>{m.name}</span>
                <span style={{ fontWeight: 600, color: m.color }}>{m.value} {m.unit}</span>
              </div>
            ))}
            <p style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10 }}>
              * Estimates based on body weight — AI will refine
            </p>
          </div>

          <button className="btn" onClick={handleGetPlan} disabled={loading}
            style={{ width: '100%', justifyContent: 'center' }}>
            {loading
              ? <><div className="spinner" /> Building Plan…</>
              : '🥗 Generate Meal Plan'}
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
