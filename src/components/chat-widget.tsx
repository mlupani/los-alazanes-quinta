'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { IconWhatsApp } from '@/components/icons'
import { quickQuestions, site } from '@/lib/site'
import { buildGenericMessage, getWhatsAppUrl } from '@/lib/whatsapp'
import { useChatStore } from '@/store/chat-store'

export function ChatWidget () {
  const isOpen = useChatStore((state) => state.isOpen)
  const isTyping = useChatStore((state) => state.isTyping)
  const messages = useChatStore((state) => state.messages)
  const toggle = useChatStore((state) => state.toggle)
  const close = useChatStore((state) => state.close)
  const sendMessage = useChatStore((state) => state.sendMessage)
  const [draft, setDraft] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  function handleSubmit (event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendMessage(draft)
    setDraft('')
  }

  return (
    <div className='fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-3 md:inset-x-auto md:right-6 md:bottom-6'>
      {isOpen
        ? (
          <section
            aria-label='Asistente de consulta'
            className='flex h-[min(34rem,calc(100svh-7rem))] w-full max-w-sm flex-col overflow-hidden rounded-[1.7rem] border border-olive/10 bg-paper shadow-[0_24px_80px_-24px_rgba(28,25,21,0.45)]'
          >
            <header className='flex items-start justify-between gap-3 bg-olive-deep px-5 py-4 text-cream'>
              <div>
                <p className='font-display text-xl leading-tight'>
                  Asistente de {site.name}
                </p>
                <p className='mt-1 text-xs text-cream/70'>Demo interactiva · no reserva</p>
              </div>
              <button
                type='button'
                onClick={close}
                className='rounded-full p-1 text-cream/80 hover:text-cream'
                aria-label='Cerrar chat'
              >
                ✕
              </button>
            </header>

            <div className='flex-1 space-y-3 overflow-y-auto px-4 py-4'>
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  <div
                    className={
                      message.role === 'user'
                        ? 'max-w-[85%] rounded-2xl rounded-br-md bg-olive-deep px-4 py-3 text-sm text-cream'
                        : 'max-w-[90%] rounded-2xl rounded-bl-md bg-cream px-4 py-3 text-sm text-ink'
                    }
                  >
                    <p>{message.content}</p>
                    {message.suggestWhatsApp
                      ? (
                        <a
                          href={getWhatsAppUrl(buildGenericMessage())}
                          target='_blank'
                          rel='noreferrer'
                          className='mt-3 inline-flex items-center gap-2 rounded-full bg-olive-deep px-3 py-1.5 text-xs text-cream'
                        >
                          <IconWhatsApp className='h-3.5 w-3.5' />
                          Consultar por WhatsApp
                        </a>
                        )
                      : null}
                  </div>
                </div>
              ))}

              {isTyping
                ? (
                  <div className='flex justify-start'>
                    <div className='rounded-2xl bg-cream px-4 py-3'>
                      <span className='typing-dots' aria-label='El asistente está escribiendo'>
                        <span />
                        <span />
                        <span />
                      </span>
                    </div>
                  </div>
                  )
                : null}
              <div ref={endRef} />
            </div>

            <div className='border-t border-olive/10 bg-paper p-3'>
              <div className='mb-3 flex gap-2 overflow-x-auto pb-1'>
                {quickQuestions.map((question) => (
                  <button
                    key={question}
                    type='button'
                    onClick={() => sendMessage(question)}
                    className='shrink-0 rounded-full border border-olive/15 bg-cream px-3 py-1.5 text-xs text-olive-deep hover:border-olive/40'
                  >
                    {question}
                  </button>
                ))}
              </div>
              <a
                href={getWhatsAppUrl(buildGenericMessage())}
                target='_blank'
                rel='noreferrer'
                className='mb-3 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white'
              >
                <IconWhatsApp className='h-4 w-4' />
                Consultar por WhatsApp
              </a>
              <form onSubmit={handleSubmit} className='flex gap-2'>
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder='Escribí tu consulta...'
                  className='flex-1 rounded-full border border-olive/10 bg-cream px-4 py-2.5 text-sm outline-none focus:border-olive'
                />
                <button
                  type='submit'
                  className='rounded-full bg-olive-deep px-4 text-sm text-cream'
                >
                  Enviar
                </button>
              </form>
            </div>
          </section>
          )
        : null}

      <button
        type='button'
        onClick={toggle}
        aria-label={isOpen ? 'Cerrar asistente' : 'Abrir asistente'}
        className='flex items-center gap-3 rounded-full bg-olive-deep px-4 py-3 text-cream shadow-[0_16px_40px_-20px_rgba(42,54,40,1)]'
      >
        <span className='flex h-8 w-8 items-center justify-center rounded-full bg-cream/10 text-lg'>
          💬
        </span>
        <span className='pr-1 text-sm font-medium'>
          {isOpen ? 'Cerrar' : 'Consultá acá'}
        </span>
      </button>
    </div>
  )
}
