import { siteConfig } from '../config/site'
import { LogoMark } from './LogoMark'

type LogoProps = {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className = '', showWordmark = true }: LogoProps) {
  if (!showWordmark) {
    return (
      <span className={className} role="img" aria-label={`${siteConfig.name} logo`}>
        <LogoMark className="h-10 w-10" />
      </span>
    )
  }

  return (
    <a
      href="#"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="inline-flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:rotate-[-28deg]">
        <LogoMark className="h-10 w-10" />
      </span>
      <span className="font-body text-[1.35rem] leading-none tracking-tight">
        <span className="font-bold text-foreground">bhara</span>
        <span className="font-medium text-accent">vahan</span>
      </span>
    </a>
  )
}