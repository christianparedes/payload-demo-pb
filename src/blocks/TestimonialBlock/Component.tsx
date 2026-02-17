'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import type { Media } from '@/payload-types'

type TestimonialBlockProps = {
  heading?: string
  subheading?: string
  testimonials: Array<{
    quote: string
    name: string
    role?: string
    profession?: string
    image?: Media | string | null
    audience?: string
  }>
}

const audienceColor: Record<string, string> = {
  schueler: 'bg-[#E6007E]',
  eltern: 'bg-[#008BD2]',
  quereinstieg: 'bg-amber-500',
  lernende: 'bg-violet-600',
}

const audienceLabel: Record<string, string> = {
  schueler: 'Schüler:in',
  eltern: 'Elternteil',
  quereinstieg: 'Quereinstieg',
  lernende: 'Lernende/r',
}

export const TestimonialBlockComponent: React.FC<TestimonialBlockProps> = ({
  heading,
  subheading,
  testimonials,
}) => {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-hover bg-card border border-border rounded-2xl p-6 flex flex-col gap-4"
            >
              {t.audience && (
                <span className={`self-start text-xs font-semibold text-white px-2 py-1 rounded-full ${audienceColor[t.audience] || 'bg-muted-foreground'}`}>
                  {audienceLabel[t.audience] || t.audience}
                </span>
              )}

              <Quote className="w-6 h-6 text-[#E6007E] flex-shrink-0" />

              <blockquote className="text-foreground/90 italic leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 mt-2 border-t border-border pt-4">
                {t.image && typeof t.image !== 'string' && (t.image as Media).url && (
                  <img
                    src={(t.image as Media).url!}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                  />
                )}
                {(!t.image || typeof t.image === 'string') && (
                  <div className="w-10 h-10 rounded-full gradient-puls flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  {t.role && <div className="text-xs text-muted-foreground">{t.role}</div>}
                  {t.profession && <div className="text-xs text-muted-foreground">{t.profession}</div>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
