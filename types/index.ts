export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}

export interface ChatSession {
  id: string
  userId?: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

export interface Prediction {
  matchId?: string
  homeTeam: string
  awayTeam: string
  sport: string
  homeWinProbability: number
  drawProbability?: number
  awayWinProbability: number
  recommendedBet: string
  confidence: number
  reasoning: string[]
  valueBets?: ValueBet[]
}

export interface ValueBet {
  type: string
  odds: number
  probability: number
  value: number
}

export interface MatchOdds {
  matchId: string
  homeTeam: string
  awayTeam: string
  sport: string
  date: string
  homeOdds: number
  drawOdds?: number
  awayOdds: number
  source: string
}

export interface GLMMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface GLMRequest {
  model: string
  messages: GLMMessage[]
  thinking?: {
    type: 'enabled'
  }
  stream: boolean
  temperature: number
  max_tokens: number
}

export interface GLMStreamChunk {
  id: string
  choices: Array<{
    delta: {
      content?: string
      role?: string
    }
    finish_reason?: string
  }>
}
