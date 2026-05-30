import { useState, useEffect, useRef } from 'react'
import { ALL_SECTIONS } from './data/albumData'
import { useAlbum } from './hooks/useAlbum'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import TeamSection from './components/TeamSection'

export default function App() {
  const { toggle, resetAll, getState, stats, teamStats, exportDuplicates } = useAlbum()
  const [activeSection, setActiveSection] = useState(ALL_SECTIONS[0]?.code)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const mainRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting)
        if (visible) {
          setActiveSection(visible.target.id.replace('section-', ''))
        }
      },
      { threshold: 0.2 }
    )
    ALL_SECTIONS.forEach(s => {
      const el = document.getElementById(`section-${s.code}`)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Navbar
        stats={stats}
        exportDuplicates={exportDuplicates}
        onReset={resetAll}
      />

      <div className="layout">
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(o => !o)}
          title={sidebarOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {sidebarOpen ? '◀' : '▶'}
        </button>

        {sidebarOpen && (
          <Sidebar
            teamStats={teamStats}
            activeSection={activeSection}
          />
        )}

        <main className="album-main" ref={mainRef}>
          <div className="album-legend">
            <span className="legend-item missing-legend">⬜ Falta</span>
            <span className="legend-item owned-legend">🟩 Colada</span>
            <span className="legend-item duplicate-legend">🔄 Repetida</span>
            <span className="legend-hint">Clique para alternar estado</span>
          </div>

          {ALL_SECTIONS.map(section => (
            <TeamSection
              key={section.code}
              section={section}
              getState={getState}
              teamStats={teamStats}
              onToggle={toggle}
            />
          ))}
        </main>
      </div>
    </div>
  )
}
