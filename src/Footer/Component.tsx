import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Instagram, Facebook, Heart } from 'lucide-react'

export async function Footer() {
  let footerData: Footer | null = null
  try {
    footerData = await getCachedGlobal('footer', 1)()
  } catch {
    // DB not yet initialized (e.g. during first build) — render with empty data
  }
  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto bg-foreground text-background">
      {/* Top gradient accent */}
      <div className="h-1 gradient-puls" />

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo & Mission */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center mb-4">
              <img
                src="/puls-berufe.svg"
                alt="puls-berufe.ch"
                width={180}
                height={30}
                className="brightness-0 invert h-[30px] w-auto"
              />
            </Link>
            <p className="text-sm text-background/70 leading-relaxed mt-3">
              23 Berufe am Puls des Lebens. Deine Zukunft in der Gesundheitsversorgung der Schweiz.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://instagram.com/pulsberufe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-[#E6007E] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/Gesundheitsberufe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background/10 hover:bg-[#008BD2] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-background/50 mb-4">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              <Link href="/schueler" className="text-sm text-background/80 hover:text-[#E6007E] transition-colors">
                Für Schüler:innen
              </Link>
              <Link href="/eltern" className="text-sm text-background/80 hover:text-[#008BD2] transition-colors">
                Für Eltern
              </Link>
              <Link href="/bildungsinstitute" className="text-sm text-background/80 hover:text-violet-400 transition-colors">
                Für Bildungsinstitute
              </Link>
              <Link href="/berufe" className="text-sm text-background/80 hover:text-background transition-colors">
                Gesundheitsberufe
              </Link>
              <Link href="/blog" className="text-sm text-background/80 hover:text-background transition-colors">
                Blog
              </Link>
              <Link href="/veranstaltungen" className="text-sm text-background/80 hover:text-background transition-colors">
                Veranstaltungen
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-background/50 mb-4">
              Kontakt
            </h4>
            <div className="space-y-4 text-sm text-background/70">
              <div>
                <p className="font-medium text-background/90">Laufbahnberatung Gesundheitsberufe</p>
                <p>biz Oerlikon</p>
                <p>Dorflistrasse 120, 8090 Zürich</p>
                <p>Tel. 043 259 97 00</p>
                <a href="mailto:info@puls-berufe.ch" className="hover:text-[#E6007E] transition-colors">
                  info@puls-berufe.ch
                </a>
              </div>
              <div>
                <p className="font-medium text-background/90">OdA Gesundheit Zürich</p>
                <p>Maneggstrasse 37, 8041 Zürich</p>
                <p>Tel. 044 576 86 00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-xs text-background/40">
            <span>© 2024 puls-berufe.ch | OdA Gesundheit Zürich. Gemacht mit</span>
            <Heart className="w-3 h-3 text-[#E6007E] fill-[#E6007E]" />
            <span>in Zürich.</span>
          </div>
          <div className="flex items-center gap-4">
            <nav className="flex gap-4">
              {navItems.map(({ link }, i) => (
                <CMSLink className="text-xs text-background/40 hover:text-background/70 transition-colors" key={i} {...link} />
              ))}
              <Link href="/datenschutz" className="text-xs text-background/40 hover:text-background/70 transition-colors">
                Datenschutz
              </Link>
              <Link href="/impressum" className="text-xs text-background/40 hover:text-background/70 transition-colors">
                Impressum
              </Link>
            </nav>
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
