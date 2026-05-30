import { useState } from 'react'
import { ALL_SECTIONS } from '../data/albumData'

export default function Sidebar({ teamStats, activeSection }) {
  const [search, setSearch] = useState('')

  const filtered = ALL_SECTIONS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.code.toLowerCase().includes(search.toLowerCase())
  )

  const scrollTo = (code) => {
    document.getElementById(`section-${code}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-search">
        <input
          type="text"
          placeholder="Buscar seleção..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <ul className="sidebar-list">
        {filtered.map(section => {
          const stats = teamStats(section)
          const pct = Math.round(((stats.owned + stats.duplicate) / stats.total) * 100)
          const isActive = activeSection === section.code

          return (
            <li
              key={section.code}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => scrollTo(section.code)}
              style={{ '--team-color': section.color }}
            >
              <span className="sidebar-flag">{section.flag}</span>
              <div className="sidebar-info">
                <span className="sidebar-name">{section.name}</span>
                <div className="sidebar-bar">
                  <div className="sidebar-bar-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <span className="sidebar-pct">{pct}%</span>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
