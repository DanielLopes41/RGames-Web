import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Gamepad2,
  LogIn,
  LogOut,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Compass,
  Headphones,
  Home,
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function Navbar() {
  const { session, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/40'
        : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1120]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20 transition group-hover:scale-105">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-lg font-bold tracking-tight text-white">
              RGames
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Game Accounts
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1.5 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="h-4 w-4" />
            Início
          </NavLink>
          <NavLink to="/explorar" className={navLinkClass}>
            <Compass className="h-4 w-4" />
            Explorar
          </NavLink>
          <NavLink to="/anunciar" className={navLinkClass}>
            <PlusCircle className="h-4 w-4" />
            Anunciar
          </NavLink>
          {session && (
            <NavLink to="/meus-alugueis" className={navLinkClass}>
              <ShoppingBag className="h-4 w-4" />
              Meus Aluguéis
            </NavLink>
          )}
          {session?.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass}>
              <ShieldCheck className="h-4 w-4" />
              Moderação
            </NavLink>
          )}
          <NavLink to="/suporte" className={navLinkClass}>
            <Headphones className="h-4 w-4" />
            Suporte
          </NavLink>
        </nav>

        <div className="flex items-center gap-2.5">
          {session ? (
            <>
              <span className="hidden text-xs text-slate-400 lg:inline">
                {session.email ?? 'Conectado'}
                {session.role === 'admin' && (
                  <span className="ml-1.5 rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-cyan-300">
                    Admin
                  </span>
                )}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
              >
                <LogOut className="h-4 w-4" />
                Sair
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              <LogIn className="h-4 w-4" />
              Iniciar Sessão
            </Link>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto border-t border-white/5 px-4 py-2 md:hidden">
        <NavLink to="/" end className={navLinkClass}>
          Início
        </NavLink>
        <NavLink to="/explorar" className={navLinkClass}>
          Explorar
        </NavLink>
        <NavLink to="/anunciar" className={navLinkClass}>
          Anunciar
        </NavLink>
        {session && (
          <NavLink to="/meus-alugueis" className={navLinkClass}>
            Aluguéis
          </NavLink>
        )}
        <NavLink to="/suporte" className={navLinkClass}>
          Suporte
        </NavLink>
      </div>
    </header>
  )
}
