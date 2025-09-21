import React from 'react'
import { TrendingUp, Trophy, Target, Clock } from 'lucide-react'
import MatchCard from './MatchCard'
import { mockMatches } from '../data/mockData'

const Dashboard = ({ userPreferences, setActiveTab }) => {
  const upcomingMatches = mockMatches.filter(match => match.status === 'upcoming').slice(0, 3)
  const liveMatches = mockMatches.filter(match => match.status === 'live').slice(0, 2)

  const stats = [
    { 
      label: 'Prediction Accuracy', 
      value: '87%', 
      icon: Target, 
      color: 'from-green-500 to-emerald-500' 
    },
    { 
      label: 'Matches Predicted', 
      value: '156', 
      icon: Trophy, 
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      label: 'Active Leagues', 
      value: '8', 
      icon: TrendingUp, 
      color: 'from-purple-500 to-pink-500' 
    },
  ]

  return (
    <div className="pt-20 px-4 max-w-screen-xl mx-auto">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Welcome back!</h2>
        <p className="text-gray-400">Let's see what's happening in football today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="gradient-card p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Live Matches */}
      {liveMatches.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></div>
              Live Matches
            </h3>
            <button 
              onClick={() => setActiveTab('live')}
              className="text-blue-400 text-sm hover:text-blue-300"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {liveMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Predictions */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center">
            <Clock className="w-5 h-5 mr-2 text-blue-400" />
            Upcoming Predictions
          </h3>
          <button 
            onClick={() => setActiveTab('predictions')}
            className="text-blue-400 text-sm hover:text-blue-300"
          >
            View All
          </button>
        </div>
        <div className="space-y-4">
          {upcomingMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button 
          onClick={() => setActiveTab('predictions')}
          className="gradient-card p-6 rounded-xl text-left hover:scale-105 transition-transform"
        >
          <Trophy className="w-8 h-8 text-blue-400 mb-3" />
          <h4 className="font-semibold mb-2">AI Predictions</h4>
          <p className="text-sm text-gray-400">Get AI-powered match insights</p>
        </button>
        
        <button 
          onClick={() => setActiveTab('live')}
          className="gradient-card p-6 rounded-xl text-left hover:scale-105 transition-transform"
        >
          <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
          <h4 className="font-semibold mb-2">Live Momentum</h4>
          <p className="text-sm text-gray-400">Track real-time match flow</p>
        </button>
      </div>
    </div>
  )
}

export default Dashboard