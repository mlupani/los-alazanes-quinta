'use client'

import { useState } from 'react'
import { Button } from '@/components/button'
import { IconLeaf } from '@/components/icons'
import { navLinks, site } from '@/lib/site'

export function Header () {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className='site-header border-b border-olive/5'>
      <div className='mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5 md:px-8'>
        <a href='#inicio' className='flex items-center gap-2.5 text-olive-deep'>
          <span className='flex h-9 w-9 items-center justify-center rounded-full border border-olive/15 bg-cream'>
            <IconLeaf className='h-4 w-4' />
          </span>
          <span className='leading-tight'>
            <span className='block font-sans text-[10px] uppercase tracking-[0.28em] text-sage'>
              Quinta
            </span>
            <span className='font-display text-xl tracking-tight'>{site.shortName}</span>
          </span>
        </a>

        <nav className='hidden items-center gap-8 text-sm text-ink/75 lg:flex'>
          {navLinks.slice(1, 4).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className='transition-colors hover:text-olive-deep'
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className='hidden lg:block'>
          <Button href='#disponibilidad'>Consultar disponibilidad</Button>
        </div>

        <button
          type='button'
          className='flex h-10 w-10 items-center justify-center rounded-full border border-olive/15 text-olive-deep lg:hidden'
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className='sr-only'>Menú</span>
          <span className='flex flex-col gap-1.5'>
            <span className={`h-px w-4 bg-current transition ${isOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`h-px w-4 bg-current transition ${isOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {isOpen
        ? (
          <div className='border-t border-olive/10 bg-paper px-5 py-5 lg:hidden'>
            <nav className='flex flex-col gap-4 text-olive-deep'>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button href='#disponibilidad' className='mt-2 w-full'>
                Consultar disponibilidad
              </Button>
            </nav>
          </div>
          )
        : null}
    </header>
  )
}

export function DemoBanner () {
  return (
    <p className='bg-olive-deep px-4 py-2 text-center text-[11px] uppercase leading-relaxed tracking-[0.14em] text-cream/90 sm:tracking-[0.22em]'>
      {site.demoNotice}
    </p>
  )
}
