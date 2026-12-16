import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, CalendarDays, House, Map, PawPrint, Ticket } from 'lucide-react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AppLink } from './navigation.jsx'
import { Alternative, Karte, Klassenplan, Pause, Planen, Rueckweg, Start, TicketScreen, Tier } from './screens.jsx'

const navItems = [
  { path: '/', name: 'Start', icon: House, pages: ['/klassenplan'] },
  { path: '/karte', name: 'Karte', icon: Map, pages: ['/tiere/elefant', '/tiere/elefant/alternative', '/pausen', '/rueckweg'] },
  { path: '/besuch-planen', name: 'Mein Besuch', icon: CalendarDays, pages: [] },
  { path: '/ticket', name: 'Ticket', icon: Ticket, pages: [] },
]

const screens = {
  '/': { title: 'Dein Zoobesuch' },
  '/besuch-planen': { title: 'Besuch planen', fallback: '/' },
  '/karte': { title: 'Karte', fallback: '/besuch-planen' },
  '/tiere/elefant': { title: 'Elefanten entdecken', fallback: '/karte' },
  '/tiere/elefant/alternative': { title: 'Lebensraum entdecken', fallback: '/tiere/elefant' },
  '/pausen': { title: 'WC und Pause', fallback: '/karte' },
  '/rueckweg': { title: 'Rückweg', fallback: '/karte' },
  '/klassenplan': { title: 'Klassenplan', fallback: '/' },
  '/ticket': { title: 'Demo-Ticket', fallback: '/' },
}

function UnbekannterScreen() {
  return (
    <div className="intro">
      <h1 tabIndex={-1}>Diese Seite gibt es nicht.</h1>
      <AppLink className="action-link" to="/">Zur Startseite</AppLink>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const pathname = location.pathname.replace(/\/+$/, '') || '/'
  const screen = screens[pathname]
  const lastLocation = useRef(location.key)
  const main = useRef(null)
  const [puffer, setPuffer] = useState(true)
  const [auftragErledigt, setAuftragErledigt] = useState(false)
  const [pauseErledigt, setPauseErledigt] = useState(false)
  const [besuchErledigt, setBesuchErledigt] = useState(false)
  const [checks, setChecks] = useState([false, false, false])
  const [erwachsene, setErwachsene] = useState(1)
  const [kinder, setKinder] = useState(0)
  const [email, setEmail] = useState('')

  useEffect(() => {
    document.title = 'Zooh! – ' + (screen?.title ?? 'Seite suchen')
    if (lastLocation.current === location.key) return
    lastLocation.current = location.key
    window.scrollTo(0, 0)
    main.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [location.key, screen])

  function resetFortschritt() {
    setAuftragErledigt(false)
    setPauseErledigt(false)
    setBesuchErledigt(false)
  }

  function zurueck() {
    if (location.state?.fromZooh) {
      navigate(-1)
      return
    }
    const query = new URLSearchParams(location.search)
    if (pathname === '/ticket' && query.has('total')) {
      navigate('/ticket', { replace: true })
      return
    }
    const pufferParam = query.get('puffer')
    const fallback = screen?.fallback ?? '/'
    const restorePuffer = ['0', '1'].includes(pufferParam) && ['/karte', '/tiere/elefant'].includes(fallback)
    navigate(fallback + (restorePuffer ? '?puffer=' + pufferParam : ''), { replace: true })
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="shell header-inner">
          <AppLink to="/" className="brand" aria-label="Zooh! Startseite">
            <span className="brand-mark"><PawPrint size={20} strokeWidth={2.3} aria-hidden="true" /></span>
            <span>Zooh!</span>
          </AppLink>
          <nav className="site-nav" aria-label="Hauptnavigation">
            {navItems.map(({ path, name, icon: Icon, pages }) => (
              <AppLink
                key={path}
                to={path}
                aria-current={pathname === path ? 'page' : undefined}
                className={pathname === path || pages.includes(pathname) ? 'nav-item current' : 'nav-item'}
              >
                <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
                <span>{name}</span>
              </AppLink>
            ))}
          </nav>
        </div>
      </header>
      <main ref={main} className={'shell page' + (pathname === '/' ? ' home-page' : '')}>
        {pathname !== '/' && <button type="button" className="page-back" onClick={zurueck}><ArrowLeft size={19} aria-hidden="true" /> Zurück</button>}
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/besuch-planen" element={<Planen puffer={puffer} setPuffer={setPuffer} resetFortschritt={resetFortschritt} />} />
          <Route path="/karte" element={<Karte standardPuffer={puffer} pauseErledigt={pauseErledigt} />} />
          <Route path="/tiere/elefant" element={<Tier standardPuffer={puffer} />} />
          <Route path="/tiere/elefant/alternative" element={<Alternative standardPuffer={puffer} auftragErledigt={auftragErledigt} setAuftragErledigt={setAuftragErledigt} />} />
          <Route path="/pausen" element={<Pause standardPuffer={puffer} auftragErledigt={auftragErledigt} setPauseErledigt={setPauseErledigt} />} />
          <Route path="/rueckweg" element={<Rueckweg standardPuffer={puffer} besuchErledigt={besuchErledigt} setBesuchErledigt={setBesuchErledigt} />} />
          <Route path="/klassenplan" element={<Klassenplan checks={checks} setChecks={setChecks} puffer={puffer} />} />
          <Route path="/ticket" element={<TicketScreen erwachsene={erwachsene} setErwachsene={setErwachsene} kinder={kinder} setKinder={setKinder} email={email} setEmail={setEmail} />} />
          <Route path="*" element={<UnbekannterScreen />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner"><span>Zooh!</span><p>Orte, Wege und Zeiten sind Beispieldaten.</p></div>
      </footer>
    </div>
  )
}
