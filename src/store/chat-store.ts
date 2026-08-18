import { create } from 'zustand'
import { getAgentReply } from '@/lib/chat-agent'
import { site } from '@/lib/site'

export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
  suggestWhatsApp?: boolean
}

interface ChatState {
  isOpen: boolean
  isTyping: boolean
  messages: ChatMessage[]
  open: () => void
  close: () => void
  toggle: () => void
  sendMessage: (content: string) => void
}

const welcomeMessage: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: `¡Hola! 👋 Soy el asistente de ${site.name}. Puedo ayudarte con información sobre la quinta y orientarte para consultar disponibilidad.`
}

function createId () {
  return crypto.randomUUID()
}

export const useChatStore = create<ChatState>((set, get) => ({
  isOpen: false,
  isTyping: false,
  messages: [welcomeMessage],
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set({ isOpen: !get().isOpen }),
  sendMessage: (content) => {
    const trimmed = content.trim()
    if (!trimmed || get().isTyping) return

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed
    }

    set({
      isOpen: true,
      isTyping: true,
      messages: [...get().messages, userMessage]
    })

    window.setTimeout(() => {
      const reply = getAgentReply(trimmed)
      const assistantMessage: ChatMessage = {
        id: createId(),
        role: 'assistant',
        content: reply.text,
        suggestWhatsApp: reply.suggestWhatsApp
      }

      set({
        isTyping: false,
        messages: [...get().messages, assistantMessage]
      })
    }, 650)
  }
}))
