import { useRef } from 'react'
import StickerCard from './StickerCard'

export default function TeamSection({ section, getState, teamStats, onToggle }) {
  const ref = useRef(null)
  const stats = teamStats(section)
  const pct = Math.round(((stats.owned + stats.duplicate) / stats.total) * 100)

  return (
    <section
      className="team-section"
      id={`section-${section.code}`}
      ref={ref}
      style={{ '--team-color': section.color, '--team-text': section.textColor }}
    >
      <div className="team-header">
        <div className="team-header-left">
          <span className="team-flag">{section.flag}</span>
          <div className="team-info">
            <h2 className="team-name">{section.name}</h2>
            {section.confederation && (
              <span className="team-conf">{section.confederation}</span>
            )}
          </div>
        </div>
        <div className="team-progress-wrap">
          <span className="team-progress-label">
            {stats.owned + stats.duplicate}/{stats.total}
          </span>
          <div className="team-progress-bar">
            <div className="team-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          {stats.duplicate > 0 && (
            <span className="team-dupes-label">{stats.duplicate} rep.</span>
          )}
        </div>
      </div>

      <div className="sticker-grid">
        {section.stickers.map(sticker => (
          <StickerCard
            key={sticker.code}
            sticker={sticker}
            state={getState(sticker.code)}
            teamColor={section.color}
            teamTextColor={section.textColor}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  )
}
