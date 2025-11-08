'use client'

import { useState } from 'react'

export default function ResponsibleGamblingBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-yellow-900/30 border-b border-yellow-700/50 px-4 py-2">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-500">⚠️</span>
          <p className="text-sm text-yellow-200">
            <strong>Gamble Responsibly:</strong> Betting predictions are for entertainment purposes only.
            Only bet what you can afford to lose.
            {' '}
            <a
              href="https://www.begambleaware.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-yellow-100"
            >
              Get help
            </a>
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-yellow-500 hover:text-yellow-400 transition-colors"
          aria-label="Close banner"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
