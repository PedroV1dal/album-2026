import { useState, useCallback, useMemo } from 'react'
import { ALL_SECTIONS, TOTAL_STICKERS } from '../data/albumData'

const STORAGE_KEY = 'album-copa-2026'

// States cycle: missing → owned → duplicate → missing
const NEXT_STATE = { missing: 'owned', owned: 'duplicate', duplicate: 'missing' }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function useAlbum() {
  const [stickerStates, setStickerStates] = useState(loadState)

  const toggle = useCallback((code) => {
    setStickerStates(prev => {
      const current = prev[code] || 'missing'
      const next = NEXT_STATE[current]
      const updated = { ...prev }
      if (next === 'missing') {
        delete updated[code]
      } else {
        updated[code] = next
      }
      saveState(updated)
      return updated
    })
  }, [])

  const resetAll = useCallback(() => {
    setStickerStates({})
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const getState = useCallback((code) => stickerStates[code] || 'missing', [stickerStates])

  const stats = useMemo(() => {
    const owned = Object.values(stickerStates).filter(s => s === 'owned').length
    const duplicate = Object.values(stickerStates).filter(s => s === 'duplicate').length
    const total = TOTAL_STICKERS
    return {
      total,
      owned,
      duplicate,
      missing: total - owned - duplicate,
      percent: Math.round(((owned + duplicate) / total) * 100),
    }
  }, [stickerStates])

  const teamStats = useCallback((section) => {
    const total = section.stickers.length
    const owned = section.stickers.filter(s => (stickerStates[s.code] || 'missing') === 'owned').length
    const duplicate = section.stickers.filter(s => (stickerStates[s.code] || 'missing') === 'duplicate').length
    return { total, owned, duplicate, missing: total - owned - duplicate }
  }, [stickerStates])

  const exportDuplicates = useCallback(() => {
    const lines = []
    for (const section of ALL_SECTIONS) {
      const dupes = section.stickers
        .filter(s => stickerStates[s.code] === 'duplicate')
        .map(s => s.code)
      if (dupes.length > 0) {
        lines.push(`${section.name}: ${dupes.join(', ')}`)
      }
    }
    return lines.length > 0
      ? `Figurinhas repetidas – Álbum Copa 2026\n\n${lines.join('\n')}`
      : ''
  }, [stickerStates])

  return { toggle, resetAll, getState, stats, teamStats, exportDuplicates }
}
