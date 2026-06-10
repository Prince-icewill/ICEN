import { useState, useEffect } from 'react'

const links = ['About','Services','Work','Packages','Process','Contact']

export default function Nav() {
  const [stuck,  setStuck]  = useState(false)
  const [open,   setOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      {/* Mobile overlay */}
      <div className={`mob-nav${open ? ' open' : ''}`}>
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={close}>{l}</a>
        ))}
      </div>

      <nav className={stuck ? 'nav stuck' : 'nav'}>
        <a href="#" className="nav-logo">ICEN</a>

        <ul className="nav-links">
          {links.map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
        </ul>

        <a href="mailto:nobleicedev@gmail.com" className="nav-cta">Get Started</a>

        <button
          className={`nav-burger${open ? ' open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>
    </>
  )
}
