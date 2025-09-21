import React, { useState, useEffect } from 'react'
import AppHeader from './components/AppHeader'
import Dashboard from './components/Dashboard'
import MatchPredictions from './components/MatchPredictions'
import LiveMatches from './components/LiveMatches'
import PersonalizedFeed from './components/PersonalizedFeed'
import UserPreferences from './components/UserPreferences'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [userPreferences, setUserPreferences] = useState({
    favoriteTeams: [],
    favoriteLeagues: [],
    subscriptionTier: 'free'
  })
  const [showPreferences, setShowPreferences] = useState(false)

  useEffect(() => {
    // Simulate loading user preferences
    const savedPrefs = localStorage.getItem('footyForecastPrefs')
    if (savedPrefs) {
      setUserPreferences(JSON.parse(savedPrefs))
    }
  }, [])

  const updatePreferences = (newPrefs) => {
    setUserPreferences(newPrefs)
    localStorage.setItem('footyForecastPrefs', JSON.stringify(newPrefs))
  }

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'predictions':
        return <MatchPredictions userPreferences={userPreferences} />
      case 'live':
        return <LiveMatches userPreferences={userPreferences} />
      case 'feed':
        return <PersonalizedFeed userPreferences={userPreferences} />
      default:
        return <Dashboard userPreferences={userPreferences} setActiveTab={setActiveTab} />
    }
  }

  return (
    <div className="min-h-screen">
      <AppHeader 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onShowPreferences={() => setShowPreferences(true)}
      />
      
      <main className="pb-20">
        {renderActiveComponent()}
      </main>

      {showPreferences && (
        <UserPreferences
          preferences={userPreferences}
          onUpdate={updatePreferences}
          onClose={() => setShowPreferences(false)}
        />
      )}
    </div>
  )
}

export default App