import '../styles/Sidebar.css'

const VIEWS = [
  { id: 'dashboard', label: 'Tableau de bord', icon: '📊' },
  { id: 'expenses',  label: 'Dépenses',        icon: '💸' },
  { id: 'budget',    label: 'Budgets',          icon: '🎯' },
]

function Sidebar({ categories, activeCategory, onCategoryChange, activeView, onViewChange, isOpen, byCategory }) {
  const totalMonth = byCategory.reduce((s, c) => s + c.total, 0)

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : 'sidebar--closed'}`}>
      <div className="sidebar__inner">

        {/* Navigation principale */}
        <div className="sidebar__section">
          <p className="sidebar__label">Navigation</p>
          <ul className="sidebar__menu">
            {VIEWS.map(v => (
              <li key={v.id}>
                <button
                  className={`sidebar__item ${activeView === v.id ? 'sidebar__item--active' : ''}`}
                  onClick={() => onViewChange(v.id)}
                >
                  <span className="sidebar__item-icon">{v.icon}</span>
                  <span>{v.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Filtres catégorie */}
        <div className="sidebar__section">
          <p className="sidebar__label">Catégories</p>
          <ul className="sidebar__menu">
            <li>
              <button
                className={`sidebar__item ${activeCategory === 'all' ? 'sidebar__item--active' : ''}`}
                onClick={() => onCategoryChange('all')}
              >
                <span className="sidebar__item-icon">🗂️</span>
                <span className="sidebar__item-name">Toutes</span>
                <span className="sidebar__count">{byCategory.reduce((s, c) => s + c.count, 0)}</span>
              </button>
            </li>
            {categories.map(cat => {
              const data = byCategory.find(c => c.id === cat.id)
              return (
                <li key={cat.id}>
                  <button
                    className={`sidebar__item ${activeCategory === cat.id ? 'sidebar__item--active' : ''}`}
                    onClick={() => onCategoryChange(cat.id)}
                    style={activeCategory === cat.id ? { '--item-clr': cat.color } : {}}
                  >
                    <span className="sidebar__item-icon">{cat.icon}</span>
                    <span className="sidebar__item-name">{cat.label}</span>
                    <span className="sidebar__count">{data?.count || 0}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Total rapide */}
        <div className="sidebar__total">
          <span className="sidebar__total-label">Total ce mois</span>
          <span className="sidebar__total-value">
            {totalMonth.toLocaleString('fr-FR')} <small>FCFA</small>
          </span>
        </div>

      </div>
    </aside>
  )
}

export default Sidebar
