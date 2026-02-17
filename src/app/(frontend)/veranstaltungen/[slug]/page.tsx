import type { Metadata } from 'next'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import React from 'react'
import Link from 'next/link'
import { Calendar, MapPin, Clock, ArrowLeft, ExternalLink, Users } from 'lucide-react'

type Args = {
  params: Promise<{ slug: string }>
}

const eventTypeLabel: Record<string, string> = {
  info: 'Infoveranstaltung',
  schnuppertag: 'Schnuppertag',
  messe: 'Berufsmesse',
  online: 'Online-Info',
  'open-day': 'Tag der offenen Tür',
  workshop: 'Workshop',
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

export default async function EventDetailPage({ params: paramsPromise }: Args) {
  const { slug } = await paramsPromise
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug } },
    limit: 1,
    overrideAccess: false,
  })

  const event = result.docs?.[0] as any
  if (!event) return notFound()

  return (
    <div className="pt-24 pb-24">
      <div className="container max-w-3xl">
        <Link
          href="/veranstaltungen"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Alle Veranstaltungen
        </Link>

        <span className="inline-block text-sm font-semibold bg-[#E6007E]/10 text-[#E6007E] px-3 py-1 rounded-full mb-4">
          {eventTypeLabel[event.eventType] || event.eventType}
        </span>

        <h1 className="text-3xl md:text-4xl font-black mb-8">{event.title}</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#E6007E] flex-shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Datum</div>
                <div className="font-medium">{formatDate(event.startDate)}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#008BD2] flex-shrink-0" />
              <div>
                <div className="text-xs text-muted-foreground">Uhrzeit</div>
                <div className="font-medium">{formatTime(event.startDate)}{event.endDate ? ` – ${formatTime(event.endDate)}` : ''}</div>
              </div>
            </div>
            {event.location && (
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <div>
                  <div className="text-xs text-muted-foreground">Ort</div>
                  <div className="font-medium">{event.location}</div>
                  {event.address && <div className="text-sm text-muted-foreground">{event.address}</div>}
                </div>
              </div>
            )}
            {event.capacity && (
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 flex-shrink-0" />
                <div>
                  <div className="text-xs text-muted-foreground">Plätze</div>
                  <div className="font-medium">{event.capacity} Plätze verfügbar</div>
                </div>
              </div>
            )}
          </div>

          {event.registrationUrl && (
            <div className="flex items-center justify-center">
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-puls text-white font-bold hover:opacity-90 transition-opacity pulse-glow"
              >
                Jetzt anmelden
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {event.description && (
          <div className="prose dark:prose-invert max-w-none">
            <h2>Über diese Veranstaltung</h2>
          </div>
        )}
      </div>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug } = await paramsPromise
  const payload = await getPayload({ config: configPromise })
  const result = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  const event = result.docs?.[0] as any
  return {
    title: event ? `${event.title} | puls-berufe.ch` : 'Veranstaltung | puls-berufe.ch',
  }
}
