import type { Metadata } from 'next/types'
import React from 'react'
import Link from 'next/link'
import { ArrowRight, GraduationCap, Calendar, BookOpen, Video, CheckCircle2, Star } from 'lucide-react'

export const dynamic = 'force-static'

export default function SchuelerPage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden" data-theme="dark">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(135deg, #E6007E 0%, #B8005F 60%, #1a0010 100%)' }}
        />
        <div className="container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <GraduationCap className="w-4 h-4" />
              Für Schüler:innen & Jugendliche
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Dein Weg in die Gesundheit beginnt hier
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 leading-relaxed">
              23 spannende Gesundheitsberufe warten auf dich. Entdecke, welcher zu dir passt – und starte mit dem richtigen ersten Schritt.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/berufe"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#E6007E] font-bold rounded-full hover:bg-white/90 transition-colors"
              >
                Alle Berufe entdecken
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/veranstaltungen"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/50 text-white font-semibold rounded-full hover:border-white hover:bg-white/10 transition-colors"
              >
                Schnuppertage buchen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-16 px-4">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Was puls-berufe.ch dir bietet</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Berufsportraits',
                desc: 'Detaillierte Infos zu allen 23 Gesundheitsberufen – Anforderungen, Lohn, Karrierechancen.',
                href: '/berufe',
                color: '#E6007E',
              },
              {
                icon: Calendar,
                title: 'Schnuppertage',
                desc: 'Buche einen Schnuppertag und erlebe den Berufsalltag hautnah in einem Spital oder einer Praxis.',
                href: '/veranstaltungen',
                color: '#008BD2',
              },
              {
                icon: Star,
                title: 'Laufbahnberatung',
                desc: 'Persönliche Beratung im biz Oerlikon in Zürich – kostenlos und ohne Voranmeldung.',
                href: '/eltern',
                color: '#7C3AED',
              },
              {
                icon: Video,
                title: 'Berufsvideos',
                desc: 'Sieh dir Videoportraits von echten Berufsleuten an und bekomme ein Gefühl für den Alltag.',
                href: '/berufe',
                color: '#059669',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <Link
                  key={i}
                  href={item.href}
                  className="group block bg-card border border-border rounded-2xl p-6 card-hover"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: item.color + '15' }}
                  >
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: item.color }}>{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  <div className="flex items-center gap-1 text-xs font-medium mt-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: item.color }}>
                    Mehr erfahren <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Top professions for youth */}
      <section className="py-16 px-4 bg-muted">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Beliebteste Berufe für Schüler:innen</h2>
          <p className="text-muted-foreground mb-8">Diese Berufe werden am häufigsten von Jugendlichen gewählt</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Fachfrau/-mann Gesundheit EFZ',
                short: 'FaGe EFZ',
                desc: 'Der beliebteste Gesundheitsberuf der Schweiz. Vielseitig, sinnvoll, zukunftssicher.',
                duration: '3 Jahre',
                slug: 'fachfrau-mann-gesundheit-efz',
                badge: '⭐ Top-Wahl',
              },
              {
                title: 'Medizinische Praxisassistenz EFZ',
                short: 'MPA EFZ',
                desc: 'Im Herzen der Arztpraxis – erste Anlaufstelle für Patient:innen.',
                duration: '3 Jahre',
                slug: 'medizinische-praxisassistenz-efz',
              },
              {
                title: 'Dentalassistentin EFZ',
                short: 'DA EFZ',
                desc: 'Zahngesundheit für alle – enge Zusammenarbeit mit dem Behandlungsteam.',
                duration: '3 Jahre',
                slug: 'dentalassistent-efz',
              },
            ].map((profession, i) => (
              <Link
                key={i}
                href={`/berufe/${profession.slug}`}
                className="group block bg-card border border-border rounded-2xl p-6 card-hover"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold bg-[#E6007E]/10 text-[#E6007E] px-2 py-1 rounded-full">
                    {profession.short}
                  </span>
                  {profession.badge && (
                    <span className="text-xs text-muted-foreground">{profession.badge}</span>
                  )}
                </div>
                <h3 className="font-bold mb-2 group-hover:text-[#E6007E] transition-colors">{profession.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{profession.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">⏱ {profession.duration}</span>
                  <span className="text-xs font-medium text-[#E6007E] flex items-center gap-1">
                    Mehr <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/berufe"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#E6007E] text-[#E6007E] font-semibold hover:bg-[#E6007E] hover:text-white transition-all duration-200"
            >
              Alle 23 Berufe anzeigen
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ for Schüler */}
      <section className="py-16 px-4">
        <div className="container max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">Häufige Fragen von Schüler:innen</h2>
          <div className="space-y-4">
            {[
              { q: 'Wie finde ich den richtigen Gesundheitsberuf?', a: 'Nutze unsere Berufsportraits und buche einen Schnuppertag, um den Berufsalltag kennenzulernen. Bei Unsicherheit hilft dir die kostenlose Laufbahnberatung im biz Oerlikon.' },
              { q: 'Was verdiene ich als Lernende/r?', a: 'Der Lehrlingslohn variiert je nach Beruf und Kanton. Als FaGe EFZ verdienst du im ersten Lehrjahr rund CHF 700–800, im dritten Lehrjahr rund CHF 1000–1100.' },
              { q: 'Welche Schulabschlüsse brauche ich?', a: 'Für die meisten EFZ-Ausbildungen reicht ein guter Sek-Abschluss (Niveau B/A). Für HF und Bachelor wird eine Matura oder ein EFZ vorausgesetzt.' },
              { q: 'Kann ich nach der Ausbildung weiter studieren?', a: 'Ja! Nach einem EFZ kannst du die Berufsmatura machen und dann an einer HF oder FH studieren. Die Wege sind sehr flexibel.' },
            ].map((faq, i) => (
              <div key={i} className="border border-border rounded-xl p-5">
                <h3 className="font-semibold mb-2 text-[#E6007E]">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Für Schüler:innen | puls-berufe.ch',
    description:
      'Entdecke 23 Gesundheitsberufe für deine Berufswahl. Berufsportraits, Schnuppertage und Laufbahnberatung – kostenlos auf puls-berufe.ch.',
  }
}
