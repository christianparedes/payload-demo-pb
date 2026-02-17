'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react'

type Event = {
  id: string
  title: string
  eventType: string
  startDate: string
  location?: string
  canton?: string
  audience?: string[]
  slug?: string
}

type EventsListingBlockProps = {
  heading?: string
  limit?: number
  filterByAudience?: string
  showFilters?: boolean
  showViewAll?: boolean
  style?: 'cards' | 'list'
  events?: Event[]
}

const eventTypeLabel: Record<string, string> = {
  info: 'Infoveranstaltung',
  schnuppertag: 'Schnuppertag',
  messe: 'Berufsmesse',
  online: 'Online-Info',
  'open-day': 'Tag der offenen Tür',
  workshop: 'Workshop',
}

const eventTypeColor: Record<string, string> = {
  info: 'bg-[#E6007E]/10 text-[#E6007E]',
  schnuppertag: 'bg-[#008BD2]/10 text-[#008BD2]',
  messe: 'bg-amber-100 text-amber-700',
  online: 'bg-violet-100 text-violet-700',
  'open-day': 'bg-emerald-100 text-emerald-700',
  workshop: 'bg-orange-100 text-orange-700',
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('de-CH', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' }) + ' Uhr'
}

// Placeholder events for demo if no events are passed from server
const DEMO_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Infoveranstaltung FaGe EFZ',
    eventType: 'info',
    startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Stadtspital Zürich Triemli',
    canton: 'ZH',
    slug: 'infoveranstaltung-fage-efz-marz',
  },
  {
    id: '2',
    title: 'Schnuppertag Pflege HF',
    eventType: 'schnuppertag',
    startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Schulen für Gesundheitsberufe, Zürich',
    canton: 'ZH',
    slug: 'schnuppertag-pflege-hf-april',
  },
  {
    id: '3',
    title: 'Online-Info Quereinstieg',
    eventType: 'online',
    startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Online',
    canton: 'online',
    slug: 'online-info-quereinstieg',
  },
  {
    id: '4',
    title: 'Berufsmesse Zürich',
    eventType: 'messe',
    startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Messe Zürich',
    canton: 'ZH',
    slug: 'berufsmesse-zurich',
  },
]

export const EventsListingBlockComponent: React.FC<EventsListingBlockProps> = ({
  heading = 'Nächste Veranstaltungen',
  limit = 4,
  showViewAll = true,
  style = 'cards',
  events,
}) => {
  const displayEvents = (events || DEMO_EVENTS).slice(0, limit)

  return (
    <section className="py-16 px-4">
      <div className="container">
        <div className="flex items-center justify-between mb-8">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold"
          >
            {heading}
          </motion.h2>

          {showViewAll && (
            <Link
              href="/veranstaltungen"
              className="hidden md:flex items-center gap-1 text-sm font-medium text-[#E6007E] hover:underline"
            >
              Alle anzeigen
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className={style === 'cards'
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'
          : 'space-y-3'
        }>
          {displayEvents.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={event.slug ? `/veranstaltungen/${event.slug}` : '/veranstaltungen'}
                className="block h-full bg-card border border-border rounded-xl p-4 card-hover"
              >
                {/* Event type badge */}
                <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-3 ${eventTypeColor[event.eventType] || 'bg-muted text-muted-foreground'}`}>
                  {eventTypeLabel[event.eventType] || event.eventType}
                </span>

                <h3 className="font-semibold text-sm leading-snug mb-3 line-clamp-2">{event.title}</h3>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0 text-[#E6007E]" />
                    <span>{formatDate(event.startDate)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 flex-shrink-0 text-[#008BD2]" />
                    <span>{formatTime(event.startDate)}</span>
                  </div>
                  {event.location && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {showViewAll && (
          <div className="mt-6 md:hidden text-center">
            <Link
              href="/veranstaltungen"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#E6007E] hover:underline"
            >
              Alle Veranstaltungen
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
