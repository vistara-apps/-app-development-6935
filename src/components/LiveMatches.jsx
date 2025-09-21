import React, { useState, useEffect } from 'react'
import { Radio, TrendingUp, Zap } from 'lucide-react'
import MatchCard from './MatchCard'
import { mockMatches } from '../data/mockData'

const LiveMatches = ({ userPreferences }) => {
  const [liveMatches, setLiveMatches] = useState([])
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const matches = mockMatches.filter(match => match.status === 'live')
    setLiveMatches(matches)
  }, [])

  const refreshData = async () => {
    setRefreshing(true)
    // Simulate API call
    setTimeout(() => {
      setLiveMatches(prev => prev.map(match => ({
        ...match,
        momentumScore: Math.min(100, Math.max(0, match.momentumScore + (Math.random() - 0.5) * 20)),
        minute: match.minute + 1
      })))
      setRefreshing(false)
    }, 1000)
  }

  return (
    <div className="pt-20 px-4 max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <Radio className="w-7 h-7 mr-2 text-red-400" />
            Live Matches
          </h2>
          <p className="text-gray-400">Real-time momentum tracking</p>
        </div>
        
        <button 
          onClick={refreshData}
          disabled={refreshing}
          className="btn-primary flex items-center space-x-2"
        >
          <Zap className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="gradient-card p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-red-400">{liveMatches.length}</div>
              <div className="text-sm text-gray-400">Live Now</div>
            </div>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-2xl font-bold text-green-400">
            {liveMatches.reduce((acc, match) => acc + (match.homeScore || 0) + (match.awayScore || 0), 0)}
          </div>
          <div className="text-sm text-gray-400">Total Goals</div>
        </div>
        
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-2xl font-bold text-blue-400">
            {liveMatches.length > 0 ? Math.round(liveMatches.reduce((acc, match) => acc + match.momentumScore, 0) / liveMatches.length) : 0}%
          </div>
          <div className="text-sm text-gray-400">Avg Momentum</div>
        </div>
      </div>

      {/* Live Matches */}
      {liveMatches.length > 0 ? (
        <div className="space-y-4">
          {liveMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Radio className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Live Matches</h3>
          <p className="text-gray-400 mb-4">Check back soon for live match coverage</p>
          <button className="btn-primary">View Upcoming</button>
        </div>
      )}

      {/* Momentum Explanation */}
      <div className="mt-8 gradient-card p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-3 flex items-center">
          <TrendingUp className="w-5 h-5 mr-2 text-blue-400" />
          Understanding Momentum
        </h3>
        <div className="text-sm text-gray-300 space-y-2">
          <p>• <strong>Momentum Score</strong>: Real-time analysis of team performance and game flow</p>
          <p>• <strong>Factors</strong>: Possession, shots, key passes, defensive actions</p>
          <p>• <strong>Updates</strong>: Refreshed every 30 seconds during live matches</p>
        </div>
      </div>
    </div>
  )
}

export default LiveMatches