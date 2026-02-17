'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

type VideoBlockProps = {
  heading?: string
  videoUrl: string
  caption?: string
  style?: 'full' | 'contained' | 'background'
  autoplay?: boolean
}

function getEmbedUrl(url: string, autoplay = false): string {
  // YouTube
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  if (ytMatch) {
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      ...(autoplay ? { autoplay: '1', mute: '1' } : {}),
    })
    return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?${params}`
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/)
  if (vimeoMatch) {
    const params = new URLSearchParams({
      ...(autoplay ? { autoplay: '1', muted: '1' } : {}),
    })
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?${params}`
  }

  return url
}

function getThumbnailUrl(url: string): string | null {
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
  if (ytMatch) {
    return `https://img.youtube.com/vi/${ytMatch[1]}/maxresdefault.jpg`
  }
  return null
}

export const VideoBlockComponent: React.FC<VideoBlockProps> = ({
  heading,
  videoUrl,
  caption,
  style = 'contained',
  autoplay = false,
}) => {
  const [playing, setPlaying] = useState(autoplay)
  const embedUrl = getEmbedUrl(videoUrl, playing)
  const thumbnail = getThumbnailUrl(videoUrl)

  const wrapperClass = {
    full: 'w-full',
    contained: 'container max-w-4xl mx-auto',
    background: 'container max-w-4xl mx-auto',
  }[style]

  return (
    <section className={`py-12 px-4 ${style === 'background' ? 'bg-muted' : ''}`}>
      {heading && (
        <div className="container text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">{heading}</h2>
        </div>
      )}

      <div className={wrapperClass}>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video rounded-2xl overflow-hidden bg-foreground shadow-2xl"
        >
          {!playing && thumbnail ? (
            <div className="relative w-full h-full">
              <img
                src={thumbnail}
                alt={caption || 'Video Vorschau'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <button
                  onClick={() => setPlaying(true)}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full gradient-puls flex items-center justify-center shadow-2xl pulse-glow transition-transform hover:scale-110"
                  aria-label="Video abspielen"
                >
                  <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
                </button>
              </div>
            </div>
          ) : (
            <iframe
              src={embedUrl}
              title={caption || 'Video'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          )}
        </motion.div>

        {caption && (
          <p className="text-center text-sm text-muted-foreground mt-3">{caption}</p>
        )}
      </div>
    </section>
  )
}
