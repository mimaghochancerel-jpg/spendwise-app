import '../styles/Footer.css'

function fmt(n) { return n.toLocaleString('fr-FR') }

function Footer({ totalExpenses, totalMonth }) {
  return (
    <footer className="footer">
      <div className="footer__left">
        <span className="footer__brand">SpendWise</span>
        <span className="footer__sep">·</span>
        <span className="footer__info">{totalExpenses} transaction{totalExpenses !== 1 ? 's' : ''} enregistrée{totalExpenses !== 1 ? 's' : ''}</span>
      </div>
      <div className="footer__right">
        <span className="footer__auto">
          <span className="footer__pulse" />
          Sauvegarde automatique active
        </span>
      </div>
    </footer>
  )
}

export default Footer
