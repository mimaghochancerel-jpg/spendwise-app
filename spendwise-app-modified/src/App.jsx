import { useState, useEffect } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ExpenseList from './components/ExpenseList'
import ExpenseForm from './components/ExpenseForm'
import BudgetPanel from './components/BudgetPanel'
import Footer from './components/Footer'
import './styles/App.css'

export const CATEGORIES = [
  { id: 'alimentation', label: 'Alimentation', icon: '🍔', color: '#f97316' },
  { id: 'transport',    label: 'Transport',    icon: '🚗', color: '#3b82f6' },
  { id: 'logement',     label: 'Logement',     icon: '🏠', color: '#8b5cf6' },
  { id: 'sante',        label: 'Santé',        icon: '💊', color: '#10b981' },
  { id: 'loisirs',      label: 'Loisirs',      icon: '🎮', color: '#ec4899' },
  { id: 'vetements',    label: 'Vêtements',    icon: '👕', color: '#f59e0b' },
  { id: 'education',    label: 'Éducation',    icon: '📚', color: '#06b6d4' },
  { id: 'autre',        label: 'Autre',        icon: '📦', color: '#6b7280' },
]

const MONTHS = [
  'Janvier','Février','Mars','Avril','Mai','Juin',
  'Juillet','Août','Septembre','Octobre','Novembre','Décembre'
]

const SAMPLE_EXPENSES = [
  { id: '1', label: 'Courses alimentaires', amount: 45000, category: 'alimentation', date: new Date().toISOString().split('T')[0], note: 'Marché du quartier' },
  { id: '2', label: 'Carburant', amount: 30000, category: 'transport', date: new Date().toISOString().split('T')[0], note: '' },
  { id: '3', label: 'Loyer mensuel', amount: 150000, category: 'logement', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], note: 'Paiement du mois' },
  { id: '4', label: 'Abonnement Netflix', amount: 6000, category: 'loisirs', date: new Date(Date.now() - 172800000).toISOString().split('T')[0], note: '' },
  { id: '5', label: 'Pharmacie', amount: 12500, category: 'sante', date: new Date(Date.now() - 259200000).toISOString().split('T')[0], note: 'Médicaments' },
  { id: '6', label: 'Cours en ligne', amount: 25000, category: 'education', date: new Date(Date.now() - 345600000).toISOString().split('T')[0], note: 'Formation React' },
]

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('sw_theme') || 'dark')

  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem('sw_expenses')
      return saved ? JSON.parse(saved) : SAMPLE_EXPENSES
    } catch { return SAMPLE_EXPENSES }
  })

  const [budgets, setBudgets] = useState(() => {
    try {
      const saved = localStorage.getItem('sw_budgets')
      return saved ? JSON.parse(saved) : {
        alimentation: 80000,
        transport: 50000,
        logement: 200000,
        sante: 30000,
        loisirs: 20000,
        vetements: 30000,
        education: 40000,
        autre: 20000,
      }
    } catch { return {} }
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(t)
  }, [])

  const [activeView, setActiveView] = useState('dashboard')
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeMonth, setActiveMonth] = useState(new Date().getMonth())
  const [activeYear,  setActiveYear]  = useState(new Date().getFullYear())
  const [showForm,    setShowForm]    = useState(false)
  const [editingExp,  setEditingExp]  = useState(null)
  const [notification, setNotification] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Persistance
  useEffect(() => { localStorage.setItem('sw_expenses', JSON.stringify(expenses)) }, [expenses])
  useEffect(() => { localStorage.setItem('sw_budgets',  JSON.stringify(budgets))  }, [budgets])
  useEffect(() => {
    localStorage.setItem('sw_theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Notification auto-dismiss
  useEffect(() => {
    if (!notification) return
    const t = setTimeout(() => setNotification(null), 2800)
    return () => clearTimeout(t)
  }, [notification])

  const notify = (msg, type = 'success') => setNotification({ msg, type })

  // CRUD
  const addExpense = (data) => {
    setExpenses(prev => [{ ...data, id: Date.now().toString() }, ...prev])
    setShowForm(false)
    notify('Dépense ajoutée ✓')
  }

  const updateExpense = (id, data) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...data } : e))
    setEditingExp(null)
    setShowForm(false)
    notify('Dépense mise à jour ✓')
  }

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
    notify('Dépense supprimée', 'error')
  }

  const openEdit = (exp) => { setEditingExp(exp); setShowForm(true) }
  const closeForm = () => { setShowForm(false); setEditingExp(null) }

  // Filtrage par mois/année/catégorie
  const filteredExpenses = expenses.filter(e => {
    const d = new Date(e.date)
    const matchMonth = d.getMonth() === activeMonth && d.getFullYear() === activeYear
    const matchCat   = activeCategory === 'all' || e.category === activeCategory
    return matchMonth && matchCat
  })

  // Statistiques
  const totalMonth = filteredExpenses.reduce((s, e) => s + e.amount, 0)
  const totalAll   = expenses.reduce((s, e) => s + e.amount, 0)

  const byCategory = CATEGORIES.map(cat => ({
    ...cat,
    total:  filteredExpenses.filter(e => e.category === cat.id).reduce((s,e) => s+e.amount, 0),
    count:  filteredExpenses.filter(e => e.category === cat.id).length,
    budget: budgets[cat.id] || 0,
  }))

  const stats = { totalMonth, totalAll, byCategory, count: filteredExpenses.length }

  if (loading) return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)', gap: '1rem' }}>
      <Loader size="lg" />
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>SpendWise chargement…</p>
    </div>
  )

  return (
    <div className="app" data-theme={theme}>
      {notification && (
        <div className={`toast toast--${notification.type}`}>{notification.msg}</div>
      )}

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        onNewExpense={() => { setEditingExp(null); setShowForm(true) }}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(p => !p)}
        activeMonth={activeMonth}
        activeYear={activeYear}
        onMonthChange={setActiveMonth}
        onYearChange={setActiveYear}
        months={MONTHS}
      />

      <div className="app__body">
        <Sidebar
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeView={activeView}
          onViewChange={setActiveView}
          isOpen={sidebarOpen}
          byCategory={byCategory}
        />

        <main className={`app__main ${sidebarOpen ? '' : 'app__main--expanded'}`}>
          {activeView === 'dashboard' && (
            <Dashboard
              stats={stats}
              categories={CATEGORIES}
              byCategory={byCategory}
              expenses={filteredExpenses}
              budgets={budgets}
              month={MONTHS[activeMonth]}
              year={activeYear}
            />
          )}
          {activeView === 'expenses' && (
            <ExpenseList
              expenses={filteredExpenses}
              categories={CATEGORIES}
              onDelete={deleteExpense}
              onEdit={openEdit}
              month={MONTHS[activeMonth]}
              year={activeYear}
              totalMonth={totalMonth}
            />
          )}
          {activeView === 'budget' && (
            <BudgetPanel
              categories={CATEGORIES}
              budgets={budgets}
              onUpdateBudget={(catId, val) => setBudgets(p => ({ ...p, [catId]: val }))}
              byCategory={byCategory}
            />
          )}
        </main>
      </div>

      <Footer totalExpenses={expenses.length} totalMonth={totalMonth} />

      {showForm && (
        <ExpenseForm
          editingExp={editingExp}
          categories={CATEGORIES}
          onSave={editingExp ? (d) => updateExpense(editingExp.id, d) : addExpense}
          onClose={closeForm}
        />
      )}
    </div>
  )
}

export default App
