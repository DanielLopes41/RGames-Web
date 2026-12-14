import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Dices,
  Flame,
  Swords,
  Crosshair,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'
import { fetchApprovedListings } from '../lib/api'
import { DEMO_LISTINGS } from '../data/mockListings'
import type { ListingItem } from '../types/rgames'
import { ListingCard } from '../components/ListingCard'

const CATEGORIES = [
  {
    name: 'Indie',
    icon: Sparkles,
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80',
    description:
      'Experiências autorais, mundos criativos e desafios memoráveis fora do óbvio.',
  },
  {
    name: 'RPG',
    icon: Flame,
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=700&q=80',
    description:
      'Campanhas épicas, progressão profunda de personagens e universos imersivos.',
  },
  {
    name: 'FPS',
    icon: Crosshair,
    image:
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=700&q=80',
    description:
      'Ação frenética em primeira pessoa, modos competitivos e skins desbloqueadas.',
  },
  {
    name: 'MOBA',
    icon: Swords,
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80',
    description:
      'Estratégia em equipe, contas prontas para ranqueadas e coleções raras.',
  },
] as const

export function HomePage() {
  const navigate = useNavigate()
  const [listings, setListings] = useState<ListingItem[]>(DEMO_LISTINGS)
  const [usingDemoData, setUsingDemoData] = useState(false)

  useEffect(() => {
    let active = true
    fetchApprovedListings()
      .then((data) => {
        if (!active) return
        if (data.length > 0) {
          setListings(data)
          setUsingDemoData(false)
        } else {
          setUsingDemoData(true)
        }
      })
      .catch(() => {
        if (active) setUsingDemoData(true)
      })
    return () => {
      active = false
    }
  }, [])

  function handleSurpriseMe() {
    if (!listings.length) return
    const randomListing = listings[Math.floor(Math.random() * listings.length)]
    navigate(`/anuncio/${randomListing.id}`, {
      state: { listing: randomListing },
    })
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 py-10 sm:px-6">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#131e33] via-[#10192b] to-[#0b1120] p-8 sm:p-12">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Compra e aluguel com garantia durante todo o período
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Alugue ou compre contas de jogos com{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              entrega rápida e segura
            </span>
          </h1>
          <p className="text-base leading-relaxed text-slate-300">
            Anúncios moderados por administradores, checkout via Stripe (Cartão
            e Pix) e expiração automática de aluguéis.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/explorar"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Explorar catálogo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/anunciar"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Anunciar minha conta
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Categorias</h2>
            <p className="text-sm text-slate-400">
              Escolha seu estilo favorito para filtrar o catálogo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.name}
                to={`/explorar?categoria=${encodeURIComponent(category.name)}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131e33]/85 transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="relative h-36 w-full overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131e33] via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-emerald-400" />
                    <h3 className="text-lg font-bold text-white">
                      {category.name}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-400">
                    {category.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#131e33]/75 px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-white">Surpreenda-me</h2>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          Não sabe o que jogar hoje? Nós escolhemos uma conta aleatória do
          catálogo para você.
        </p>
        <button
          type="button"
          onClick={handleSurpriseMe}
          className="mt-5 inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
        >
          <Dices className="h-5 w-5" />
          Random
        </button>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Anúncios em destaque
            </h2>
            {usingDemoData && (
              <p className="text-xs text-amber-300/90">
                Exibindo catálogo de demonstração (conecte a API RGames em
                VITE_API_URL para dados ao vivo).
              </p>
            )}
          </div>
          <Link
            to="/explorar"
            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            Ver todos →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.slice(0, 6).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  )
}
