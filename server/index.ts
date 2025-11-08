import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './database'
import { ChatService } from './services/chatService'
import { GLMService } from './services/glmService'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(cors())
app.use(express.json())

// Initialize services
const glmService = new GLMService(
  process.env.GLM_API_KEY || '',
  process.env.GLM_API_URL || 'https://api.z.ai/api/paas/v4/chat/completions'
)
const chatService = new ChatService()

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  // Load chat history for session
  socket.on('load_history', async (sessionId: string) => {
    try {
      const history = await chatService.getSessionHistory(sessionId)
      socket.emit('chat_history', history)
    } catch (error) {
      console.error('Error loading history:', error)
      socket.emit('error', 'Failed to load chat history')
    }
  })

  // Handle user message
  socket.on('user_message', async ({ sessionId, message }) => {
    try {
      // Save user message
      const userMessage = await chatService.saveMessage(sessionId, {
        role: 'user',
        content: message,
        timestamp: new Date()
      })

      // Get conversation history
      const history = await chatService.getSessionHistory(sessionId)
      const conversationMessages = history.map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      // Stream AI response
      const stream = await glmService.streamChat(conversationMessages)

      let fullResponse = ''

      // Process stream
      for await (const chunk of stream) {
        if (chunk) {
          fullResponse += chunk
          socket.emit('ai_response_chunk', chunk)
        }
      }

      // Save complete AI response
      const aiMessage = await chatService.saveMessage(sessionId, {
        role: 'assistant',
        content: fullResponse,
        timestamp: new Date()
      })

      socket.emit('ai_response_complete', aiMessage.id)

    } catch (error) {
      console.error('Error processing message:', error)
      socket.emit('error', error instanceof Error ? error.message : 'An error occurred')
    }
  })

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// Connect to database and start server
const PORT = process.env.PORT || 3001

async function startServer() {
  try {
    await connectDB()
    console.log('Connected to database')

    httpServer.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
      console.log(`Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
