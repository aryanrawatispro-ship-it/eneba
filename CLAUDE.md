Build a conversational sports betting AI chatbot web application with the following specifications:

TECH STACK:
- Frontend: React or Next.js with TypeScript
- Backend: Node.js with Express
- AI Model: GLM-4.6 API (conversational mode with message history)
- Database: MongoDB or PostgreSQL (for chat history persistence)
- WebSocket: Socket.io for real-time chat
- Styling: Tailwind CSS with chat UI components

CONVERSATIONAL INTERFACE DESIGN:

1. Chat Interface:
   - Clean chat bubble layout (user messages on right, AI on left)
   - Typing indicator when AI is thinking
   - Message timestamps
   - Chat history scrollable view
   - Input field with send button and Enter key support
   - Voice input option (Web Speech API)
   - Mobile-first responsive design

2. Natural Language Understanding:
   Users can ask questions naturally like:
   - "What do you think about Manchester United vs Liverpool tomorrow?"
   - "Should I bet on India in the next cricket match?"
   - "What's the value in the Chelsea game?"
   - "Give me predictions for Premier League this weekend"
   - "Explain why you think Barcelona will win"
   - "What are the best bets today?"

3. Conversational Context:
   - Maintain conversation history (last 10-15 messages)
   - Remember match context across messages
   - Follow-up question support: "What about the over/under?" after initial prediction
   - Reference previous predictions: "How confident are you compared to last match?"

GLM-4.6 CONVERSATIONAL IMPLEMENTATION:

System Prompt for Chat Mode:
"You are BetWise AI, a friendly and expert sports betting analyst chatbot. You help users make informed betting decisions through natural conversation.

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
- Provide financial advice beyond betting analysis"

MESSAGE HISTORY STRUCTURE:
{
  "messages": [
    {"role": "system", "content": "[System prompt above]"},
    {"role": "user", "content": "What do you think about Arsenal vs City?"},
    {"role": "assistant", "content": "[Previous AI response with prediction]"},
    {"role": "user", "content": "What about the over/under goals?"}
  ],
  "thinking": {"type": "enabled"},
  "stream": true,
  "temperature": 0.7,
  "max_tokens": 2048
}

BACKEND ARCHITECTURE:

1. Chat Endpoint (POST /api/chat):
   - Receive user message
   - Fetch conversation history from DB
   - Append new user message to history
   - Send full conversation context to GLM-4.6 API
   - Stream AI response back to frontend
   - Save message pair to DB

2. Match Detection & Data Enrichment:
   - Parse user message for team names, sports, dates
   - If match detected, fetch odds from RapidAPI or similar
   - Inject match context into system prompt dynamically
   - Example: "Current odds: Man United 2.5, Draw 3.2, Liverpool 2.8"

3. Conversation Memory:
   - Store chat sessions by user ID or session ID
   - Retrieve last 10-15 messages for context
   - Clear old conversations after 24 hours
   - Export chat history feature

4. Streaming Implementation:
   Set "stream": true in GLM-4.6 API request
   Use Server-Sent Events (SSE) to stream response word-by-word
   Display typing effect in frontend

FRONTEND FEATURES:

1. Chat Window:
   - Message bubbles with markdown support
   - Prediction cards with visual hierarchy:
     * Team names with logos
     * Probability bars (visual)
     * Confidence score badge
     * "Show reasoning" expandable section
   - Quick action buttons: "More predictions", "Explain", "Alternative bets"

2. Suggested Prompts:
   Display prompt chips for first-time users:
   - "Show me today's best value bets"
   - "Analyze Premier League matches"
   - "What's the safest bet this weekend?"

3. Match Cards in Chat:
   When AI provides predictions, render interactive cards:
   - Team names with current form
   - Prediction probabilities (visual progress bars)
   - Recommended bet highlighted
   - "Add to betslip" button
   - Copy prediction button

4. Sidebar Features:
   - "Today's Matches" quick access
   - Saved predictions
   - Prediction accuracy tracker
   - Settings (sports preferences, risk tolerance)

INTELLIGENT FEATURES:

1. Multi-turn Conversations:
   User: "Who wins Man United vs Liverpool?"
   AI: [Provides prediction]
   User: "What if Salah is injured?"
   AI: [Updates prediction with injury context]

2. Clarification Questions:
   User: "Bet on City?"
   AI: "I see Manchester City has multiple upcoming matches. Which one are you asking about?
        - vs Arsenal (Nov 10)
        - vs Brighton (Nov 15)"

3. Proactive Suggestions:
   After prediction, AI can say:
   "By the way, the Liverpool vs Chelsea match tomorrow also looks interesting. Want me to analyze it?"

4. Educational Mode:
   User: "Why is that a value bet?"
   AI: [Explains implied probability vs true probability concept]

RESPONSIBLE GAMBLING FEATURES:
- Warning banners about risks
- Links to gambling support resources
- "Set betting limit" reminder
- No promotion of irresponsible betting

API INTEGRATION CODE STRUCTURE:

async function sendChatMessage(userMessage, conversationHistory) {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...conversationHistory.slice(-10), // Last 10 messages
    { role: "user", content: userMessage }
  ];

  const response = await fetch('https://api.z.ai/api/paas/v4/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'glm-4.6',
      messages: messages,
      thinking: { type: 'enabled' },
      stream: true,
      temperature: 0.7,
      max_tokens: 2048
    })
  });

  return response; // Stream to frontend
}

DEPLOYMENT:
- Backend: Railway/Render with WebSocket support
- Frontend: Vercel
- Database: MongoDB Atlas (free tier) or Supabase
- Environment variables for API keys

Start by implementing the chat interface, then GLM-4.6 streaming integration, followed by conversation memory and match detection features.
