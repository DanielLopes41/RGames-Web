import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Clock,
  CreditCard,
  KeyRound,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import { deleteListing, fetchApprovedListings, rentListing } from '../lib/api'
import { DEMO_LISTINGS } from '../data/mockListings'
import {
  formatCurrencyBRL,
  formatRentalDuration,
  type ListingItem,
} from '../types/rgames'
import { useAuth } from '../contexts/AuthContext'

const FALLBACK_COVER =
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80'

export function ListingDetailPage() {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const { session } = useAuth()

  const passedListing = (location.state as { listing?: ListingItem } | null)
    ?.listing
  const [listing, setListing] = useState<ListingItem | null>(
    passedListing ?? null,
  )
  const [selectedImage, setSelectedImage] = useState<string>(
    passedListing?.attachments?.[0]?.url ?? FALLBACK_COVER,
  )
  const [isLoading, setIsLoading] = useState(!passedListing)
  const [isRenting, setIsRenting] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)

  useEffect(() => {
    if (passedListing || !id) return
    let active = true
    setIsLoading(true)
    fetchApprovedListings()
      .then((items) => {
        if (!active) return
        const found =
          items.find((item) => item.id === id) ??
          DEMO_LISTINGS.find((item) => item.id === id) ??
          null
        setListing(found)
        setSelectedImage(found?.attachments?.[0]?.url ?? FALLBACK_COVER)
      })
      .catch(() => {
        if (!active) return
        const found = DEMO_LISTINGS.find((item) => item.id === id) ?? null
        setListing(found)
        setSelectedImage(found?.attachments?.[0]?.url ?? FALLBACK_COVER)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [id, passedListing])

  async function handleRent() {
    if (!listing) return
    if (!session) {
      navigate('/auth')
      return
    }
    setIsRenting(true)
    setFeedback(null)
    try {
      const { checkoutUrl } = await rentListing(listing.id)
      if (checkoutUrl) {
        window.location.href = checkoutUrl
      } else {
        setFeedback('Sessão criada, mas a URL de checkout não foi retornada.')
      }
    } catch {
      setFeedback(
        'Não foi possível iniciar o checkout Stripe. Verifique se a API RGames está ativa.',
      )
    } finally {
      setIsRenting(false)
    }
  }

  async function handleDelete() {
    if (!listing) return
    try {
      await deleteListing(listing.id)
      navigate('/explorar')
    } catch {
      setFeedback('Não foi possível excluir este anúncio.')
    }
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="h-96 animate-pulse rounded-3xl bg-[#131e33]" />
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Anúncio não encontrado</h1>
        <Link
          to="/explorar"
          className="mt-4 inline-flex items-center gap-2 text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar para o catálogo
        </Link>
      </div>
    )
  }

  const gallery =
    listing.attachments && listing.attachments.length > 0
      ? listing.attachments.map((a) => a.url)
      : [FALLBACK_COVER]
  const canManage =
    session &&
    (session.role === 'admin' || session.userId === listing.userId)

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6">
      <Link
        to="/explorar"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar ao catálogo
      </Link>

      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-white/10 bg-[#131e33]/90 p-6 lg:grid-cols-2 lg:p-8">
        <div className="flex flex-col gap-4">
          <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
            <img
              src={selectedImage}
              alt={listing.title}
              className="h-full w-full object-cover"
            />
          </div>

          {gallery.length > 1 && (
            <div className="grid grid-cols-5 gap-2.5">
              {gallery.slice(0, 5).map((url, idx) => (
                <button
                  key={`${url}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(url)}
                  className={`aspect-square overflow-hidden rounded-xl border transition ${
                    selectedImage === url
                      ? 'border-emerald-400 ring-2 ring-emerald-500/40'
                      : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={url}
                    alt={`Prévia ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
                <Clock className="h-3.5 w-3.5" />
                {formatRentalDuration(listing.rentalDurationMonths)}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Garantia pelo tempo de aluguel
              </span>
            </div>

            <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
              {listing.title}
            </h1>

            <p className="text-3xl font-extrabold text-emerald-400">
              {formatCurrencyBRL(listing.price)}
            </p>

            <p className="text-sm leading-relaxed text-slate-300">
              {listing.description}
            </p>

            <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <KeyRound className="h-4 w-4 text-cyan-400" />
                Método de acesso
              </div>
              <p className="mt-1.5 text-sm text-slate-200">
                {listing.loginMethod}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {feedback && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-200">
                {feedback}
              </div>
            )}

            <button
              type="button"
              disabled={isRenting}
              onClick={handleRent}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-60"
            >
              <CreditCard className="h-5 w-5" />
              {isRenting
                ? 'Gerando checkout Stripe...'
                : 'Alugar / Comprar (Cartão ou Pix)'}
            </button>

            {canManage && (
              <button
                type="button"
                onClick={handleDelete}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
              >
                <Trash2 className="h-4 w-4" />
                Remover anúncio
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
