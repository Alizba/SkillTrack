import { useState } from 'react'
import { Routes, Route , Navigate} from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import Learnings from './pages/Learnings'
import DailyLog from './pages/DailyLog'
import Insights from './pages/Insights'

function App() {

  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/learnings" element={<Learnings />} />
          <Route path="/dailylog" element={<DailyLog />} />
          <Route path="/insights" element={<Insights />} />
        </Route>
      </Routes>

    </div>
  )
}

export default App
