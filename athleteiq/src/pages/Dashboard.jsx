import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'

const RADAR_DATA = [
  { subject: 'Speed',    A: 78 },
  { subject: 'Strength', A: 65 },
  { subject: 'Stamina',  A: 82 },
  { subject: 'Agility',  A: 71 },
  { subject: 'Recovery', A: 58 },
  { subject: 'Nutrition',A: 74 },
]

const PROGRESS_DATA = [
  { week: 'W1', score: 68 }, { week: 'W2', score: 73 },
  { week: 'W3', score: 71 }, { week: 'W4', score: 79 },
  { week: 'W5', score: 84 }, { week: 'W6', score: 88 },
  { week: 'W7', score: 92 },
]

const STATS = [
  { val: '92',    label: 'Performance Score', color: 'var(--accent)' },
  { val: 'LOW',   label: 'Injury Risk',        color: 'var(--success)' },
  { val: 'Wk 3', label: 'Training Plan',       color: 'var(--purple)' },
  { val: '2,840', label: 'Daily Calories',     color: 'var(--warn)' },
]

const TOOLTIP_STYLE = {
  background: '#18181f',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  color: '#e8e6f0',
}

const QUICK_ACTIONS = [
  ['🔬', 'Analyze Performance', 'analyzer'],
  ['🦵', 'Check Injury Risk',   'injury'],
  ['📅', 'Build Training Plan', 'training'],
  ['🥗', 'Get Nutrition Plan',  'nutrition'],
]

export default function Dashboard({ setPage }) {
  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">YOUR <span>COMMAND</span> CENTER</h1>
        <p className="page-sub">Overview of your athletic performance metrics</p>
      </div>

      {/* Stat cards */}
      <div className="grid-2" style={{ marginBottom: 16 }}>
        {STATS.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-val" style={{ color: s.color }}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <p className="card-title">Attribute Radar</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#7a7890', fontSize: 12 }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar name="You" dataKey="A" stroke="#c8f53a" fill="#c8f53a" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <p className="card-title">Progress Over Time</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={PROGRESS_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="week" tick={{ fill: '#7a7890', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#7a7890', fontSize: 12 }} axisLine={false} tickLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line type="monotone" dataKey="score" stroke="#c8f53a" strokeWidth={2.5} dot={{ fill: '#c8f53a', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick actions */}
      <div className="card" style={{ marginTop: 16 }}>
        <p className="card-title">Quick Actions</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {QUICK_ACTIONS.map(([icon, label, id]) => (
            <button key={id} className="btn-ghost" onClick={() => setPage(id)}>
              {icon} {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
