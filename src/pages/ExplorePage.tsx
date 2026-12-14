import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { fetchApprovedListings } from '../lib/api'
import { DEMO_LISTINGS } from '../data/mockListings'
import type { ListingItem } from '../types/rgames'
import { ListingCard } from '../components/ListingCard'

const DURATION_FILTERS = [
  { label: 'Todos', value: 'all' },
  { label: '1 Mês', value: '1' },
  { label: '3 Meses', value: '3' },
  { label: '6 Meses', value: '6' },
  { label: 'Permanente', value: 'permanent' },
] as const

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('categoria') ?? ''
  const [query, setQuery] = useState(initialCategory)
  const [durationFilter, setDurationFilter] = useState<string>('all')
  const [listings, setListings] = useState<ListingItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [usingDemoData, setUsingDemoData] = useState(false)

  useEffect(() => {
    let active = true
    setIsLoading(true)
    fetchApprovedListings()
      .then((data) => {
        if (!active) return
        if (data.length > 0) {
          setListings(data)
          setUsingDemoData(false)
        } else {
          setListings(DEMO_LISTINGS)
          setUsingDemoData(true)
        }
      })
      .catch(() => {
        if (!active) return
        setListings(DEMO_LISTINGS)
        setUsingDemoData(true)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filteredListings = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return listings.filter((item) => {
      const matchesText =
        !normalized ||
        item.title.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        (item.category?.toLowerCase().includes(normalized) ?? false)

      if (!matchesText) return false

      if (durationFilter === 'all') return true
      if (durationFilter === 'permanent') {
        return !item.rentalDurationMonths || item.rentalDurationMonths >= 999
      }
      return item.rentalDurationMonths === Number(durationFilter)
    })
  }, [listings, query, durationFilter])

  function handleQueryChange(value: string) {
    setQuery(value)
    if (value) {
      setSearchParams({ categoria: value }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-white">
            Explorar Contas
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Encontre contas aprovadas para aluguel ou compra definitiva.
          </p>
        </div>

        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Buscar jogo, categoria ou descrição..."
            className="w-full rounded-xl border border-white/10 bg-[#131e33] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {DURATION_FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setDurationFilter(filter.value)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              durationFilter === filter.value
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-white/10 bg-[#131e33] text-slate-300 hover:border-white/25'
            }`}
          >
            {filter.label}
          </button>
        ))}

        {usingDemoData && (
          <span className="ml-auto text-xs text-amber-300/90">
            Modo demonstração (API offline)
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-white/10 bg-[#131e33]/60"
            />
          ))}
        </div>
      ) : filteredListings.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#131e33]/80 p-12 text-center text-slate-400">
          Nenhum anúncio encontrado para os filtros aplicados.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      )}
    </div>
  )
}
