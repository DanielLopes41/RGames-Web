import { useEffect, useState } from 'react'
import { Clock, ShieldAlert } from 'lucide-react'
import { fetchPendingListings } from '../lib/api'
import {
  formatCurrencyBRL,
  formatRentalDuration,
  type ListingItem,
} from '../types/rgames'
import { useAuth } from '../contexts/AuthContext'

export function AdminModerationPage() {
  const { session } = useAuth()
  const [listings, setListings] = useState<ListingItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (session?.role !== 'admin') return
    let active = true
    setIsLoading(true)
    fetchPendingListings()
      .then((data) => {
        if (active) setListings(data)
      })
      .catch(() => {
        if (active) {
          setError(
            'Não foi possível carregar anúncios pendentes. Verifique as permissões de administrador e a API.',
          )
        }
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [session?.role])

  if (session?.role !== 'admin') {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <ShieldAlert className="mx-auto h-12 w-12 text-amber-400" />
        <h1 className="mt-4 text-2xl font-bold text-white">
          Área exclusiva para administradores
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Sua conta não possui permissão de moderação.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white">
          Fila de Moderação (Admin)
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Anúncios pendentes ordenados por antiguidade para triagem rápida.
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
              className="h-28 animate-pulse rounded-2xl bg-[#131e33]"
            />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#131e33]/80 p-10 text-center text-slate-400">
          Nenhum anúncio pendente de aprovação no momento.
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#131e33]/90 p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-white">{item.title}</h2>
                <p className="line-clamp-2 text-xs text-slate-400">
                  {item.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-300">
                  <span className="font-bold text-emerald-400">
                    {formatCurrencyBRL(item.price)}
                  </span>
                  <span>{formatRentalDuration(item.rentalDurationMonths)}</span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    Criado em{' '}
                    {new Date(item.createdAt).toLocaleString('pt-BR')}
                  </span>
                </div>
              </div>

              <span className="w-fit rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                Aguardando aprovação
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
