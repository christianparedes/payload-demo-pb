'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

type StatsBlockProps = {
  heading?: string
  stats: Array<{
    value: string
    label: string
    description?: string
  }>
  style?: 'gradient' | 'dark' | 'light' | 'cards'
}

function AnimatedNumber({ value }: { value: string }) {
  const [displayed, setDisplayed] = useState('0')
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          // Extract numeric part
          const numericMatch = value.match(/(\d+)/)
          if (!numericMatch) {
            setDisplayed(value)
            return
          }
          const target = parseInt(numericMatch[1], 10)
          const suffix = value.replace(numericMatch[1], '')
          const duration = 2000
          const steps = 60
          const stepTime = duration / steps
          let current = 0
          const timer = setInterval(() => {
            current += target / steps
            if (current >= target) {
              setDisplayed(target + suffix)
              clearInterval(timer)
            } else {
              setDisplayed(Math.floor(current) + suffix)
            }
          }, stepTime)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{displayed}</span>
}

export const StatsBlockComponent: React.FC<StatsBlockProps> = ({ heading, stats, style = 'gradient' }) => {
  const bgClass = {
    gradient: 'gradient-puls text-white',
    dark: 'bg-foreground text-background',
    light: 'bg-muted',
    cards: 'bg-transparent',
  }[style]

  const cardClass = {
    gradient: 'bg-white/10 backdrop-blur-sm rounded-2xl p-6',
    dark: 'bg-white/10 rounded-2xl p-6',
    light: 'bg-background rounded-2xl p-6 shadow-sm border border-border',
    cards: 'bg-card rounded-2xl p-6 shadow-sm border border-border',
  }[style]

  return (
    <section className={`py-16 px-4 ${bgClass}`}>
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
        <div className={`grid grid-cols-2 md:grid-cols-${Math.min(stats.length, 4)} gap-4 md:gap-6`}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`text-center ${cardClass}`}
            >
              <div className="text-4xl md:text-5xl font-black mb-2 tracking-tight">
                <AnimatedNumber value={stat.value} />
              </div>
              <div className="font-semibold text-base md:text-lg mb-1">{stat.label}</div>
              {stat.description && (
                <div className="text-sm opacity-70">{stat.description}</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
