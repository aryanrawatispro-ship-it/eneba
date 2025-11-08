/**
 * Match Detection Service
 * Detects sports, teams, and match references from natural language input
 * This is a basic implementation that can be enhanced with:
 * - Live sports data APIs
 * - Machine learning models
 * - Historical match databases
 */

interface DetectedMatch {
  sport?: string
  homeTeam?: string
  awayTeam?: string
  date?: string
  confidence: number
}

export class MatchDetectionService {
  private teamKeywords = {
    football: {
      'premier league': [
        'Arsenal', 'Aston Villa', 'Brighton', 'Chelsea', 'Liverpool',
        'Manchester United', 'Man United', 'Manchester City', 'Man City',
        'Newcastle', 'Tottenham', 'Spurs', 'West Ham', 'Everton'
      ],
      'la liga': [
        'Barcelona', 'Real Madrid', 'Atletico Madrid', 'Sevilla',
        'Valencia', 'Villarreal', 'Athletic Bilbao'
      ],
      'bundesliga': [
        'Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'Leverkusen'
      ]
    },
    cricket: [
      'India', 'Australia', 'England', 'Pakistan', 'South Africa',
      'New Zealand', 'West Indies', 'Sri Lanka', 'Bangladesh'
    ],
    basketball: [
      'Lakers', 'Warriors', 'Celtics', 'Heat', 'Bucks', 'Nets',
      'Knicks', 'Bulls', 'Mavericks', 'Suns'
    ],
    tennis: [
      'Djokovic', 'Nadal', 'Federer', 'Alcaraz', 'Medvedev',
      'Tsitsipas', 'Rublev', 'Swiatek', 'Sabalenka'
    ]
  }

  detectMatch(message: string): DetectedMatch {
    const lowerMessage = message.toLowerCase()
    const result: DetectedMatch = { confidence: 0 }

    // Detect sport
    result.sport = this.detectSport(lowerMessage)

    // Detect teams based on sport
    if (result.sport === 'football') {
      const teams = this.detectFootballTeams(message)
      if (teams.length >= 2) {
        result.homeTeam = teams[0]
        result.awayTeam = teams[1]
        result.confidence = 0.8
      } else if (teams.length === 1) {
        result.homeTeam = teams[0]
        result.confidence = 0.5
      }
    } else if (result.sport === 'cricket') {
      const teams = this.detectCricketTeams(message)
      if (teams.length >= 2) {
        result.homeTeam = teams[0]
        result.awayTeam = teams[1]
        result.confidence = 0.8
      }
    }

    // Detect date references
    result.date = this.detectDate(lowerMessage)

    return result
  }

  private detectSport(message: string): string | undefined {
    const sportKeywords = {
      football: ['football', 'soccer', 'premier league', 'la liga', 'bundesliga', 'ucl', 'champions league'],
      cricket: ['cricket', 'test match', 'odi', 't20', 'ipl', 'world cup'],
      basketball: ['basketball', 'nba', 'lakers', 'warriors'],
      tennis: ['tennis', 'atp', 'wta', 'grand slam', 'wimbledon', 'us open']
    }

    for (const [sport, keywords] of Object.entries(sportKeywords)) {
      if (keywords.some(keyword => message.includes(keyword))) {
        return sport
      }
    }

    return 'football' // Default to football
  }

  private detectFootballTeams(message: string): string[] {
    const teams: string[] = []
    const allTeams = Object.values(this.teamKeywords.football).flat()

    for (const team of allTeams) {
      if (message.toLowerCase().includes(team.toLowerCase())) {
        teams.push(team)
      }
    }

    return teams
  }

  private detectCricketTeams(message: string): string[] {
    const teams: string[] = []

    for (const team of this.teamKeywords.cricket) {
      if (message.toLowerCase().includes(team.toLowerCase())) {
        teams.push(team)
      }
    }

    return teams
  }

  private detectDate(message: string): string | undefined {
    if (message.includes('today')) return 'today'
    if (message.includes('tomorrow')) return 'tomorrow'
    if (message.includes('weekend') || message.includes('saturday') || message.includes('sunday')) {
      return 'weekend'
    }
    if (message.includes('next')) return 'upcoming'

    return undefined
  }

  /**
   * Enhance system prompt with detected match context
   */
  enhancePromptWithContext(detectedMatch: DetectedMatch): string {
    if (detectedMatch.confidence < 0.5) {
      return ''
    }

    let context = '\n\nDetected Match Context:\n'

    if (detectedMatch.sport) {
      context += `Sport: ${detectedMatch.sport}\n`
    }

    if (detectedMatch.homeTeam && detectedMatch.awayTeam) {
      context += `Match: ${detectedMatch.homeTeam} vs ${detectedMatch.awayTeam}\n`
    } else if (detectedMatch.homeTeam) {
      context += `Team: ${detectedMatch.homeTeam}\n`
    }

    if (detectedMatch.date) {
      context += `Timeframe: ${detectedMatch.date}\n`
    }

    context += '\nUse this context to provide relevant betting analysis.'

    return context
  }
}
