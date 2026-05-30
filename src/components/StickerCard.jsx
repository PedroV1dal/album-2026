export default function StickerCard({ sticker, state, teamColor, teamTextColor, onToggle }) {
  const isOwned = state === 'owned'
  const isDuplicate = state === 'duplicate'
  const isMissing = state === 'missing'

  const typeIcon = sticker.foil ? '✨' : sticker.type === 'panorama' ? '📸' : ''

  return (
    <button
      className={`sticker-card ${state}`}
      onClick={() => onToggle(sticker.code)}
      title={`${sticker.code} – ${sticker.name}\nClique para alternar estado`}
      style={
        (isOwned || isDuplicate)
          ? { '--team-color': teamColor, '--team-text': teamTextColor }
          : {}
      }
    >
      {isDuplicate && <span className="duplicate-badge">2x</span>}
      {sticker.foil && (isOwned || isDuplicate) && <span className="foil-shine" />}

      <span className="sticker-code">{sticker.code}</span>
      <span className="sticker-name">
        {typeIcon && <span className="type-icon">{typeIcon}</span>}
        {sticker.name}
      </span>
    </button>
  )
}
