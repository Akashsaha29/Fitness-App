import React, { useEffect, useState } from 'react'
import { Play } from './Icons.jsx'
import { fetchVideo } from '../services/youtube.js'

/**
 * VideoCard — dynamic YouTube card with thumbnail, channel, watch button.
 * Falls back to mock data if no API key is set.
 *
 * @param {string} query     — search query (e.g. "incline dumbbell press proper form")
 * @param {string} kind      — "exercise" | "cooking" (for the label)
 * @param {string} relevance — short blurb shown above the card
 * @param {boolean} cooking  — biases the YouTube query
 */
const VideoCard = ({ query, kind = 'exercise', relevance, cooking = false }) => {
  const [video, setVideo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    setLoading(true)
    fetchVideo(query, { cooking })
      .then((v) => {
        if (alive) setVideo(v)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [query, cooking])

  return (
    <div className="surface-2 ring-shine rounded-2xl overflow-hidden">
      <div className="relative aspect-video bg-ink-800">
        {loading || !video ? (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-ink-800 to-ink-700" />
        ) : (
          <>
            <img
              src={video.thumb}
              alt={video.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/30 to-transparent" />

            {/* Pill */}
            <span className="absolute top-3 left-3 chip bg-ember-500 text-white">
              {kind === 'cooking' ? 'Cooking demo' : 'Watch demo'}
            </span>

            {/* Centered play */}
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center group"
              aria-label={`Watch: ${video.title}`}
            >
              <span
                className="h-14 w-14 rounded-full bg-ember-500 flex items-center justify-center
                           shadow-ember-glow group-hover:scale-110 transition-transform"
              >
                <Play size={22} className="text-white translate-x-0.5" />
              </span>
            </a>

            {/* Bottom meta */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="text-[11px] uppercase tracking-widest text-bone-200/70 mb-0.5">
                {video.channel}
              </div>
              <div className="text-sm font-semibold text-bone-50 line-clamp-2">
                {video.title}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="px-4 py-3 flex items-center justify-between gap-3">
        <div className="text-xs text-bone-200/65 leading-snug">
          {relevance ||
            (kind === 'cooking'
              ? 'Step-by-step kettle cooking guide.'
              : 'Watch this for proper form before training.')}
        </div>
        {video && (
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ember-btn !py-2 !px-3 text-xs"
          >
            Watch <Play size={14} />
          </a>
        )}
      </div>
    </div>
  )
}

export default VideoCard
