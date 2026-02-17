'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { RichText } from '@payloadcms/richtext-lexical/react'

type AccordionBlockProps = {
  heading?: string
  subheading?: string
  items: Array<{
    question: string
    answer: any
  }>
}

export const AccordionBlockComponent: React.FC<AccordionBlockProps> = ({
  heading,
  subheading,
  items,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-16 px-4">
      <div className="container max-w-2xl mx-auto">
        {(heading || subheading) && (
          <div className="text-center mb-10">
            {heading && (
              <h2 className="text-2xl md:text-3xl font-bold mb-3">{heading}</h2>
            )}
            {subheading && (
              <p className="text-muted-foreground">{subheading}</p>
            )}
          </div>
        )}

        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-4 md:p-5 text-left font-medium hover:bg-muted/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="pr-4">{item.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-[#E6007E]" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 md:px-5 pb-4 md:pb-5 text-muted-foreground prose prose-sm max-w-none">
                      {typeof item.answer === 'string' ? (
                        <p>{item.answer}</p>
                      ) : (
                        <RichText data={item.answer} />
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
