'use client'

import { useState, useEffect, useRef } from 'react'
import { io, Socket } from 'socket.io-client'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput'
import TypingIndicator from './TypingIndicator'
import SuggestedPrompts from './SuggestedPrompts'
import ResponsibleGamblingBanner from './ResponsibleGamblingBanner'
import { Message } from '@/types'

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [socket, setSocket] = useState<Socket | null>(null)
  const [sessionId, setSessionId] = useState<string>('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize socket connection
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001'
    const newSocket = io(socketUrl)

    newSocket.on('connect', () => {
      console.log('Connected to server')
      // Generate or retrieve session ID
      const storedSessionId = localStorage.getItem('sessionId') ||
        `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('sessionId', storedSessionId)
      setSessionId(storedSessionId)

      // Load chat history
      newSocket.emit('load_history', storedSessionId)
    })

    newSocket.on('chat_history', (history: Message[]) => {
      setMessages(history)
    })

    newSocket.on('ai_response_chunk', (chunk: string) => {
      setMessages(prev => {
        const lastMessage = prev[prev.length - 1]
        if (lastMessage && lastMessage.role === 'assistant' && lastMessage.id === 'temp') {
          return [
            ...prev.slice(0, -1),
            { ...lastMessage, content: lastMessage.content + chunk }
          ]
        } else {
          return [
            ...prev,
            {
              id: 'temp',
              role: 'assistant',
              content: chunk,
              timestamp: new Date()
            }
          ]
        }
      })
    })

    newSocket.on('ai_response_complete', (messageId: string) => {
      setIsTyping(false)
      setMessages(prev => {
        const lastMessage = prev[prev.length - 1]
        if (lastMessage && lastMessage.id === 'temp') {
          return [
            ...prev.slice(0, -1),
            { ...lastMessage, id: messageId }
          ]
        }
        return prev
      })
    })

    newSocket.on('error', (error: string) => {
      console.error('Socket error:', error)
      setIsTyping(false)
      setMessages(prev => [
        ...prev,
        {
          id: `error_${Date.now()}`,
          role: 'assistant',
          content: `Sorry, I encountered an error: ${error}. Please try again.`,
          timestamp: new Date()
        }
      ])
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [])

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = (content: string) => {
    if (!socket || !content.trim()) return

    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    socket.emit('user_message', {
      sessionId,
      message: content.trim()
    })
  }

  const showSuggestions = messages.length === 0

  return (
    <div className="flex flex-col h-screen max-w-6xl mx-auto">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">BetWise AI</h1>
              <p className="text-xs text-gray-400">Smart Sports Betting Assistant</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`w-2 h-2 rounded-full ${socket?.connected ? 'bg-green-500' : 'bg-red-500'}`}></span>
            <span className="text-xs text-gray-400">
              {socket?.connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </header>

      {/* Responsible Gambling Banner */}
      <ResponsibleGamblingBanner />

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {showSuggestions && (
          <div className="max-w-3xl mx-auto mt-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                Welcome to BetWise AI
              </h2>
              <p className="text-gray-400">
                Your intelligent sports betting analyst. Ask me anything about upcoming matches!
              </p>
            </div>
            <SuggestedPrompts onPromptClick={handleSendMessage} />
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isTyping && <TypingIndicator />}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-700 bg-gray-800/50 backdrop-blur-sm p-4">
        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  )
}
