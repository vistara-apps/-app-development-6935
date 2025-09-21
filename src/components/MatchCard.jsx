import React, { useState } from 'react'
import { Clock, TrendingUp, Users, Target } from 'lucide-react'

const MatchCard = ({ match, onPredictionClick }) => {
  const [showDetails, setShowDetails] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return 'text-red-400'
      case 'upcoming': return 'text-blue-400'
      case 'completed': return 'text-green-400'
      default: return 'text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'live': return <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
      case 'upcoming': return <Clock className="w-4 h-4" />
      case 'completed': return <Target className="w-4 h-4" />
      default: return null
    }
  }

  const formatTime = (dateTime) => {
    return new Date(dateTime).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="gradient-card p-4 rounded-xl transition-all duration-200 hover:shadow-lg">
      {/* Match Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {getStatusIcon(match.status)}
          <span className={`text-sm font-medium ${getStatusColor(match.status)}`}>
            {match.status === 'live' ? `${match.minute}'` : formatTime(match.dateTime)}
          </span>
        </div>
        <div className="text-xs text-gray-400">{match.league}</div>
      </div>

      {/* Teams */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-xs font-bold">
              {match.homeTeam.charAt(0)}
            </div>
            <span className="font-medium">{match.homeTeam}</span>
            {match.status === 'live' && (
              <span className="text-lg font-bold">{match.homeScore}</span>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-xs font-bold">
              {match.awayTeam.charAt(0)}
            </div>
            <span className="font-medium">{match.awayTeam}</span>
            {match.status === 'live' && (
              <span className="text-lg font-bold">{match.awayScore}</span>
            )}
          </div>
        </div>

        {/* AI Prediction */}
        <div className="text-right">
          <div className="text-xs text-gray-400 mb-1">AI Prediction</div>
          <div className="font-bold text-blue-400">{match.predictedWinner}</div>
          <div className="text-xs text-gray-400">{match.confidence}% confidence</div>
        </div>
      </div>

      {/* Live Momentum or Prediction Details */}
      {match.status === 'live' && (
        <div className="bg-black/20 rounded-lg p-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium flex items-center">
              <TrendingUp className="w-4 h-4 mr-1 text-green-400" />
              Live Momentum
            </span>
            <span className="text-sm text-green-400">+{match.momentumScore}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-blue-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${match.momentumScore}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="flex-1 btn-secondary text-sm"
        >
          {showDetails ? 'Hide Details' : 'View Details'}
        </button>
        {match.status === 'upcoming' && onPredictionClick && (
          <button 
            onClick={() => onPredictionClick(match)}
            className="flex-1 btn-primary text-sm"
          >
            Make Prediction
          </button>
        )}
      </div>

      {/* Expanded Details */}
      {showDetails && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400 mb-1">Form (Last 5)</div>
              <div className="flex space-x-1">
                {match.homeForm.map((result, idx) => (
                  <div 
                    key={idx} 
                    className={`w-5 h-5 rounded text-xs flex items-center justify-center ${
                      result === 'W' ? 'bg-green-600' : 
                      result === 'D' ? 'bg-yellow-600' : 'bg-red-600'
                    }`}
                  >
                    {result}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-gray-400 mb-1">Goals (Avg)</div>
              <div>{match.averageGoals}</div>
            </div>
          </div>
          
          {match.keyInsights && (
            <div className="mt-3">
              <div className="text-gray-400 mb-2">AI Insights</div>
              <div className="text-sm text-gray-300">{match.keyInsights}</div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default MatchCard