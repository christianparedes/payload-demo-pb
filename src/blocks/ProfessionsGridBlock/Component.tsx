'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

type Profession = {
  id: string
  title: string
  shortTitle?: string
  level: string
  summary?: string
  slug?: string
  color?: string
}

type ProfessionsGridBlockProps = {
  heading?: string
  subheading?: string
  limit?: number
  showViewAll?: boolean
  layout?: 'grid' | 'bento' | 'list'
  professions?: Profession[]
}

const levelLabel: Record<string, string> = {
  eba: 'EBA',
  efz: 'EFZ',
  hf: 'HF',
  bachelor: 'Bachelor',
  master: 'Master',
  weiterbildung: 'Weiterbildung',
}

const levelColor: Record<string, { bg: string; text: string; border: string }> = {
  eba: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  efz: { bg: 'bg-[#E6007E]/5', text: 'text-[#E6007E]', border: 'border-[#E6007E]/20' },
  hf: { bg: 'bg-[#008BD2]/5', text: 'text-[#008BD2]', border: 'border-[#008BD2]/20' },
  bachelor: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  master: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  weiterbildung: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
}

// Demo professions for display
const DEMO_PROFESSIONS: Profession[] = [
  { id: '1', title: 'Fachfrau/-mann Gesundheit EFZ', shortTitle: 'FaGe EFZ', level: 'efz', summary: 'Die FaGe ist eine der meistgewählten Gesundheitsausbildungen der Schweiz – vielseitig, sinnvoll und zukunftssicher.', slug: 'fachfrau-mann-gesundheit-efz' },
  { id: '2', title: 'Pflegefachfrau/-mann HF', shortTitle: 'Pflege HF', level: 'hf', summary: 'Die Pflegeausbildung HF öffnet Türen in Spitäler, Kliniken und Langzeitpflege – mit besten Karrierechancen.', slug: 'pflegefachfrau-mann-hf' },
  { id: '3', title: 'Bachelor in Pflege', shortTitle: 'Bachelor Pflege', level: 'bachelor', summary: 'Akademische Pflegeausbildung mit breiten Karrieremöglichkeiten im In- und Ausland.', slug: 'bachelor-pflege' },
  { id: '4', title: 'Medizinische Praxisassistenz EFZ', shortTitle: 'MPA EFZ', level: 'efz', summary: 'Im Herzen der Arztpraxis: als MPA bist du erste Anlaufstelle für Patient:innen.', slug: 'medizinische-praxisassistenz-efz' },
  { id: '5', title: 'Rettungssanitäter/in HF', shortTitle: 'Rettungssanitäter HF', level: 'hf', summary: 'Action, Verantwortung und täglich Menschenleben retten – Rettungssanitäter:in ist ein besonderer Beruf.', slug: 'rettungssanitaeter-hf' },
  { id: '6', title: 'Dentalassistentin / Dentalassistent EFZ', shortTitle: 'DA EFZ', level: 'efz', summary: 'Zahngesundheit für alle: als DA arbeitest du eng mit dem Behandlungsteam zusammen.', slug: 'dentalassistent-efz' },
]

export const ProfessionsGridBlockComponent: React.FC<ProfessionsGridBlockProps> = ({
  heading = '23 Berufe am Puls des Lebens',
  subheading,
  limit = 6,
  showViewAll = true,
  layout = 'grid',
  professions,
}) => {
  const displayProfessions = (professions || DEMO_PROFESSIONS).slice(0, limit)

  return (
    <section className="py-16 px-4">
      <div className="container">
        {(heading || subheading) && (
          <div className="text-center mb-12">
            {heading && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-bold mb-3"
              >
                {heading}
              </motion.h2>
            )}
            {subheading && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground text-lg"
              >
                {subheading}
              </motion.p>
            )}
          </div>
        )}

        {layout === 'bento' ? (
          /* Bento grid layout */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
            {displayProfessions.map((profession, i) => {
              const colors = levelColor[profession.level] || levelColor.efz
              const isLarge = i === 0 || i === 4
              return (
                <motion.div
                  key={profession.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`${isLarge ? 'col-span-2 row-span-2' : ''}`}
                >
                  <Link
                    href={profession.slug ? `/berufe/${profession.slug}` : '/berufe'}
                    className={`block h-full rounded-2xl border-2 p-5 card-hover group ${colors.bg} ${colors.border}`}
                  >
                    <div className="flex flex-col h-full">
                      <span className={`self-start text-xs font-bold px-2 py-0.5 rounded-full mb-3 ${colors.text} ${colors.bg}`}>
                        {levelLabel[profession.level] || profession.level}
                      </span>
                      <h3 className={`font-bold ${isLarge ? 'text-lg' : 'text-sm'} leading-snug flex-1`}>
                        {profession.shortTitle || profession.title}
                      </h3>
                      {isLarge && profession.summary && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{profession.summary}</p>
                      )}
                      <div className={`flex items-center gap-1 text-xs font-medium mt-3 ${colors.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                        Mehr erfahren <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        ) : layout === 'list' ? (
          /* List layout */
          <div className="space-y-2">
            {displayProfessions.map((profession, i) => {
              const colors = levelColor[profession.level] || levelColor.efz
              return (
                <motion.div
                  key={profession.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={profession.slug ? `/berufe/${profession.slug}` : '/berufe'}
                    className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-[#E6007E] bg-card transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${colors.bg} ${colors.text}`}>
                        {levelLabel[profession.level]}
                      </span>
                      <span className="font-medium">{profession.title}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-[#E6007E] transition-colors" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        ) : (
          /* Default grid layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayProfessions.map((profession, i) => {
              const colors = levelColor[profession.level] || levelColor.efz
              return (
                <motion.div
                  key={profession.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={profession.slug ? `/berufe/${profession.slug}` : '/berufe'}
                    className="block h-full bg-card border border-border rounded-2xl p-5 card-hover group"
                  >
                    <span className={`inline-block text-xs font-bold px-2 py-1 rounded-full mb-4 ${colors.bg} ${colors.text}`}>
                      {levelLabel[profession.level] || profession.level}
                    </span>
                    <h3 className="font-semibold text-base mb-2 group-hover:text-[#E6007E] transition-colors">
                      {profession.title}
                    </h3>
                    {profession.summary && (
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {profession.summary}
                      </p>
                    )}
                    <div className="flex items-center gap-1 text-xs font-medium text-[#E6007E] mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      Beruf entdecken <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        )}

        {showViewAll && (
          <div className="text-center mt-10">
            <Link
              href="/berufe"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#E6007E] text-[#E6007E] font-semibold hover:bg-[#E6007E] hover:text-white transition-all duration-200"
            >
              Alle 23 Berufe entdecken
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
