export type UserRole = 'admin' | 'customer'

export type ListingStatus = 'awaiting' | 'approved' | 'refused'

export interface ListingAttachmentItem {
  id: string
  url: string
}

export interface ListingItem {
  id: string
  title: string
  description: string
  loginMethod: string
  price: number
  rentalDurationMonths: number | null
  status: ListingStatus
  userId: string
  userIsAdmin: boolean
  createdAt: string
  updatedAt?: string | null
  attachments?: ListingAttachmentItem[]
  category?: 'Indie' | 'RPG' | 'FPS' | 'MOBA'
}

export interface RentItem {
  id: string
  userId: string
  listingId: string
  rentedAt: string
  expiresAt?: string | null
  status: 'ACTIVE' | 'EXPIRED'
  rentedDays: number
}

export interface AuthSession {
  accessToken: string
  userId: string
  role: UserRole
  email?: string
}

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatRentalDuration(months: number | null): string {
  if (!months || months >= 999) {
    return 'Permanente'
  }
  return months === 1 ? '1 Mês' : `${months} Meses`
}
