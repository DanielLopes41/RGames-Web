import { Link } from 'react-router-dom'
import { Clock, ShieldCheck } from 'lucide-react'
import {
  formatCurrencyBRL,
  formatRentalDuration,
  type ListingItem,
} from '../types/rgames'

const FALLBACK_COVER =
  'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80'

export function ListingCard({ listing }: { listing: ListingItem }) {
  const coverUrl = listing.attachments?.[0]?.url || FALLBACK_COVER

  return (
    <Link
      to={`/anuncio/${listing.id}`}
      state={{ listing }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131e33]/90 transition duration-200 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/40"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <img
          src={coverUrl}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131e33] via-transparent to-transparent opacity-70" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
          <Clock className="h-3.5 w-3.5" />
          {formatRentalDuration(listing.rentalDurationMonths)}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <h3 className="line-clamp-1 text-base font-bold text-white transition group-hover:text-emerald-400">
            {listing.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
            {listing.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/5 pt-3">
          <span className="text-lg font-extrabold text-emerald-400">
            {formatCurrencyBRL(listing.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Garantia ativa
          </span>
        </div>
      </div>
    </Link>
  )
}
