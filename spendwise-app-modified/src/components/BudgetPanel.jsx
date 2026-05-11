import { useState } from 'react'
import '../styles/BudgetPanel.css'

function fmt(n) { return n.toLocaleString('fr-FR') }

function BudgetPanel({ categories, budgets, onUpdateBudget, byCategory }) {
  const [editing, setEditing] = useState(null)
  const [tempVal, setTempVal] = useState('')

  const startEdit = (catId) => {
    setEditing(catId)
    setTempVal(String(budgets[catId] || 0))
  }

  const saveEdit = (catId) => {
    const val = Number(tempVal)
    if (!isNaN(val) && val >= 0) onUpdateBudget(catId, val)
    setEditing(null)
  }

  const totalBudget = Object.values(budgets).reduce((s, v) => s + v, 0)
  const totalSpent  = byCategory.reduce((s, c) => s + c.total, 0)
  const remaining   = totalBudget - totalSpent
  const globalPct   = totalBudget > 0 ? Math.round((totalSpent / totalBudget) * 100) : 0

  return (
    <div className="budget-panel">
      <div className="budget-panel__header">
        <div>
          <h1 className="budget-panel__title">Gestion des budgets</h1>
          <p className="budget-panel__subtitle">Définissez vos limites mensuelles par catégorie</p>
        </div>
      </div>

      {/* Résumé global */}
      <div className="budget-summary">
        <div className="budget-summary__item">
          <span className="budget-summary__icon">🎯</span>
          <div>
            <span className="budget-summary__val">{fmt(totalBudget)}</span>
            <span className="budget-summary__lbl">FCFA — Budget total</span>
          </div>
        </div>
        <div className="budget-summary__item">
          <span className="budget-summary__icon">💸</span>
          <div>
            <span className="budget-summary__val" style={{ color: 'var(--danger)' }}>{fmt(totalSpent)}</span>
            <span className="budget-summary__lbl">FCFA — Dépensé</span>
          </div>
        </div>
        <div className="budget-summary__item">
          <span className="budget-summary__icon">{remaining >= 0 ? '✅' : '⚠️'}</span>
          <div>
            <span className="budget-summary__val" style={{ color: remaining >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              {fmt(Math.abs(remaining))}
            </span>
            <span className="budget-summary__lbl">FCFA — {remaining >= 0 ? 'Restant' : 'Dépassement'}</span>
          </div>
        </div>
        <div className="budget-summary__item">
          <span className="budget-summary__icon">📊</span>
          <div>
            <span className="budget-summary__val" style={{ color: globalPct > 100 ? 'var(--danger)' : globalPct > 80 ? 'var(--warning)' : 'var(--success)' }}>
              {globalPct}%
            </span>
            <span className="budget-summary__lbl">Budget consommé</span>
          </div>
        </div>
      </div>

      {/* Barre globale */}
      <div className="budget-global-bar">
        <div className="budget-global-bar__track">
          <div
            className="budget-global-bar__fill"
            style={{
              width: `${Math.min(globalPct, 100)}%`,
              background: globalPct > 100 ? 'var(--danger)' : globalPct > 80 ? 'var(--warning)' : 'var(--success)'
            }}
          />
        </div>
      </div>

      {/* Cards par catégorie */}
      <div className="budget-cards">
        {categories.map((cat, i) => {
          const data    = byCategory.find(c => c.id === cat.id)
          const budget  = budgets[cat.id] || 0
          const spent   = data?.total || 0
          const pct     = budget > 0 ? Math.round((spent / budget) * 100) : 0
          const over    = pct > 100
          const warn    = pct > 80
          const left    = budget - spent

          return (
            <div
              key={cat.id}
              className={`budget-card ${over ? 'budget-card--over' : warn ? 'budget-card--warn' : ''}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="budget-card__top">
                <div className="budget-card__icon" style={{ background: cat.color + '20' }}>
                  {cat.icon}
                </div>
                <div className="budget-card__info">
                  <span className="budget-card__name">{cat.label}</span>
                  <span className="budget-card__count">{data?.count || 0} dépense{(data?.count || 0) > 1 ? 's' : ''}</span>
                </div>
                {over && <span className="budget-card__alert">⚠️ Dépassé</span>}
              </div>

              {/* Barre */}
              <div className="budget-card__bar">
                <div
                  className="budget-card__bar-fill"
                  style={{
                    width: `${Math.min(pct, 100)}%`,
                    background: over ? 'var(--danger)' : warn ? 'var(--warning)' : cat.color
                  }}
                />
              </div>

              {/* Montants */}
              <div className="budget-card__amounts">
                <div>
                  <span className="budget-card__spent" style={{ color: cat.color }}>
                    {fmt(spent)} FCFA
                  </span>
                  <span className="budget-card__spent-lbl"> dépensé</span>
                </div>
                <div className="budget-card__pct" style={{ color: over ? 'var(--danger)' : warn ? 'var(--warning)' : 'var(--text-muted)' }}>
                  {pct}%
                </div>
              </div>

              {/* Budget éditable */}
              <div className="budget-card__edit">
                {editing === cat.id ? (
                  <div className="budget-input-row">
                    <input
                      type="number"
                      className="budget-input"
                      value={tempVal}
                      min={0}
                      onChange={e => setTempVal(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') saveEdit(cat.id); if (e.key === 'Escape') setEditing(null) }}
                      autoFocus
                    />
                    <span className="budget-input-unit">FCFA</span>
                    <button className="budget-save-btn" onClick={() => saveEdit(cat.id)} style={{ background: cat.color }}>✓</button>
                    <button className="budget-cancel-btn" onClick={() => setEditing(null)}>✕</button>
                  </div>
                ) : (
                  <div className="budget-display-row">
                    <span className="budget-display-val">
                      Budget : <strong>{budget > 0 ? fmt(budget) + ' FCFA' : 'Non défini'}</strong>
                    </span>
                    <button className="budget-edit-btn" onClick={() => startEdit(cat.id)} style={{ color: cat.color }}>
                      ✏️ Modifier
                    </button>
                  </div>
                )}
                {budget > 0 && (
                  <span className={`budget-remaining ${left < 0 ? 'budget-remaining--over' : ''}`}>
                    {left >= 0 ? `Reste : ${fmt(left)} FCFA` : `Dépassement : ${fmt(Math.abs(left))} FCFA`}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default BudgetPanel
