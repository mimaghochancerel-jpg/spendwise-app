import { useState } from 'react'
import '../styles/ExpenseList.css'

function fmt(n) { return n.toLocaleString('fr-FR') }

function ExpenseList({ expenses, categories, onDelete, onEdit, month, year, totalMonth }) {
  const [confirmId, setConfirmId] = useState(null)

  const handleDelete = (id) => {
    if (confirmId === id) {
      onDelete(id)
      setConfirmId(null)
    } else {
      setConfirmId(id)
      setTimeout(() => setConfirmId(null), 2500)
    }
  }

  const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="expense-list">
      <div className="expense-list__header">
        <div>
          <h1 className="expense-list__title">Dépenses</h1>
          <p className="expense-list__subtitle">{month} {year} — {expenses.length} transaction{expenses.length > 1 ? 's' : ''}</p>
        </div>
        <div className="expense-list__total">
          <span className="expense-list__total-label">Total</span>
          <span className="expense-list__total-value">{fmt(totalMonth)} <small>FCFA</small></span>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="expense-empty">
          <div className="expense-empty__icon">💸</div>
          <h3>Aucune dépense ce mois</h3>
          <p>Ajoutez votre première dépense avec le bouton "Ajouter"</p>
        </div>
      ) : (
        <div className="expense-table">
          <div className="expense-table__head">
            <span>Description</span>
            <span>Catégorie</span>
            <span>Date</span>
            <span>Montant</span>
            <span>Actions</span>
          </div>
          {sorted.map((exp, i) => {
            const cat = categories.find(c => c.id === exp.category)
            return (
              <div
                key={exp.id}
                className="expense-row"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <div className="expense-row__desc">
                  <div className="expense-row__icon" style={{ background: cat?.color + '20', color: cat?.color }}>
                    {cat?.icon || '📦'}
                  </div>
                  <div>
                    <span className="expense-row__label">{exp.label}</span>
                    {exp.note && <span className="expense-row__note">{exp.note}</span>}
                  </div>
                </div>
                <div className="expense-row__cat">
                  <span
                    className="expense-row__cat-badge"
                    style={{ color: cat?.color, borderColor: cat?.color + '40', background: cat?.color + '12' }}
                  >
                    {cat?.label || 'Autre'}
                  </span>
                </div>
                <span className="expense-row__date">
                  {new Date(exp.date).toLocaleDateString('fr-FR')}
                </span>
                <span className="expense-row__amount" style={{ color: cat?.color }}>
                  -{fmt(exp.amount)} <small>FCFA</small>
                </span>
                <div className="expense-row__actions">
                  <button
                    className="action-btn action-btn--edit"
                    onClick={() => onEdit(exp)}
                    title="Modifier"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button
                    className={`action-btn action-btn--delete ${confirmId === exp.id ? 'action-btn--confirm' : ''}`}
                    onClick={() => handleDelete(exp.id)}
                    title={confirmId === exp.id ? 'Confirmer' : 'Supprimer'}
                  >
                    {confirmId === exp.id ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ExpenseList
