import React, { useState } from 'react'
import LandingPage from './components/LandingPage'
import ValidatorPage from './components/ValidatorPage'
import DashboardPage from './components/DashboardPage'
import Navigation from './components/Navigation'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage !== 'landing' && (
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}
      <main>
        {currentPage === 'landing' && <LandingPage setCurrentPage={setCurrentPage} />}
        {currentPage === 'validator' && <ValidatorPage />}
        {currentPage === 'dashboard' && <DashboardPage />}
      </main>
    </div>
  )
}

export default App
