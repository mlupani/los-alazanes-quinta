import Image from 'next/image'

interface PhotoProps {
  src: string
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
}

export function Photo ({
  src,
  alt,
  className = '',
  imageClassName = '',
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw'
}: PhotoProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  )
}
