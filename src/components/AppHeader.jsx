import React from 'react'
import { Trophy, TrendingUp, Rss, Settings, Home } from 'lucide-react'

const AppHeader = ({ activeTab, setActiveTab, onShowPreferences }) => {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'predictions', label: 'Predictions', icon: Trophy },
    { id: 'live', label: 'Live', icon: TrendingUp },
    { id: 'feed', label: 'Feed', icon: Rss },
  ]

  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 to-blue-900/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gradient">FootyForecast</h1>
          </div>
          
          <button 
            onClick={onShowPreferences}
            className="p-2 rounded-lg glass-effect hover:bg-white/10 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 to-blue-900/95 backdrop-blur-md border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 py-2">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : ''}`} />
                  <span className="text-xs mt-1 font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>
    </>
  )
}

export default AppHeader