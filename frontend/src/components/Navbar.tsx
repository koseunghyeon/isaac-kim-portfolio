import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const isAdmin = !!localStorage.getItem('admin_token')

  const links = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/about', label: 'About' },
  ]

  const active = (to: string) =>
    pathname === to
      ? 'text-secondary font-bold border-b-2 border-secondary pb-1'
      : 'text-on-surface-variant hover:text-secondary transition-colors duration-300'

  return (
    <header className="bg-surface/90 backdrop-blur-md text-primary sticky top-0 border-b border-outline-variant/30 shadow-sm z-50">
      <div className="flex justify-between items-center h-16 w-full px-4 md:px-12 max-w-[1280px] mx-auto">
        <Link to="/" className="text-xl font-bold tracking-tight text-on-surface">
          ISAAC KIM
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {links.map(l => (
            <Link key={l.to} to={l.to} className={active(l.to)}>{l.label}</Link>
          ))}
        </nav>

        <div className="hidden md:flex gap-4 items-center">
          {isAdmin ? (
            <Link to="/admin/dashboard" className="text-on-surface-variant hover:text-secondary text-sm font-medium transition-colors">
              Admin
            </Link>
          ) : (
            <Link to="/admin/login" className="text-on-surface-variant hover:text-secondary text-sm font-medium transition-colors">
              Admin
            </Link>
          )}
          <a
            href="mailto:isaac.kim.ai@gmail.com"
            className="bg-secondary text-on-secondary px-4 py-2 rounded-lg text-sm font-medium hover:bg-secondary-container transition-colors shadow-sm"
          >
            Hire Me
          </a>
        </div>

        <button className="md:hidden text-on-surface" onClick={() => setOpen(!open)}>
          <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-outline-variant/30 bg-surface px-4 pb-4 space-y-2">
          {links.map(l => (
            <Link key={l.to} to={l.to} className="block py-2 text-on-surface-variant hover:text-secondary text-sm font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
