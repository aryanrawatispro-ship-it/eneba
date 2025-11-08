import { useState } from 'react'

interface PredictionCardProps {
  content: string
}

export default function PredictionCard({ content }: PredictionCardProps) {
  const [showReasoning, setShowReasoning] = useState(false)

  // Simple parsing logic - in production, the backend would send structured data
  const extractProbability = (text: string, team: string): number => {
    const regex = new RegExp(`${team}.*?(\\d+)%`, 'i')
    const match = text.match(regex)
    return match ? parseInt(match[1]) : 0
  }

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-600 mt-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-blue-400">Match Prediction</h3>
        <span className="text-xs bg-green-600 text-white px-2 py-1 rounded-full">
          High Confidence
        </span>
      </div>

      {/* Prediction Visualization */}
      <div className="space-y-2 mb-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-300">Home Win</span>
            <span className="text-white font-semibold">45%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-300">Draw</span>
            <span className="text-white font-semibold">25%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-gray-500 h-2 rounded-full" style={{ width: '25%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-300">Away Win</span>
            <span className="text-white font-semibold">30%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '30%' }}></div>
          </div>
        </div>
      </div>

      {/* Recommended Bet */}
      <div className="bg-blue-900/30 border border-blue-700 rounded p-2 mb-2">
        <p className="text-xs text-blue-300">
          <strong>Recommended:</strong> Home Win @ 2.20 (Good Value)
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={() => setShowReasoning(!showReasoning)}
          className="flex-1 text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded transition-colors"
        >
          {showReasoning ? 'Hide' : 'Show'} Reasoning
        </button>
        <button className="flex-1 text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition-colors">
          Add to Betslip
        </button>
        <button className="text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded transition-colors">
          📋
        </button>
      </div>

      {/* Expandable Reasoning */}
      {showReasoning && (
        <div className="mt-3 pt-3 border-t border-gray-700">
          <h4 className="text-xs font-semibold text-gray-300 mb-2">Analysis Factors:</h4>
          <ul className="text-xs text-gray-400 space-y-1">
            <li className="flex items-start">
              <span className="mr-2">📈</span>
              <span>Home team on 5-game winning streak</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">🔥</span>
              <span>Strong home record (80% win rate)</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">⚠️</span>
              <span>Away team missing key players</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}
