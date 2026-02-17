import type { Metadata } from 'next/types'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import { Calendar, MapPin, Clock, ArrowRight, Filter } from 'lucide-react'

export const dynamic = 'force-dynamic'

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
  return new Date(dateStr).toLocaleDateString('de-CH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString('de-CH', { hour: '2-digit', minute: '2-digit' }) + ' Uhr'
}

export default async function EventsPage() {
  const payload = await getPayload({ config: configPromise })

  const events = await payload.find({
    collection: 'events',
    depth: 1,
    limit: 50,
    overrideAccess: false,
    sort: 'startDate',
    where: {
      startDate: {
        greater_than: new Date().toISOString(),
      },
    },
  })

  const eventDocs = events.docs as any[]

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-12">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-black mb-4">
            Veranstaltungen
          </h1>
          <p className="text-muted-foreground text-lg">
            Infoveranstaltungen, Schnuppertage und Berufsmessen – entdecke Gesundheitsberufe hautnah.
          </p>
        </div>
      </div>

      {eventDocs.length === 0 ? (
        <div className="container">
          <div className="bg-card border border-border rounded-2xl p-12 text-center">
            <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Keine Veranstaltungen gefunden</h2>
            <p className="text-muted-foreground">
              Aktuell sind keine bevorstehenden Veranstaltungen eingetragen. Schau bald wieder vorbei!
            </p>
          </div>
        </div>
      ) : (
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {eventDocs.map((event: any) => (
              <Link
                key={event.id}
                href={`/veranstaltungen/${event.slug}`}
                className="block bg-card border border-border rounded-2xl p-5 card-hover group"
              >
                <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-4 ${eventTypeColor[event.eventType] || 'bg-muted text-muted-foreground'}`}>
                  {eventTypeLabel[event.eventType] || event.eventType}
                </span>

                <h2 className="font-bold text-base mb-3 group-hover:text-[#E6007E] transition-colors leading-snug">
                  {event.title}
                </h2>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#E6007E] flex-shrink-0" />
                    {formatDate(event.startDate)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#008BD2] flex-shrink-0" />
                    {formatTime(event.startDate)}
                  </div>
                  {event.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      {event.location}
                      {event.canton && ` (${event.canton})`}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs font-medium text-[#E6007E] mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Details anzeigen <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Veranstaltungen | puls-berufe.ch',
    description:
      'Infoveranstaltungen, Schnuppertage und Berufsmessen rund um Gesundheitsberufe in der Schweiz. Jetzt Platz sichern!',
  }
}
