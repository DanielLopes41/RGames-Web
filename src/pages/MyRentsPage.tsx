import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, CheckCircle2, Clock } from 'lucide-react'
import { fetchActiveRents } from '../lib/api'
import type { RentItem } from '../types/rgames'
import { useAuth } from '../contexts/AuthContext'

export function MyRentsPage() {
  const { session } = useAuth()
  const [rents, setRents] = useState<RentItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!session) return
    let active = true
    setIsLoading(true)
    fetchActiveRents()
      .then((data) => {
        if (active) setRents(data)
      })
      .catch(() => {
        if (active) {
          setError(
            'Não foi possível carregar seus aluguéis. Verifique se a API RGames está ativa.',
          )
        }
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [session])

  if (!session) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Acesso restrito</h1>
        <p className="mt-2 text-sm text-slate-400">
          Faça login para consultar seus aluguéis ativos.
        </p>
        <Link
          to="/auth"
          className="mt-5 inline-flex rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-bold text-slate-950"
        >
          Entrar
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">Meus Aluguéis</h1>
        <p className="mt-1 text-sm text-slate-400">
          Acompanhe suas contas alugadas, prazos e status de expiração.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-2xl bg-[#131e33]"
            />
          ))}
        </div>
      ) : rents.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#131e33]/80 p-10 text-center">
          <p className="text-slate-300">Você ainda não possui aluguéis ativos.</p>
          <Link
            to="/explorar"
            className="mt-4 inline-flex rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            Explorar contas
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {rents.map((rent) => (
            <div
              key={rent.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#131e33]/90 p-5"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-white">
                  Anúncio #{rent.listingId.slice(0, 8)}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-cyan-400" />
                    {rent.rentedDays} dias
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    Início:{' '}
                    {new Date(rent.rentedAt).toLocaleDateString('pt-BR')}
                  </span>
                  {rent.expiresAt && (
                    <span>
                      Expira:{' '}
                      {new Date(rent.expiresAt).toLocaleDateString('pt-BR')}
                    </span>
                  )}
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  rent.status === 'ACTIVE'
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-slate-700/60 text-slate-300'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {rent.status === 'ACTIVE' ? 'Ativo' : 'Expirado'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
