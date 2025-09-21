import React, { useState } from 'react'
import { Filter, Brain, TrendingUp } from 'lucide-react'
import MatchCard from './MatchCard'
import PredictionModal from './PredictionModal'
import { mockMatches } from '../data/mockData'

const MatchPredictions = ({ userPreferences }) => {
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [filterLeague, setFilterLeague] = useState('all')
  
  const upcomingMatches = mockMatches.filter(match => match.status === 'upcoming')
  const leagues = [...new Set(mockMatches.map(match => match.league))]

  const filteredMatches = filterLeague === 'all' 
    ? upcomingMatches 
    : upcomingMatches.filter(match => match.league === filterLeague)

  return (
    <div className="pt-20 px-4 max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <Brain className="w-7 h-7 mr-2 text-blue-400" />
            AI Predictions
          </h2>
          <p className="text-gray-400">Data-driven insights for upcoming matches</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center space-x-4 mb-6">
        <Filter className="w-5 h-5 text-gray-400" />
        <select 
          value={filterLeague} 
          onChange={(e) => setFilterLeague(e.target.value)}
          className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Leagues</option>
          {leagues.map(league => (
            <option key={league} value={league}>{league}</option>
          ))}
        </select>
      </div>

      {/* Prediction Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-2xl font-bold text-green-400">87%</div>
          <div className="text-sm text-gray-400">Success Rate</div>
        </div>
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-2xl font-bold text-blue-400">{filteredMatches.length}</div>
          <div className="text-sm text-gray-400">Available</div>
        </div>
        <div className="gradient-card p-4 rounded-xl col-span-2 sm:col-span-1">
          <div className="text-2xl font-bold text-purple-400">AI</div>
          <div className="text-sm text-gray-400">Powered</div>
        </div>
      </div>

      {/* Matches */}
      <div className="space-y-4">
        {filteredMatches.map(match => (
          <MatchCard 
            key={match.id} 
            match={match} 
            onPredictionClick={setSelectedMatch}
          />
        ))}
      </div>

      {/* Prediction Modal */}
      {selectedMatch && (
        <PredictionModal 
          match={selectedMatch}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </div>
  )
}

export default MatchPredictions