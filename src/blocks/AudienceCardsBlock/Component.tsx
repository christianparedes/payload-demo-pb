'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, Users, Building2, CheckCircle2 } from 'lucide-react'
import type { Media } from '@/payload-types'

type AudienceCardsBlockProps = {
  heading?: string
  cards: Array<{
    audience: 'schueler' | 'eltern' | 'bildungsinstitute'
    title: string
    description: string
    ctaLabel?: string
    ctaUrl: string
    image?: Media | string | null
    highlights?: Array<{ text: string }>
  }>
}

const audienceConfig = {
  schueler: {
    color: '#E6007E',
    bg: 'from-[#E6007E] to-[#B8005F]',
    Icon: GraduationCap,
    badge: 'Schüler:innen',
  },
  eltern: {
    color: '#008BD2',
    bg: 'from-[#008BD2] to-[#006BA3]',
    Icon: Users,
    badge: 'Eltern',
  },
  bildungsinstitute: {
    color: '#7C3AED',
    bg: 'from-violet-600 to-violet-800',
    Icon: Building2,
    badge: 'Bildungsinstitute',
  },
}

export const AudienceCardsBlockComponent: React.FC<AudienceCardsBlockProps> = ({
  heading,
  cards,
}) => {
  return (
    <section className="py-16 px-4">
      <div className="container">
        {heading && (
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-center mb-12"
          >
            {heading}
          </motion.h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const config = audienceConfig[card.audience]
            const { Icon } = config

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card flex flex-col card-hover"
              >
                {/* Card header with gradient */}
                <div className={`bg-gradient-to-br ${config.bg} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">
                      {config.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{card.description}</p>
                </div>

                {/* Highlights */}
                {card.highlights && card.highlights.length > 0 && (
                  <div className="p-5 flex-1">
                    <ul className="space-y-2">
                      {card.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: config.color }} />
                          {h.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <div className="p-5 pt-0">
                  <Link
                    href={card.ctaUrl}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 border-2"
                    style={{
                      borderColor: config.color,
                      color: config.color,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = config.color
                      e.currentTarget.style.color = 'white'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.color = config.color
                    }}
                  >
                    <span>{card.ctaLabel || 'Mehr erfahren'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
