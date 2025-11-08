import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/betwise-ai'

export async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    throw error
  }
}

// Message Schema
const messageSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  role: {
    type: String,
    enum: ['user', 'assistant', 'system'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
})

// Add index for efficient queries
messageSchema.index({ sessionId: 1, timestamp: 1 })

// Create TTL index to auto-delete old messages after 24 hours
messageSchema.index({ timestamp: 1 }, { expireAfterSeconds: 86400 })

export const MessageModel = mongoose.models.Message || mongoose.model('Message', messageSchema)

// Session Schema
const sessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  userId: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

export const SessionModel = mongoose.models.Session || mongoose.model('Session', sessionSchema)
