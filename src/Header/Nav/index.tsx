'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SearchIcon, Menu, X, GraduationCap, Users, Building2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import { ThemeSelector } from '@/providers/Theme/ThemeSelector'

type AudienceIcon = 'graduation' | 'family' | 'building'

const AudienceIconMap: Record<AudienceIcon, React.FC<{ className?: string }>> = {
  graduation: ({ className }) => <GraduationCap className={className} />,
  family: ({ className }) => <Users className={className} />,
  building: ({ className }) => <Building2 className={className} />,
}

const audienceColorMap: Record<string, string> = {
  schueler: 'hover:border-[#E6007E] hover:text-[#E6007E]',
  eltern: 'hover:border-[#008BD2] hover:text-[#008BD2]',
  bildungsinstitute: 'hover:border-violet-500 hover:text-violet-500',
}

const audienceBgMap: Record<string, string> = {
  schueler: 'bg-[#E6007E]',
  eltern: 'bg-[#008BD2]',
  bildungsinstitute: 'bg-violet-600',
}

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const audienceNav = (data as any)?.audienceNav || [
    { audience: 'schueler', label: 'Schüler:innen', description: 'Berufe entdecken & starten', url: '/schueler', icon: 'graduation' },
    { audience: 'eltern', label: 'Eltern', description: 'Informieren & begleiten', url: '/eltern', icon: 'family' },
    { audience: 'bildungsinstitute', label: 'Bildungsinstitute', description: 'Partnerschaften & Infos', url: '/bildungsinstitute', icon: 'building' },
  ]

  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <>
      {/* Desktop Nav */}
      <nav className="hidden lg:flex items-center gap-1">
        {/* Audience Switcher Pills */}
        <div className="flex items-center gap-1 mr-4 bg-muted rounded-full p-1">
          {audienceNav.map((item: any) => {
            const IconComponent = AudienceIconMap[item.icon as AudienceIcon] || AudienceIconMap.graduation
            const isActive = pathname?.startsWith(item.url)
            return (
              <Link
                key={item.audience}
                href={item.url}
                className={`
                  flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
                  transition-all duration-200
                  ${isActive
                    ? `${audienceBgMap[item.audience]} text-white shadow-sm`
                    : 'text-muted-foreground hover:text-foreground hover:bg-background'
                  }
                `}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Main Nav Links */}
        {navItems.map(({ link }, i) => (
          <CMSLink key={i} {...link} appearance="link" className="text-sm" />
        ))}

        <Link href="/search" className="ml-2 p-2 rounded-full hover:bg-muted transition-colors">
          <span className="sr-only">Suche</span>
          <SearchIcon className="w-4 h-4 text-muted-foreground" />
        </Link>

        <ThemeSelector />
      </nav>

      {/* Mobile Nav Toggle */}
      <div className="flex items-center gap-2 lg:hidden">
        <ThemeSelector />
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Menü öffnen"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg z-50 lg:hidden"
          >
            <div className="container py-4 space-y-4">
              {/* Audience Cards */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Ich bin…
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {audienceNav.map((item: any) => {
                    const IconComponent = AudienceIconMap[item.icon as AudienceIcon] || AudienceIconMap.graduation
                    const isActive = pathname?.startsWith(item.url)
                    return (
                      <Link
                        key={item.audience}
                        href={item.url}
                        onClick={() => setMobileOpen(false)}
                        className={`
                          flex flex-col items-center gap-2 p-3 rounded-xl border text-center
                          transition-all duration-200
                          ${isActive
                            ? `${audienceBgMap[item.audience]} text-white border-transparent`
                            : `border-border ${audienceColorMap[item.audience]}`
                          }
                        `}
                      >
                        <IconComponent className="w-5 h-5" />
                        <span className="text-xs font-medium leading-tight">{item.label}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>

              {/* Main Nav */}
              <div className="border-t border-border pt-4 flex flex-col gap-3">
                {navItems.map(({ link }, i) => (
                  <div key={i} onClick={() => setMobileOpen(false)}>
                    <CMSLink
                      {...link}
                      appearance="link"
                      className="text-base py-1"
                    />
                  </div>
                ))}
                <Link
                  href="/search"
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  <SearchIcon className="w-4 h-4" />
                  Suche
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
