import type { Metadata } from 'next/types'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const dynamic = 'force-dynamic'

const levelLabel: Record<string, string> = {
  eba: 'EBA',
  efz: 'EFZ',
  hf: 'HF',
  bachelor: 'Bachelor',
  master: 'Master',
  weiterbildung: 'Weiterbildung',
}

const levelColor: Record<string, { bg: string; text: string }> = {
  eba: { bg: 'bg-amber-50 dark:bg-amber-950/30', text: 'text-amber-700 dark:text-amber-400' },
  efz: { bg: 'bg-[#E6007E]/5', text: 'text-[#E6007E]' },
  hf: { bg: 'bg-[#008BD2]/5', text: 'text-[#008BD2]' },
  bachelor: { bg: 'bg-violet-50 dark:bg-violet-950/30', text: 'text-violet-700 dark:text-violet-400' },
  master: { bg: 'bg-emerald-50 dark:bg-emerald-950/30', text: 'text-emerald-700 dark:text-emerald-400' },
  weiterbildung: { bg: 'bg-orange-50 dark:bg-orange-950/30', text: 'text-orange-700 dark:text-orange-400' },
}

const levelOrder = ['eba', 'efz', 'hf', 'bachelor', 'master', 'weiterbildung']

export default async function ProfessionsPage() {
  const payload = await getPayload({ config: configPromise })

  const professions = await payload.find({
    collection: 'professions',
    depth: 1,
    limit: 100,
    overrideAccess: false,
  })

  const professionDocs = professions.docs as any[]

  // Group by level
  const grouped: Record<string, any[]> = {}
  professionDocs.forEach((p) => {
    if (!grouped[p.level]) grouped[p.level] = []
    grouped[p.level].push(p)
  })

  const levelGroupLabels: Record<string, string> = {
    eba: 'Berufliche Grundbildung EBA',
    efz: 'Berufliche Grundbildung EFZ',
    hf: 'Höhere Fachschule HF',
    bachelor: 'Fachhochschule Bachelor',
    master: 'Master',
    weiterbildung: 'Weiterbildung',
  }

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-12">
        <h1 className="text-3xl md:text-4xl font-black mb-4">
          <span className="gradient-puls-text">23 Berufe</span> am Puls des Lebens
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Von der Berufslehre bis zum Masterabschluss – entdecke alle Gesundheitsberufe und finde deinen Weg.
        </p>
      </div>

      <div className="container space-y-12">
        {levelOrder
          .filter((level) => grouped[level]?.length > 0)
          .map((level) => (
            <section key={level}>
              <h2 className="text-xl font-bold mb-5 flex items-center gap-3">
                <span className={`text-sm font-bold px-2 py-1 rounded-full ${levelColor[level]?.bg || ''} ${levelColor[level]?.text || ''}`}>
                  {levelLabel[level]}
                </span>
                {levelGroupLabels[level]}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {grouped[level].map((profession: any) => (
                  <Link
                    key={profession.id}
                    href={`/berufe/${profession.slug}`}
                    className="group block bg-card border border-border rounded-xl p-5 card-hover"
                  >
                    <h3 className="font-semibold mb-2 group-hover:text-[#E6007E] transition-colors">
                      {profession.title}
                    </h3>
                    {profession.summary && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {profession.summary}
                      </p>
                    )}
                    {profession.duration && (
                      <span className="text-xs text-muted-foreground">
                        Dauer: {profession.duration}
                      </span>
                    )}
                    <div className="flex items-center gap-1 text-xs font-medium text-[#E6007E] mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      Beruf entdecken <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}

        {professionDocs.length === 0 && (
          <div className="bg-card border border-border rounded-2xl p-12 text-center">
            <p className="text-muted-foreground">
              Berufsprofile werden noch geladen. Bitte zuerst den Seed-Befehl ausführen.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Alle Gesundheitsberufe | puls-berufe.ch',
    description:
      '23 Gesundheitsberufe der Schweiz – von der beruflichen Grundbildung bis zum Masterabschluss. Jetzt deinen Weg finden!',
  }
}
