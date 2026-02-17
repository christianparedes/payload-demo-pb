import type { Metadata } from 'next/types'
import React from 'react'
import Link from 'next/link'
import { ArrowRight, Users, Shield, TrendingUp, Heart, CheckCircle2 } from 'lucide-react'

export const dynamic = 'force-static'

export default function ElternPage() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden" data-theme="dark">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: 'linear-gradient(135deg, #008BD2 0%, #006BA3 60%, #001a2e 100%)' }}
        />
        <div className="container">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <Users className="w-4 h-4" />
              Informationen für Eltern
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              Begleite dein Kind auf dem Weg in einen sinnvollen Beruf
            </h1>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Gesundheitsberufe bieten sichere Stellen, gute Löhne und echte Sinnhaftigkeit. Hier findest du alle Infos, um deinem Kind die richtige Entscheidung zu ermöglichen.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/berufe"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#008BD2] font-bold rounded-full hover:bg-white/90 transition-colors"
              >
                Berufe kennenlernen
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/veranstaltungen"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/50 text-white font-semibold rounded-full hover:border-white hover:bg-white/10 transition-colors"
              >
                Infoveranstaltungen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why healthcare? */}
      <section className="py-16 px-4">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">Warum Gesundheitsberuf?</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Gesundheitsberufe gehören zu den sichersten und sinnvollsten Karrierewegen der Schweiz.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Jobsicherheit', desc: 'Gesundheitsberufe sind krisenresistent – Fachkräfte werden immer gebraucht.', color: '#008BD2' },
              { icon: TrendingUp, title: 'Karrierechancen', desc: 'Klare Aufstiegswege vom EFZ bis zum Master – mit staatlicher Anerkennung.', color: '#E6007E' },
              { icon: Heart, title: 'Sinnhafter Job', desc: 'Jeden Tag Menschen helfen und einen echten Beitrag zur Gesellschaft leisten.', color: '#059669' },
              { icon: Users, title: 'Teamarbeit', desc: 'Arbeit in motivierten Teams mit einem starken Gemeinschaftsgefühl.', color: '#7C3AED' },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="bg-card border border-border rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: item.color + '15' }}>
                    <Icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Education paths explained */}
      <section className="py-16 px-4 bg-muted">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">Die Ausbildungswege erklärt</h2>
          <div className="space-y-4">
            {[
              {
                level: 'EBA / EFZ',
                color: '#E6007E',
                title: 'Berufliche Grundbildung (2–3 Jahre)',
                desc: 'Der klassische Einstieg: Dein Kind lernt im Betrieb und geht in die Berufsfachschule. Nach dem Abschluss kann ein EFZ als Sprungbrett für weitere Ausbildungen dienen.',
                example: 'z.B. FaGe EFZ, MPA EFZ, Dentalassistent/in EFZ',
              },
              {
                level: 'HF',
                color: '#008BD2',
                title: 'Höhere Fachschule (3 Jahre)',
                desc: 'Nach dem EFZ oder der Matura: Vertieftes Wissen und praktische Kompetenz für leitende Positionen. Anerkanntes Diplom auf Hochschulniveau.',
                example: 'z.B. Pflegefachfrau/-mann HF, Rettungssanitäter/in HF',
              },
              {
                level: 'FH',
                color: '#7C3AED',
                title: 'Fachhochschule Bachelor (3 Jahre)',
                desc: 'Mit Berufsmatura oder EFZ + Berufsmatura: Akademischer Abschluss mit hohem Praxisbezug. Ideal für Führungsaufgaben oder späteres Masterstudium.',
                example: 'z.B. Bachelor in Pflege, Physiotherapie, Hebamme',
              },
            ].map((path, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-5 flex gap-4">
                <span
                  className="text-xs font-black px-2.5 py-1 rounded-lg self-start flex-shrink-0"
                  style={{ backgroundColor: path.color + '15', color: path.color }}
                >
                  {path.level}
                </span>
                <div>
                  <h3 className="font-bold mb-1">{path.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{path.desc}</p>
                  <p className="text-xs text-muted-foreground/70 italic">{path.example}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ for parents */}
      <section className="py-16 px-4">
        <div className="container max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10">Häufige Fragen von Eltern</h2>
          <div className="space-y-4">
            {[
              { q: 'Ist ein Gesundheitsberuf körperlich zu anstrengend?', a: 'Physische Belastung ist vorhanden, aber durch ergonomische Arbeitsmittel und Teamarbeit gut handhabbar. Viele Berufe haben auch administrativere oder technische Anteile.' },
              { q: 'Wie sicher ist die Stelle nach der Ausbildung?', a: 'Sehr sicher. Die Schweiz hat akuten Fachkräftemangel im Gesundheitswesen. Ausgebildete Fachkräfte finden praktisch immer Stellen.' },
              { q: 'Was verdient mein Kind nach der Ausbildung?', a: 'FaGe EFZ: ca. CHF 4500–5500/Monat. Pflege HF: ca. CHF 5500–7000. Bachelor in Pflege: ab CHF 6500. Mit Erfahrung und Weiterbildung deutlich mehr.' },
              { q: 'Gibt es Möglichkeiten zur Weiterbildung?', a: 'Absolut – Gesundheitsberufe bieten klare Aufstiegswege. Von EFZ zu HF zu Bachelor zu Master. Mit Berufsmatura stehen alle Wege offen.' },
            ].map((faq, i) => (
              <div key={i} className="border border-border rounded-xl p-5">
                <h3 className="font-semibold mb-2 text-[#008BD2]">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Persönliche Beratung gewünscht?</h2>
          <p className="text-muted-foreground mb-8">
            Das Team der Laufbahnberatung am biz Oerlikon berät euch kostenlos und hilft bei der Berufswahl.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/veranstaltungen"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008BD2] text-white font-semibold hover:bg-[#006BA3] transition-colors"
            >
              Infoveranstaltungen
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:info@puls-berufe.ch"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border-2 border-[#008BD2] text-[#008BD2] font-semibold hover:bg-[#008BD2] hover:text-white transition-all"
            >
              Kontakt aufnehmen
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Für Eltern | puls-berufe.ch',
    description:
      'Informationen für Eltern: Gesundheitsberufe in der Schweiz – Ausbildungswege, Lohn, Karrierechancen und wie du dein Kind bei der Berufswahl unterstützen kannst.',
  }
}
