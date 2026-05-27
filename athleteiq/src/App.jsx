import { useState } from 'react'
import Sidebar from './components/Sidebar'
import './components/Sidebar.css'

import Dashboard       from './pages/Dashboard'
import Analyzer        from './pages/Analyzer'
import InjuryPredictor from './pages/InjuryPredictor'
import TrainingPlan    from './pages/TrainingPlan'
import Nutrition       from './pages/Nutrition'
import Progress        from './pages/Progress'

const PAGES = {
  dashboard: Dashboard,
  analyzer:  Analyzer,
  injury:    InjuryPredictor,
  training:  TrainingPlan,
  nutrition: Nutrition,
  progress:  Progress,
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const PageComponent = PAGES[page] ?? Dashboard

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} />
      <main className="main">
        <PageComponent setPage={setPage} />
      </main>
    </div>
  )
}
