import { MessageModel, SessionModel } from '../database'
import { Message } from '../../types'

export class ChatService {
  async getSessionHistory(sessionId: string, limit: number = 15): Promise<Message[]> {
    try {
      // Ensure session exists
      await this.ensureSession(sessionId)

      // Get messages, sorted by timestamp
      const messages = await MessageModel
        .find({ sessionId })
        .sort({ timestamp: 1 })
        .limit(limit)
        .lean()

      return messages.map(msg => ({
        id: msg._id.toString(),
        role: msg.role,
        content: msg.content,
        timestamp: msg.timestamp
      }))
    } catch (error) {
      console.error('Error fetching session history:', error)
      return []
    }
  }

  async saveMessage(
    sessionId: string,
    messageData: { role: string; content: string; timestamp: Date }
  ): Promise<Message> {
    try {
      // Ensure session exists
      await this.ensureSession(sessionId)

      // Create and save message
      const message = new MessageModel({
        sessionId,
        ...messageData
      })

      await message.save()

      // Update session's updatedAt
      await SessionModel.updateOne(
        { sessionId },
        { $set: { updatedAt: new Date() } }
      )

      return {
        id: message._id.toString(),
        role: message.role as 'user' | 'assistant' | 'system',
        content: message.content,
        timestamp: message.timestamp
      }
    } catch (error) {
      console.error('Error saving message:', error)
      throw new Error('Failed to save message')
    }
  }

  private async ensureSession(sessionId: string): Promise<void> {
    try {
      const session = await SessionModel.findOne({ sessionId })

      if (!session) {
        await SessionModel.create({
          sessionId,
          createdAt: new Date(),
          updatedAt: new Date()
        })
      }
    } catch (error) {
      console.error('Error ensuring session:', error)
    }
  }

  async clearOldSessions(hoursOld: number = 24): Promise<void> {
    try {
      const cutoffDate = new Date(Date.now() - hoursOld * 60 * 60 * 1000)

      await MessageModel.deleteMany({
        timestamp: { $lt: cutoffDate }
      })

      await SessionModel.deleteMany({
        updatedAt: { $lt: cutoffDate }
      })

      console.log(`Cleared sessions older than ${hoursOld} hours`)
    } catch (error) {
      console.error('Error clearing old sessions:', error)
    }
  }

  async getConversationContext(sessionId: string): Promise<Array<{ role: string; content: string }>> {
    const history = await this.getSessionHistory(sessionId, 10)
    return history.map(msg => ({
      role: msg.role,
      content: msg.content
    }))
  }
}
