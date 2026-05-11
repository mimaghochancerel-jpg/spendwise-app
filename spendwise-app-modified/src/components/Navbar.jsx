import '../styles/Navbar.css'

function Navbar({
  theme, onToggleTheme, onNewExpense,
  sidebarOpen, onToggleSidebar,
  activeMonth, activeYear, onMonthChange, onYearChange, months
}) {
  const years = [activeYear - 1, activeYear, activeYear + 1]

  return (
    <header className="navbar">
      <div className="navbar__left">
        <button className="navbar__burger" onClick={onToggleSidebar} aria-label="Menu">
          <span className={`burger ${sidebarOpen ? 'burger--open' : ''}`}>
            <span /><span /><span />
          </span>
        </button>
        <div className="navbar__brand">
          <div className="navbar__logo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 6v2M12 16v2M8 12h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 9.5C9 8.1 10.3 7 12 7s3 1.1 3 2.5c0 1.3-1 2-2 2.5-1 .5-1 1-1 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="navbar__title">SpendWise</span>
          <span className="navbar__tagline">FCFA</span>
        </div>
      </div>

      {/* Sélecteur mois/année */}
      <div className="navbar__period">
        <select
          className="navbar__select"
          value={activeMonth}
          onChange={e => onMonthChange(Number(e.target.value))}
        >
          {months.map((m, i) => (
            <option key={i} value={i}>{m}</option>
          ))}
        </select>
        <select
          className="navbar__select"
          value={activeYear}
          onChange={e => onYearChange(Number(e.target.value))}
        >
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <div className="navbar__right">
        {/* Toggle dark/light */}
        <button className="navbar__theme-btn" onClick={onToggleTheme} aria-label="Changer le thème">
          {theme === 'dark' ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
            </svg>
          )}
        </button>

        <button className="btn btn--primary navbar__new-btn" onClick={onNewExpense}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/>
            <line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          <span>Ajouter</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
