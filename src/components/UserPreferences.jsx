import React, { useState } from 'react'
import { X, Check, Star } from 'lucide-react'

const UserPreferences = ({ preferences, onUpdate, onClose }) => {
  const [localPrefs, setLocalPrefs] = useState(preferences)
  
  const availableTeams = [
    'Manchester United', 'Manchester City', 'Liverpool', 'Arsenal', 
    'Chelsea', 'Tottenham', 'Real Madrid', 'Barcelona', 'Bayern Munich',
    'Paris Saint-Germain', 'Juventus', 'AC Milan'
  ]
  
  const availableLeagues = [
    'Premier League', 'La Liga', 'Bundesliga', 'Serie A', 
    'Ligue 1', 'Champions League', 'Europa League'
  ]

  const toggleTeam = (team) => {
    setLocalPrefs(prev => ({
      ...prev,
      favoriteTeams: prev.favoriteTeams.includes(team)
        ? prev.favoriteTeams.filter(t => t !== team)
        : [...prev.favoriteTeams, team]
    }))
  }

  const toggleLeague = (league) => {
    setLocalPrefs(prev => ({
      ...prev,
      favoriteLeagues: prev.favoriteLeagues.includes(league)
        ? prev.favoriteLeagues.filter(l => l !== league)
        : [...prev.favoriteLeagues, league]
    }))
  }

  const handleSave = () => {
    onUpdate(localPrefs)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-white/10 p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Preferences</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Subscription Tier */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Subscription</h3>
          <div className="space-y-2">
            {['free', 'premium', 'pro'].map(tier => (
              <button
                key={tier}
                onClick={() => setLocalPrefs(prev => ({ ...prev, subscriptionTier: tier }))}
                className={`w-full p-3 rounded-lg text-left transition-colors ${
                  localPrefs.subscriptionTier === tier
                    ? 'bg-blue-600/30 border border-blue-500'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium capitalize">{tier}</div>
                    <div className="text-xs text-gray-400">
                      {tier === 'free' && 'Basic predictions'}
                      {tier === 'premium' && 'Advanced AI insights'}
                      {tier === 'pro' && 'Real-time momentum + all features'}
                    </div>
                  </div>
                  {localPrefs.subscriptionTier === tier && (
                    <Check className="w-5 h-5 text-blue-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Favorite Teams */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Favorite Teams</h3>
          <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto">
            {availableTeams.map(team => (
              <button
                key={team}
                onClick={() => toggleTeam(team)}
                className={`p-2 rounded-lg text-left text-sm transition-colors ${
                  localPrefs.favoriteTeams.includes(team)
                    ? 'bg-green-600/30 border border-green-500'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{team}</span>
                  {localPrefs.favoriteTeams.includes(team) && (
                    <Star className="w-4 h-4 text-green-400 fill-current" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Favorite Leagues */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Favorite Leagues</h3>
          <div className="space-y-2">
            {availableLeagues.map(league => (
              <button
                key={league}
                onClick={() => toggleLeague(league)}
                className={`w-full p-2 rounded-lg text-left text-sm transition-colors ${
                  localPrefs.favoriteLeagues.includes(league)
                    ? 'bg-blue-600/30 border border-blue-500'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{league}</span>
                  {localPrefs.favoriteLeagues.includes(league) && (
                    <Check className="w-4 h-4 text-blue-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <button 
          onClick={handleSave}
          className="w-full btn-primary"
        >
          Save Preferences
        </button>
      </div>
    </div>
  )
}

export default UserPreferences