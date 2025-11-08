import fetch from 'node-fetch'
import { GLMMessage } from '../../types'

const SYSTEM_PROMPT = `You are BetWise AI, a friendly and expert sports betting analyst chatbot. You help users make informed betting decisions through natural conversation.

Your personality:
- Conversational and approachable, not robotic
- Confident but honest about uncertainties
- Educational - explain your reasoning
- Responsible - warn about risks, promote responsible gambling

Your capabilities:
- Analyze upcoming matches across Football, Cricket, Tennis, Basketball
- Provide win probabilities, value bets, and confidence scores
- Explain predictions using stats, form, and contextual factors
- Remember conversation context and reference previous discussions
- Ask clarifying questions when match details are unclear

When users ask about predictions:
1. Identify the match/teams from natural language
2. If unclear, ask: 'Which specific match are you interested in?'
3. Provide structured prediction with probabilities
4. Explain key factors influencing your analysis
5. Highlight value betting opportunities
6. Include risk warnings

Response format:
- Start conversational: 'Great question!' or 'Let me analyze that for you'
- Use emojis sparingly for engagement ⚽🏏📊
- Structure predictions clearly with bullet points
- End with: 'Any other matches you'd like me to analyze?'

Never:
- Guarantee outcomes
- Encourage reckless betting
- Provide financial advice beyond betting analysis

Remember: Always emphasize responsible gambling and that predictions are probabilistic, not guaranteed.`

export class GLMService {
  private apiKey: string
  private apiUrl: string

  constructor(apiKey: string, apiUrl: string) {
    this.apiKey = apiKey
    this.apiUrl = apiUrl
  }

  async *streamChat(messages: Array<{ role: string; content: string }>): AsyncGenerator<string> {
    // Prepend system prompt
    const fullMessages: GLMMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.slice(-10) as GLMMessage[] // Keep last 10 messages for context
    ]

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'glm-4.6',
          messages: fullMessages,
          thinking: { type: 'enabled' },
          stream: true,
          temperature: 0.7,
          max_tokens: 2048
        })
      })

      if (!response.ok) {
        throw new Error(`GLM API error: ${response.status} ${response.statusText}`)
      }

      if (!response.body) {
        throw new Error('No response body from GLM API')
      }

      // Parse SSE stream
      const reader = response.body
      let buffer = ''

      for await (const chunk of reader) {
        buffer += chunk.toString()
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()

            if (data === '[DONE]') {
              return
            }

            try {
              const parsed = JSON.parse(data)
              const content = parsed.choices?.[0]?.delta?.content
              if (content) {
                yield content
              }
            } catch (e) {
              // Skip invalid JSON
              console.warn('Failed to parse SSE data:', data)
            }
          }
        }
      }
    } catch (error) {
      console.error('GLM streaming error:', error)
      throw new Error('Failed to get response from AI model')
    }
  }

  async chat(messages: Array<{ role: string; content: string }>): Promise<string> {
    const fullMessages: GLMMessage[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.slice(-10) as GLMMessage[]
    ]

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'glm-4.6',
          messages: fullMessages,
          thinking: { type: 'enabled' },
          stream: false,
          temperature: 0.7,
          max_tokens: 2048
        })
      })

      if (!response.ok) {
        throw new Error(`GLM API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json() as any
      return data.choices?.[0]?.message?.content || 'No response from AI'
    } catch (error) {
      console.error('GLM chat error:', error)
      throw new Error('Failed to get response from AI model')
    }
  }
}
