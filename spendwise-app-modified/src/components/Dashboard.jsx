import '../styles/Dashboard.css'

function fmt(n) {
  return n.toLocaleString('fr-FR')
}

function MiniBar({ percent, color }) {
  return (
    <div className="mini-bar">
      <div
        className="mini-bar__fill"
        style={{ width: `${Math.min(percent, 100)}%`, background: color }}
      />
    </div>
  )
}

function Dashboard({ stats, categories, byCategory, expenses, budgets, month, year }) {
  const { totalMonth, count } = stats
  const topCat = [...byCategory].sort((a, b) => b.total - a.total)[0]
  const totalBudget = Object.values(budgets).reduce((s, v) => s + v, 0)
  const budgetUsed  = totalBudget > 0 ? Math.round((totalMonth / totalBudget) * 100) : 0

  const recent = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard__header">
        <div>
          <h1 className="dashboard__title">Tableau de bord</h1>
          <p className="dashboard__subtitle">{month} {year} — Vue d'ensemble de vos finances</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-card--main">
          <div className="kpi-card__icon">💸</div>
          <div className="kpi-card__body">
            <span className="kpi-card__value">{fmt(totalMonth)}</span>
            <span className="kpi-card__unit">FCFA</span>
            <span className="kpi-card__label">Dépensé ce mois</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card__icon">🧾</div>
          <div className="kpi-card__body">
            <span className="kpi-card__value">{count}</span>
            <span className="kpi-card__label">Transactions</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card__icon">🎯</div>
          <div className="kpi-card__body">
            <span className="kpi-card__value" style={{ color: budgetUsed > 90 ? 'var(--danger)' : budgetUsed > 70 ? 'var(--warning)' : 'var(--success)' }}>
              {budgetUsed}%
            </span>
            <span className="kpi-card__label">Budget utilisé</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card__icon">{topCat?.icon || '📦'}</div>
          <div className="kpi-card__body">
            <span className="kpi-card__value" style={{ color: topCat?.color }}>
              {topCat?.label || '—'}
            </span>
            <span className="kpi-card__label">Catégorie principale</span>
          </div>
        </div>
      </div>

      <div className="dashboard__grid">
        {/* Répartition par catégorie */}
        <div className="dash-card dash-card--categories">
          <h2 className="dash-card__title">Répartition par catégorie</h2>
          <div className="cat-list">
            {byCategory
              .filter(c => c.total > 0)
              .sort((a, b) => b.total - a.total)
              .map(cat => {
                const pct = totalMonth > 0 ? Math.round((cat.total / totalMonth) * 100) : 0
                return (
                  <div key={cat.id} className="cat-row">
                    <div className="cat-row__left">
                      <span className="cat-row__icon">{cat.icon}</span>
                      <div className="cat-row__info">
                        <span className="cat-row__name">{cat.label}</span>
                        <span className="cat-row__count">{cat.count} dépense{cat.count > 1 ? 's' : ''}</span>
                      </div>
                    </div>
                    <div className="cat-row__right">
                      <span className="cat-row__amount" style={{ color: cat.color }}>
                        {fmt(cat.total)} <small>FCFA</small>
                      </span>
                      <span className="cat-row__pct">{pct}%</span>
                    </div>
                    <MiniBar percent={pct} color={cat.color} />
                  </div>
                )
              })}
            {byCategory.filter(c => c.total > 0).length === 0 && (
              <p className="dash-card__empty">Aucune dépense ce mois</p>
            )}
          </div>
        </div>

        {/* Budgets */}
        <div className="dash-card dash-card--budgets">
          <h2 className="dash-card__title">État des budgets</h2>
          <div className="budget-list">
            {byCategory
              .filter(c => c.budget > 0)
              .map(cat => {
                const pct = Math.round((cat.total / cat.budget) * 100)
                const over = pct > 100
                const warn = pct > 80
                return (
                  <div key={cat.id} className="budget-row">
                    <div className="budget-row__header">
                      <span className="budget-row__icon">{cat.icon}</span>
                      <span className="budget-row__name">{cat.label}</span>
                      <span className={`budget-row__pct ${over ? 'budget-row__pct--over' : warn ? 'budget-row__pct--warn' : ''}`}>
                        {pct}%
                      </span>
                    </div>
                    <div className="budget-progress">
                      <div
                        className={`budget-progress__fill ${over ? 'budget-progress__fill--over' : warn ? 'budget-progress__fill--warn' : ''}`}
                        style={{ width: `${Math.min(pct, 100)}%`, background: over ? 'var(--danger)' : warn ? 'var(--warning)' : cat.color }}
                      />
                    </div>
                    <div className="budget-row__amounts">
                      <span>{fmt(cat.total)} FCFA</span>
                      <span className="budget-row__budget-total">/ {fmt(cat.budget)} FCFA</span>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>

        {/* Transactions récentes */}
        <div className="dash-card dash-card--recent">
          <h2 className="dash-card__title">Transactions récentes</h2>
          <div className="recent-list">
            {recent.length === 0 && <p className="dash-card__empty">Aucune transaction</p>}
            {recent.map(exp => {
              const cat = categories.find(c => c.id === exp.category)
              return (
                <div key={exp.id} className="recent-item">
                  <div className="recent-item__icon" style={{ background: cat?.color + '20' }}>
                    {cat?.icon || '📦'}
                  </div>
                  <div className="recent-item__info">
                    <span className="recent-item__label">{exp.label}</span>
                    <span className="recent-item__date">{new Date(exp.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <span className="recent-item__amount" style={{ color: cat?.color }}>
                    -{fmt(exp.amount)} <small>FCFA</small>
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
