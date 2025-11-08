# BetWise AI - Conversational Sports Betting Chatbot

A sophisticated AI-powered sports betting assistant that provides intelligent match predictions, betting analysis, and value bet recommendations through a natural conversational interface.

## Features

- **Conversational AI Interface**: Natural language chat powered by GLM-4.6
- **Real-time Streaming**: Live AI responses with WebSocket communication
- **Match Predictions**: Probability-based predictions for Football, Cricket, Tennis, Basketball
- **Value Bet Detection**: Identify betting opportunities with positive expected value
- **Conversation Memory**: Maintains context across multiple messages
- **Responsible Gambling**: Built-in warnings and educational content
- **Beautiful UI**: Modern, responsive design with Tailwind CSS
- **Mobile-First**: Optimized for all devices

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js + Express** - API server
- **Socket.io** - WebSocket server
- **MongoDB + Mongoose** - Data persistence
- **GLM-4.6 API** - Conversational AI model

## Prerequisites

- Node.js 18+ and npm
- MongoDB (local or Atlas)
- GLM-4.6 API key from [z.ai](https://api.z.ai)

## Installation

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd eneba
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```bash
# GLM-4.6 API Configuration
GLM_API_KEY=your_glm_api_key_here
GLM_API_URL=https://api.z.ai/api/paas/v4/chat/completions

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/betwise-ai
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/betwise-ai

# Server Configuration
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Frontend Configuration
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### 3. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas** (free tier available at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas))

### 4. Run Development Servers

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## Usage

### Basic Conversation

Users can ask natural questions like:
- "What do you think about Manchester United vs Liverpool tomorrow?"
- "Should I bet on India in the next cricket match?"
- "What's the value in the Chelsea game?"
- "Give me predictions for Premier League this weekend"

### AI Response Format

The AI provides structured responses including:
- Match analysis with win probabilities
- Recommended bets with reasoning
- Confidence scores
- Risk warnings
- Value betting opportunities

## Project Structure

```
eneba/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ChatInterface.tsx  # Main chat container
│   ├── MessageBubble.tsx  # Individual messages
│   ├── ChatInput.tsx      # Message input field
│   ├── TypingIndicator.tsx
│   ├── PredictionCard.tsx
│   ├── SuggestedPrompts.tsx
│   └── ResponsibleGamblingBanner.tsx
├── server/                # Backend server
│   ├── index.ts          # Express + Socket.io server
│   ├── database.ts       # MongoDB models
│   └── services/
│       ├── glmService.ts # GLM-4.6 API integration
│       └── chatService.ts # Chat management
├── types/                # TypeScript definitions
│   └── index.ts
├── lib/                  # Utilities
└── public/              # Static assets
```

## API Integration

### GLM-4.6 Streaming

The application uses GLM-4.6's streaming API for real-time responses:

```typescript
const response = await fetch('https://api.z.ai/api/paas/v4/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model: 'glm-4.6',
    messages: conversationHistory,
    thinking: { type: 'enabled' },
    stream: true,
    temperature: 0.7,
    max_tokens: 2048
  })
})
```

### WebSocket Events

**Client → Server:**
- `load_history` - Load conversation history
- `user_message` - Send user message

**Server → Client:**
- `chat_history` - Historical messages
- `ai_response_chunk` - Streamed AI response
- `ai_response_complete` - Response finished
- `error` - Error messages

## Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_SOCKET_URL=https://your-backend-url.com`
4. Deploy

### Backend (Railway/Render)

**Railway:**
1. Create new project at [railway.app](https://railway.app)
2. Connect GitHub repository
3. Add environment variables
4. Deploy

**Render:**
1. Create new Web Service at [render.com](https://render.com)
2. Connect repository
3. Build Command: `npm install`
4. Start Command: `npm run server`
5. Add environment variables

### Database (MongoDB Atlas)

1. Create free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in environment variables

## Development

### Adding New Features

**1. Match Detection Service** (Future Enhancement):
```typescript
// server/services/matchDetectionService.ts
export class MatchDetectionService {
  detectMatches(userMessage: string) {
    // Parse team names, sports, dates
    // Fetch live odds from sports API
    // Return structured match data
  }
}
```

**2. Sports Data API Integration**:
- Use RapidAPI for live odds
- Integrate with The Odds API
- Add real-time match data

### Running Tests

```bash
npm test
```

### Linting

```bash
npm run lint
```

## Features Roadmap

- [ ] Live match odds integration
- [ ] Historical prediction tracking
- [ ] User accounts and saved predictions
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Advanced statistics visualization
- [ ] Betting slip management
- [ ] Push notifications for matches

## Responsible Gambling

This application promotes responsible gambling:
- ⚠️ Predictions are probabilistic, not guaranteed
- 📚 Educational content about betting concepts
- 🔗 Links to gambling support resources
- 🚫 No encouragement of reckless betting

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Open an issue on GitHub
- Contact: support@betwise-ai.com

## Acknowledgments

- GLM-4.6 by Zhipu AI
- Next.js team for the amazing framework
- Socket.io for real-time communication
- MongoDB for data persistence

---

**Disclaimer**: This application is for entertainment and educational purposes only. Gambling involves risk. Please bet responsibly and only with money you can afford to lose. If you or someone you know has a gambling problem, seek help at [BeGambleAware.org](https://www.begambleaware.org).
