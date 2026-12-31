import { siteConfig, whatsappLink } from '../config/site'
import { Logo } from './Logo'
import { WhatsAppIcon } from './Header'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-glass-border bg-midnight-elevated py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-muted">{siteConfig.tagline}</p>
          </div>
          <div>
            <h3 className="font-display font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a href={whatsappLink()} className="inline-flex items-center gap-2 hover:text-[#25D366]">
                  <WhatsAppIcon className="h-4 w-4" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-accent">
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold">Location</h3>
            <p className="mt-4 text-sm text-muted">
              {siteConfig.address.streetAddress}
              <br />
              {siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}{' '}
              {siteConfig.address.postalCode}
            </p>
            <a
              href={siteConfig.googleMapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
        <p className="mt-12 border-t border-glass-border pt-8 text-center text-xs text-subtle">
          © {year} {siteConfig.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}