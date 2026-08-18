import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const
}

export function IconPool (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M4 16.5c1.2-1 2.3-1 3.5 0s2.3 1 3.5 0 2.3-1 3.5 0 2.3 1 3.5 0' />
      <path d='M4 20c1.2-1 2.3-1 3.5 0s2.3 1 3.5 0 2.3-1 3.5 0 2.3 1 3.5 0' />
      <path d='M7 8.5c0-2.2 1.8-4 4.2-4 1.8 0 3.2 1 3.8 2.4' />
    </svg>
  )
}

export function IconQuincho (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M4 11 12 4l8 7' />
      <path d='M6 10.5V20h12v-9.5' />
      <path d='M10 20v-5h4v5' />
    </svg>
  )
}

export function IconGrill (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M5 10h14' />
      <path d='M6.5 10c.4 3 2.6 5 5.5 5s5.1-2 5.5-5' />
      <path d='M9 15.5 8 20' />
      <path d='M15 15.5 16 20' />
      <path d='M8 7.2c.4-.8.4-1.6 0-2.4' />
      <path d='M12 7.2c.4-.8.4-1.6 0-2.4' />
      <path d='M16 7.2c.4-.8.4-1.6 0-2.4' />
    </svg>
  )
}

export function IconPark (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M12 20V11' />
      <path d='M12 14c-3.2 0-5.5-2-5.5-4.6C6.5 6.8 9 4.5 12 4.5s5.5 2.3 5.5 4.9C17.5 12 15.2 14 12 14Z' />
    </svg>
  )
}

export function IconKitchen (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M5 10h14v9H5z' />
      <path d='M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3' />
      <path d='M9 14h6' />
    </svg>
  )
}

export function IconBath (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M5 13h14v2.5A3.5 3.5 0 0 1 15.5 19h-7A3.5 3.5 0 0 1 5 15.5V13Z' />
      <path d='M7 13V8.5A2.5 2.5 0 0 1 9.5 6H11' />
      <path d='M7 19.5 6 21' />
      <path d='M17 19.5 18 21' />
    </svg>
  )
}

export function IconWifi (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M5 10.2c4-3.6 10-3.6 14 0' />
      <path d='M8 13.4c2.4-2 5.6-2 8 0' />
      <path d='M12 17.2h.01' />
    </svg>
  )
}

export function IconParking (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M6 19V5h7.2a4.2 4.2 0 0 1 0 8.4H6' />
    </svg>
  )
}

export function IconAc (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M4 7h16v6H4z' />
      <path d='M7 16.5v1.8' />
      <path d='M12 16.5v2.3' />
      <path d='M17 16.5v1.8' />
    </svg>
  )
}

export function IconWhatsApp (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' fill='currentColor' {...props}>
      <path d='M12.04 4C7.6 4 4 7.58 4 12c0 1.41.37 2.78 1.07 3.98L4 20.5l3.64-1.03A8.03 8.03 0 0 0 12.04 20C16.48 20 20 16.42 20 12S16.48 4 12.04 4Zm0 14.62a6.58 6.58 0 0 1-3.35-.92l-.24-.14-2.16.61.58-2.1-.16-.25a6.56 6.56 0 0 1-1.02-3.52c0-3.63 2.97-6.58 6.35-6.58 3.38 0 6.35 2.95 6.35 6.58 0 3.63-2.97 6.32-6.35 6.32Zm3.58-4.93c-.2-.1-1.16-.57-1.34-.64-.18-.06-.31-.1-.44.1-.13.2-.5.63-.62.76-.11.13-.23.15-.43.05-.2-.1-.85-.31-1.62-.99-.6-.53-1-1.19-1.12-1.39-.12-.2-.01-.3.09-.4.09-.09.2-.23.3-.35.1-.11.13-.2.2-.33.06-.13.03-.25-.02-.35-.05-.1-.44-1.06-.6-1.45-.16-.38-.32-.33-.44-.33h-.38c-.13 0-.34.05-.51.25-.18.2-.67.65-.67 1.59 0 .94.69 1.84.78 1.97.1.13 1.36 2.08 3.3 2.92.46.2.82.32 1.1.41.46.14.88.12 1.21.07.37-.05 1.16-.47 1.32-.93.16-.46.16-.85.11-.93-.05-.08-.18-.13-.38-.23Z' />
    </svg>
  )
}

export function IconInstagram (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <rect x='4' y='4' width='16' height='16' rx='5' />
      <circle cx='12' cy='12' r='3.4' />
      <circle cx='16.7' cy='7.3' r='.6' fill='currentColor' stroke='none' />
    </svg>
  )
}

export function IconLeaf (props: IconProps) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' {...base} {...props}>
      <path d='M5 19c8-1.2 13.5-7 14-14-6.2.8-12.2 6.2-14 14Z' />
      <path d='M8.5 15.5c2.2-2.4 4.8-4.2 7.8-5.3' />
    </svg>
  )
}

export const featureIcons = {
  pool: IconPool,
  quincho: IconQuincho,
  grill: IconGrill,
  park: IconPark,
  kitchen: IconKitchen,
  baths: IconBath,
  wifi: IconWifi,
  parking: IconParking,
  ac: IconAc
} as const
