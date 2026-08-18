'use client'

import dynamic from 'next/dynamic'

export const ChatWidgetLazy = dynamic(
  async () => {
    const chatModule = await import('@/components/chat-widget')
    return chatModule.ChatWidget
  },
  { ssr: false }
)
