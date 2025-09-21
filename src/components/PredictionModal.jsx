import React, { useState } from 'react'
import { X, Brain, TrendingUp, Users, Target } from 'lucide-react'

const PredictionModal = ({ match, onClose }) => {
  const [userPrediction, setUserPrediction] = useState('')
  const [confidence, setConfidence] = useState(50)
  
  const handleSubmit = () => {
    // Save user prediction
    console.log('User prediction:', { match: match.id, prediction: userPrediction, confidence })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-white/10 p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Match Prediction</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Match Info */}
        <div className="gradient-card p-4 rounded-lg mb-6">
          <div className="text-center mb-4">
            <div className="text-sm text-gray-400 mb-2">{match.league}</div>
            <div className="text-lg font-semibold">{match.homeTeam} vs {match.awayTeam}</div>
            <div className="text-sm text-gray-400">
              {new Date(match.dateTime).toLocaleString()}
            </div>
          </div>
        </div>

        {/* AI Analysis */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex items-center">
            <Brain className="w-5 h-5 mr-2 text-blue-400" />
            AI Analysis
          </h3>
          
          <div className="space-y-3">
            <div className="gradient-card p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Predicted Winner</span>
                <span className="text-blue-400 font-semibold">{match.predictedWinner}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Confidence</span>
                <span className="text-sm text-green-400">{match.confidence}%</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-black/20 p-3 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">Goals Expected</div>
                <div className="font-semibold">{match.averageGoals}</div>
              </div>
              <div className="bg-black/20 p-3 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">Key Factor</div>
                <div className="font-semibold text-sm">Home Advantage</div>
              </div>
            </div>
          </div>
        </div>

        {/* User Prediction */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3 flex items-center">
            <Target className="w-5 h-5 mr-2 text-green-400" />
            Your Prediction
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Winner</label>
              <div className="grid grid-cols-3 gap-2">
                {[match.homeTeam, 'Draw', match.awayTeam].map(option => (
                  <button
                    key={option}
                    onClick={() => setUserPrediction(option)}
                    className={`p-3 rounded-lg text-sm font-medium transition-colors ${
                      userPrediction === option
                        ? 'bg-blue-600/30 border border-blue-500 text-blue-400'
                        : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Confidence: {confidence}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={confidence}
                onChange={(e) => setConfidence(e.target.value)}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>

        {/* Comparison */}
        {userPrediction && (
          <div className="mb-6 gradient-card p-4 rounded-lg">
            <h4 className="font-medium mb-3">AI vs Your Prediction</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-400">AI: {match.predictedWinner}</span>
                <span className="text-blue-400">{match.confidence}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-green-400">You: {userPrediction}</span>
                <span className="text-green-400">{confidence}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button 
            onClick={onClose}
            className="flex-1 btn-secondary"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={!userPrediction}
            className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Prediction
          </button>
        </div>
      </div>
    </div>
  )
}

export default PredictionModal