import { IconInstagram, IconLeaf, IconWhatsApp } from '@/components/icons'
import { navLinks, site } from '@/lib/site'
import { buildGenericMessage, getWhatsAppUrl } from '@/lib/whatsapp'

export function Footer () {
  return (
    <footer className='bg-olive-deep px-5 py-16 text-cream md:px-8'>
      <div className='mx-auto flex max-w-6xl flex-col gap-12 md:flex-row md:items-start md:justify-between'>
        <div>
          <a href='#inicio' className='flex items-center gap-2.5'>
            <span className='flex h-9 w-9 items-center justify-center rounded-full border border-cream/20'>
              <IconLeaf className='h-4 w-4' />
            </span>
            <span>
              <span className='block text-[10px] uppercase tracking-[0.28em] text-cream/60'>
                Quinta
              </span>
              <span className='font-display text-2xl'>{site.shortName}</span>
            </span>
          </a>
          <p className='mt-4 max-w-xs text-sm text-cream/70'>{site.subtitle}</p>
        </div>

        <nav className='grid min-w-0 grid-cols-2 gap-x-8 gap-y-3 text-sm text-cream/80'>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className='hover:text-cream'>
              {link.label}
            </a>
          ))}
        </nav>

        <div className='flex gap-3'>
          <a
            href={site.instagramUrl}
            target='_blank'
            rel='noreferrer'
            aria-label='Instagram'
            className='flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 hover:bg-cream/10'
          >
            <IconInstagram className='h-5 w-5' />
          </a>
          <a
            href={getWhatsAppUrl(buildGenericMessage())}
            target='_blank'
            rel='noreferrer'
            aria-label='WhatsApp'
            className='flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 hover:bg-cream/10'
          >
            <IconWhatsApp className='h-5 w-5' />
          </a>
        </div>
      </div>

      <p className='mx-auto mt-14 max-w-6xl text-xs tracking-wide text-cream/50'>
        Demo creada por Novalup
      </p>
    </footer>
  )
}
