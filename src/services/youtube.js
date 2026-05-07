// YouTube Data API v3 service.
// - Tries the live API if VITE_YOUTUBE_API_KEY is set.
// - Caches results in localStorage for 7 days to save quota.
// - Falls back to curated mock data on failure / missing key.

import { getMockVideo } from './mockVideos.js'

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY
const ENDPOINT = 'https://www.googleapis.com/youtube/v3/search'
const CACHE_KEY = 'forge:yt:cache:v1'
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 days

// ----- cache helpers ----------------------------------------------
const readCache = () => {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

const writeCache = (cache) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
  } catch {
    /* quota exceeded — silently ignore */
  }
}

const getFromCache = (key) => {
  const cache = readCache()
  const hit = cache[key]
  if (!hit) return null
  if (Date.now() - hit.t > CACHE_TTL_MS) return null
  return hit.v
}

const putInCache = (key, value) => {
  const cache = readCache()
  cache[key] = { t: Date.now(), v: value }
  writeCache(cache)
}

// ----- normalizer -------------------------------------------------
const normalize = (item, fallbackQuery) => ({
  videoId: item?.id?.videoId || null,
  title: item?.snippet?.title || `${fallbackQuery} — Tutorial`,
  channel: item?.snippet?.channelTitle || 'YouTube',
  thumb:
    item?.snippet?.thumbnails?.medium?.url ||
    item?.snippet?.thumbnails?.high?.url ||
    item?.snippet?.thumbnails?.default?.url,
  url: item?.id?.videoId
    ? `https://www.youtube.com/watch?v=${item.id.videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(fallbackQuery)}`,
  publishedAt: item?.snippet?.publishedAt || null
})

// ----- public API -------------------------------------------------
/**
 * Fetch the best-matching YouTube video for a query.
 * Returns a normalized { title, channel, thumb, url } object.
 *
 * @param {string} query
 * @param {object} options
 * @param {boolean} [options.recent=true]  Bias toward 2025+ uploads
 * @param {boolean} [options.cooking=false] Cooking videos: stricter relevance
 */
export const fetchVideo = async (query, options = {}) => {
  const { recent = true, cooking = false } = options
  const cacheKey = `${query}::${cooking ? 'cook' : 'fit'}::${recent ? 'recent' : 'any'}`

  // 1. cache
  const cached = getFromCache(cacheKey)
  if (cached) return cached

  // 2. no API key → mock
  if (!API_KEY) {
    const mock = getMockVideo(query)
    putInCache(cacheKey, mock)
    return mock
  }

  // 3. live API
  try {
    const params = new URLSearchParams({
      part: 'snippet',
      q: query,
      type: 'video',
      maxResults: '1',
      videoEmbeddable: 'true',
      safeSearch: 'strict',
      relevanceLanguage: 'en',
      key: API_KEY
    })
    if (recent) {
      // "publishedAfter" gives recent results when available
      const recentISO = new Date(Date.UTC(2025, 0, 1)).toISOString()
      params.set('publishedAfter', recentISO)
    }

    const res = await fetch(`${ENDPOINT}?${params.toString()}`)
    if (!res.ok) throw new Error(`YouTube API ${res.status}`)
    const data = await res.json()

    const item = data?.items?.[0]
    if (!item) {
      const mock = getMockVideo(query)
      putInCache(cacheKey, mock)
      return mock
    }

    const result = normalize(item, query)
    putInCache(cacheKey, result)
    return result
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[YouTube] fetch failed, using mock:', err.message)
    const mock = getMockVideo(query)
    putInCache(cacheKey, mock)
    return mock
  }
}

/**
 * Build a high-quality search query for an exercise.
 */
export const buildExerciseQuery = (exerciseName) => {
  const cleaned = exerciseName
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  // Bias toward beginner-friendly form tutorials
  return `${cleaned} proper form`
}

/**
 * Build a high-quality search query for a kettle recipe.
 */
export const buildKettleQuery = (recipeName) => {
  const cleaned = recipeName
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return `electric kettle ${cleaned} hostel`
}
