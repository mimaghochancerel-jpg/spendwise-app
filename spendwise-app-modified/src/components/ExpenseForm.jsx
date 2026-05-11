import { useState, useEffect, useRef } from 'react'
import '../styles/ExpenseForm.css'

function ExpenseForm({ editingExp, categories, onSave, onClose }) {
  const [label,    setLabel]    = useState('')
  const [amount,   setAmount]   = useState('')
  const [category, setCategory] = useState(categories[0]?.id || 'alimentation')
  const [date,     setDate]     = useState(new Date().toISOString().split('T')[0])
  const [note,     setNote]     = useState('')
  const [errors,   setErrors]   = useState({})
  const labelRef = useRef(null)

  useEffect(() => {
    if (editingExp) {
      setLabel(editingExp.label)
      setAmount(String(editingExp.amount))
      setCategory(editingExp.category)
      setDate(editingExp.date)
      setNote(editingExp.note || '')
    }
    setTimeout(() => labelRef.current?.focus(), 80)
  }, [editingExp])

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [onClose])

  const validate = () => {
    const errs = {}
    if (!label.trim())   errs.label  = 'La description est requise'
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0)
      errs.amount = 'Montant invalide (doit être > 0)'
    if (!date)           errs.date   = 'La date est requise'
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onSave({ label: label.trim(), amount: Number(amount), category, date, note: note.trim() })
  }

  const selectedCat = categories.find(c => c.id === category)

  return (
    <div className="form-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="form-modal">
        <div className="form-modal__header" style={{ borderColor: selectedCat?.color + '40' }}>
          <div className="form-modal__title-row">
            <h2 className="form-modal__title">
              {editingExp ? '✏️ Modifier la dépense' : '➕ Nouvelle dépense'}
            </h2>
            <button className="form-modal__close" onClick={onClose} aria-label="Fermer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        <form className="form-modal__body" onSubmit={handleSubmit} noValidate>
          {/* Description */}
          <div className={`form-group ${errors.label ? 'form-group--error' : ''}`}>
            <label className="form-label" htmlFor="exp-label">Description</label>
            <input
              ref={labelRef}
              id="exp-label"
              type="text"
              className="form-input"
              placeholder="Ex: Courses alimentaires..."
              value={label}
              onChange={e => { setLabel(e.target.value); setErrors(p => ({ ...p, label: '' })) }}
            />
            {errors.label && <span className="form-error">{errors.label}</span>}
          </div>

          {/* Montant + Date */}
          <div className="form-row">
            <div className={`form-group ${errors.amount ? 'form-group--error' : ''}`}>
              <label className="form-label" htmlFor="exp-amount">Montant (FCFA)</label>
              <div className="form-input-wrap">
                <span className="form-prefix">FCFA</span>
                <input
                  id="exp-amount"
                  type="number"
                  className="form-input form-input--prefix"
                  placeholder="0"
                  min="1"
                  value={amount}
                  onChange={e => { setAmount(e.target.value); setErrors(p => ({ ...p, amount: '' })) }}
                />
              </div>
              {errors.amount && <span className="form-error">{errors.amount}</span>}
            </div>

            <div className={`form-group ${errors.date ? 'form-group--error' : ''}`}>
              <label className="form-label" htmlFor="exp-date">Date</label>
              <input
                id="exp-date"
                type="date"
                className="form-input"
                value={date}
                onChange={e => { setDate(e.target.value); setErrors(p => ({ ...p, date: '' })) }}
              />
              {errors.date && <span className="form-error">{errors.date}</span>}
            </div>
          </div>

          {/* Catégorie */}
          <div className="form-group">
            <label className="form-label">Catégorie</label>
            <div className="form-categories">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  className={`form-cat-btn ${category === cat.id ? 'form-cat-btn--active' : ''}`}
                  style={category === cat.id
                    ? { background: cat.color + '20', borderColor: cat.color, color: cat.color }
                    : { borderColor: cat.color + '30' }
                  }
                  onClick={() => setCategory(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Note optionnelle */}
          <div className="form-group">
            <label className="form-label" htmlFor="exp-note">Note <span className="form-optional">(optionnel)</span></label>
            <input
              id="exp-note"
              type="text"
              className="form-input"
              placeholder="Détail ou remarque..."
              value={note}
              onChange={e => setNote(e.target.value)}
            />
          </div>

          {/* Aperçu montant */}
          {amount && !isNaN(Number(amount)) && Number(amount) > 0 && (
            <div className="form-preview" style={{ borderColor: selectedCat?.color + '40' }}>
              <span>{selectedCat?.icon} {label || 'Dépense'}</span>
              <span className="form-preview__amount" style={{ color: selectedCat?.color }}>
                -{Number(amount).toLocaleString('fr-FR')} FCFA
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="form-modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>Annuler</button>
            <button
              type="submit"
              className="btn btn--primary"
              style={{ background: selectedCat?.color, borderColor: selectedCat?.color }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
                <polyline points="17 21 17 13 7 13 7 21"/>
                <polyline points="7 3 7 8 15 8"/>
              </svg>
              {editingExp ? 'Mettre à jour' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ExpenseForm
