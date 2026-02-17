import type { Metadata } from 'next/types'
import React from 'react'
import Link from 'next/link'
import { ArrowRight, Building2, Users, Handshake, Target, FileText, Award } from 'lucide-react'

export const dynamic = 'force-static'

export default function BildungsinstitutePage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden" data-theme="dark">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #5B21B6 60%, #0d0020 100%)' }}
        />
        <div className="container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Building2 className="w-4 h-4" />
              Für Bildungsinstitute & Betriebe
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              Qualifizierte Fachkräfte für deine Institution gewinnen
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              puls-berufe.ch verbindet Ausbildungsbetriebe mit motivierten Nachwuchskräften. Wir unterstützen dich bei der Rekrutierung und Promotion deiner Ausbildungsplätze.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:puls-berufe@oda-g-zh.ch"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-violet-700 font-bold rounded-full hover:bg-white/90 transition-colors"
              >
                Partnerschaft anfragen
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/veranstaltungen"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/50 text-white font-semibold rounded-full hover:border-white hover:bg-white/10 transition-colors"
              >
                Veranstaltungen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-16 px-4">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Was wir für euch anbieten</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: 'Ausbildungsplätze ausschreiben',
                desc: 'Publiziere deine offenen Lehrstellen und HF-Ausbildungsplätze auf stellen.puls-berufe.ch und erreiche tausende motivierte Bewerber:innen.',
                color: '#7C3AED',
              },
              {
                icon: Target,
                title: 'Präsenz an Berufsmessen',
                desc: 'Präsentiere deine Institution an der Berufsmesse Zürich und anderen Events. Direktkontakt mit Schüler:innen und Eltern.',
                color: '#E6007E',
              },
              {
                icon: Handshake,
                title: 'Kooperationspartnerschaften',
                desc: 'Werde offizieller Partner von puls-berufe.ch und profitiere von erhöhter Sichtbarkeit und gemeinsamen Marketingaktivitäten.',
                color: '#008BD2',
              },
              {
                icon: FileText,
                title: 'Infoveranstaltungen',
                desc: 'Organisiere eigene Infotage oder Schnuppertage und lass diese auf puls-berufe.ch publizieren.',
                color: '#059669',
              },
              {
                icon: Award,
                title: 'Weiterbildung für Berufsbildner',
                desc: 'Angebote für Berufsbildner:innen in Betrieben – damit die Ausbildungsqualität stimmt.',
                color: '#D97706',
              },
              {
                icon: Building2,
                title: 'Institutionsprofil',
                desc: 'Erstelle ein Profil deiner Institution auf der Plattform und zeige, was dich als Ausbildungsbetrieb auszeichnet.',
                color: '#7C3AED',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="bg-card border border-border rounded-2xl p-6 card-hover">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: item.color + '15' }}>
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 bg-muted">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Interessiert an einer Partnerschaft?</h2>
          <p className="text-muted-foreground mb-8">
            Kontaktiere das Team der OdA Gesundheit Zürich für ein erstes Gespräch. Wir finden gemeinsam die beste Zusammenarbeit für deine Institution.
          </p>
          <div className="bg-card border border-border rounded-2xl p-8 text-left">
            <h3 className="font-bold mb-4">OdA Gesundheit Zürich</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Maneggstrasse 37, 8041 Zürich</p>
              <p>Tel. 044 576 86 00</p>
              <a href="mailto:puls-berufe@oda-g-zh.ch" className="text-violet-600 hover:underline block">
                puls-berufe@oda-g-zh.ch
              </a>
            </div>
            <div className="flex gap-4 mt-6">
              <a
                href="mailto:puls-berufe@oda-g-zh.ch"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors text-sm"
              >
                E-Mail senden
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Für Bildungsinstitute | puls-berufe.ch',
    description:
      'Gewinne qualifizierte Fachkräfte für deine Gesundheitsinstitution. Ausbildungsplätze ausschreiben, Berufsmessen und Kooperationen mit puls-berufe.ch.',
  }
}
