import { useEffect, useState } from 'react'
import { ArrowDownToLine, ArrowUp, ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'

const nav = [
  ['home', 'Home'], ['about', 'About'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['skills', 'Skills'], ['contact', 'Contact'],
]

export function Header({ home }: { home: boolean }) {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(home ? 'home' : 'projects')

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    function syncTheme() { setDark(document.documentElement.dataset.theme === 'dark') }
    function updateSystem() {
      try { if (localStorage.getItem('portfolio-theme')) return } catch { /* storage unavailable */ }
      document.documentElement.dataset.theme = query.matches ? 'dark' : 'light'
      syncTheme()
    }
    syncTheme()
    query.addEventListener('change', updateSystem)
    return () => query.removeEventListener('change', updateSystem)
  }, [])

  useEffect(() => {
    if (!home) return
    function updateActive() {
      const section = [...nav].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 135)
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 3
      setActive(atEnd ? 'contact' : section?.[0] ?? 'home')
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [home])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* storage unavailable */ }
    setDark(!dark)
  }

  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      document.getElementById('menu-toggle')?.focus()
    }
  }}>
    <div className="wrap header-inner">
      <a className="brand" href={home ? '#home' : '/'}>
        <span className="brand-mark" aria-hidden="true">BK</span><span>Biffanca<span className="brand-last"> Kenedy</span></span>
      </a>
      <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
        {nav.map(([id, label]) => <a key={id} href={(home ? '' : '/') + '#' + id}
          aria-current={active === id ? 'location' : undefined}
          onClick={() => setOpen(false)}>{label}</a>)}
        {profile.resume && <a href={profile.resume}><ArrowDownToLine size={16} /> Resume</a>}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-button" type="button" onClick={toggleTheme} aria-label="Dark mode" aria-pressed={dark}>
          <Sun className="sun" size={18} aria-hidden="true" /><Moon className="moon" size={18} aria-hidden="true" />
        </button>
        <button id="menu-toggle" className="icon-button menu-button" type="button" onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-nav">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
    </div>
  </header>
}

export function SocialLinks({ icons = true }: { icons?: boolean }) {
  return <div className="social-links">
    <a href={profile.linkedin}>{icons && <Linkedin size={17} aria-hidden="true" />} LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
    <a href={profile.github}>{icons && <Github size={17} aria-hidden="true" />} GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
  </div>
}

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-inner">
      <div className="flex items-center gap-3"><span className="brand-mark" aria-hidden="true">BK</span><span>© {new Date().getUTCFullYear()} {profile.name}</span></div>
      <SocialLinks icons={false} />
      {profile.email && <a href={'mailto:' + profile.email}>Email</a>}
      <a className="back-top" href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </div>
  </footer>
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {description && <p className="section-intro">{description}</p>}
  </div>
}
