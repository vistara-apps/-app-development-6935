import React, { useState } from 'react'
import { Rss, Heart, Share2, ExternalLink } from 'lucide-react'
import { mockNews } from '../data/mockData'

const PersonalizedFeed = ({ userPreferences }) => {
  const [savedArticles, setSavedArticles] = useState([])
  
  const toggleSave = (articleId) => {
    setSavedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    )
  }

  const getRelevantNews = () => {
    // Filter news based on user preferences
    if (userPreferences.favoriteTeams.length === 0) return mockNews
    
    return mockNews.filter(article => 
      userPreferences.favoriteTeams.some(team => 
        article.tags.includes(team) || article.title.includes(team)
      )
    )
  }

  const relevantNews = getRelevantNews()

  return (
    <div className="pt-20 px-4 max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold flex items-center mb-2">
          <Rss className="w-7 h-7 mr-2 text-green-400" />
          Your Feed
        </h2>
        <p className="text-gray-400">Personalized football content just for you</p>
      </div>

      {/* Feed Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-xl font-bold text-blue-400">{relevantNews.length}</div>
          <div className="text-xs text-gray-400">New Articles</div>
        </div>
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-xl font-bold text-green-400">{userPreferences.favoriteTeams.length}</div>
          <div className="text-xs text-gray-400">Teams Followed</div>
        </div>
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-xl font-bold text-purple-400">{savedArticles.length}</div>
          <div className="text-xs text-gray-400">Saved</div>
        </div>
        <div className="gradient-card p-4 rounded-xl">
          <div className="text-xl font-bold text-red-400">Live</div>
          <div className="text-xs text-gray-400">Updates</div>
        </div>
      </div>

      {/* News Feed */}
      <div className="space-y-4">
        {relevantNews.map(article => (
          <div key={article.id} className="gradient-card p-6 rounded-xl">
            {/* Article Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xs text-blue-400 bg-blue-400/20 px-2 py-1 rounded">
                    {article.source}
                  </span>
                  <span className="text-xs text-gray-400">{article.timeAgo}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 leading-tight">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-2">
                  {article.summary}
                </p>
              </div>
              
              {article.image && (
                <div className="ml-4 flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'flex'
                      }}
                    />
                    <div className="hidden w-full h-full rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 items-center justify-center">
                      <Rss className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.slice(0, 3).map(tag => (
                <span 
                  key={tag} 
                  className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => toggleSave(article.id)}
                  className={`flex items-center space-x-1 text-sm transition-colors ${
                    savedArticles.includes(article.id) 
                      ? 'text-red-400' 
                      : 'text-gray-400 hover:text-red-400'
                  }`}
                >
                  <Heart 
                    className={`w-4 h-4 ${savedArticles.includes(article.id) ? 'fill-current' : ''}`} 
                  />
                  <span>Save</span>
                </button>
                
                <button className="flex items-center space-x-1 text-sm text-gray-400 hover:text-blue-400 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
              
              <button className="flex items-center space-x-1 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                <span>Read More</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Content State */}
      {relevantNews.length === 0 && (
        <div className="text-center py-12">
          <Rss className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Personalized Content</h3>
          <p className="text-gray-400 mb-4">Add your favorite teams to see relevant news</p>
          <button className="btn-primary">Add Teams</button>
        </div>
      )}
    </div>
  )
}

export default PersonalizedFeed