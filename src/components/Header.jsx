import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'registro', label: 'Solicitar Servicio' },
  { id: 'citas', label: 'Gestionar Citas' },
  { id: 'reportes', label: 'Reportes' },
]

export default function Header({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (id) => {
    onNavigate(id)
    setMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <button className={styles.logo} onClick={() => handleNav('servicios')}>
          <div className={styles.logoMark}>
            <span className={styles.logoLetters}>AC</span>
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoName}>ACOMPAÑA</span>
            <span className={styles.logoTagline}>Compañía para quienes lo merecen</span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className={styles.nav}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeSection === item.id ? styles.active : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
              {activeSection === item.id && <span className={styles.activeBar} />}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <button className={styles.cta} onClick={() => handleNav('registro')}>
          Solicitar ahora
        </button>

        {/* Mobile hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menú"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`${styles.mobileItem} ${activeSection === item.id ? styles.active : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
