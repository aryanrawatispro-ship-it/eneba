interface SuggestedPromptsProps {
  onPromptClick: (prompt: string) => void
}

export default function SuggestedPrompts({ onPromptClick }: SuggestedPromptsProps) {
  const prompts = [
    {
      icon: '⚽',
      text: 'Show me today\'s best value bets',
      category: 'General'
    },
    {
      icon: '📊',
      text: 'Analyze Premier League matches this weekend',
      category: 'Football'
    },
    {
      icon: '🏏',
      text: 'What are your predictions for the next India cricket match?',
      category: 'Cricket'
    },
    {
      icon: '🎯',
      text: 'What\'s the safest bet this weekend?',
      category: 'General'
    },
    {
      icon: '🏀',
      text: 'Give me NBA betting insights for today',
      category: 'Basketball'
    },
    {
      icon: '🎾',
      text: 'Any value in upcoming tennis matches?',
      category: 'Tennis'
    },
  ]

  return (
    <div className="space-y-4">
      <p className="text-center text-gray-400 text-sm">Try asking:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onPromptClick(prompt.text)}
            className="group bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 hover:border-blue-500 rounded-xl p-4 text-left transition-all duration-200 hover:scale-105"
          >
            <div className="flex items-start space-x-3">
              <span className="text-2xl">{prompt.icon}</span>
              <div className="flex-1">
                <p className="text-white text-sm group-hover:text-blue-400 transition-colors">
                  {prompt.text}
                </p>
                <span className="text-xs text-gray-500 mt-1 inline-block">
                  {prompt.category}
                </span>
              </div>
              <svg
                className="w-5 h-5 text-gray-600 group-hover:text-blue-500 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
