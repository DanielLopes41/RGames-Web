import axios from 'axios'
import type { ListingItem, RentItem } from '../types/rgames'

const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() || 'http://localhost:3333'

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rgames:accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

interface RawEntityWrapper {
  _id?: { value?: string } | string
  id?: string | { value?: string }
  props?: Record<string, unknown>
  [key: string]: unknown
}

function extractId(raw: unknown): string {
  if (typeof raw === 'string') return raw
  if (raw && typeof raw === 'object' && 'value' in raw) {
    const val = (raw as { value?: unknown }).value
    if (typeof val === 'string') return val
  }
  return crypto.randomUUID()
}

export function normalizeListing(raw: RawEntityWrapper): ListingItem {
  const source = (raw.props ?? raw) as Record<string, unknown>
  const id = extractId(raw._id ?? raw.id ?? source.id)
  const userId = extractId(source.userId)
  const rawAttachments = source.attachments as
    | { currentItems?: Array<{ _id?: unknown; props?: { url?: string } }> }
    | Array<{ id?: string; url?: string }>
    | undefined

  let attachments: Array<{ id: string; url: string }> = []
  if (Array.isArray(rawAttachments)) {
    attachments = rawAttachments
      .filter((a): a is { id?: string; url: string } => typeof a?.url === 'string')
      .map((a) => ({ id: a.id ?? crypto.randomUUID(), url: a.url }))
  } else if (rawAttachments?.currentItems) {
    attachments = rawAttachments.currentItems
      .filter((item) => typeof item.props?.url === 'string')
      .map((item) => ({
        id: extractId(item._id),
        url: item.props?.url as string,
      }))
  }

  return {
    id,
    title: String(source.title ?? 'Conta de Jogo'),
    description: String(source.description ?? ''),
    loginMethod: String(source.loginMethod ?? ''),
    price: Number(source.price ?? 0),
    rentalDurationMonths:
      source.rentalDurationMonths === null ||
      source.rentalDurationMonths === undefined
        ? null
        : Number(source.rentalDurationMonths),
    status: (source.status as ListingItem['status']) ?? 'approved',
    userId,
    userIsAdmin: Boolean(source.userIsAdmin),
    createdAt: String(source.createdAt ?? new Date().toISOString()),
    updatedAt: source.updatedAt ? String(source.updatedAt) : null,
    attachments,
  }
}

export function normalizeRent(raw: RawEntityWrapper): RentItem {
  const source = (raw.props ?? raw) as Record<string, unknown>
  return {
    id: extractId(raw._id ?? raw.id ?? source.id),
    userId: extractId(source.userId),
    listingId: extractId(source.listingId),
    rentedAt: String(source.rentedAt ?? new Date().toISOString()),
    expiresAt: source.expiresAt ? String(source.expiresAt) : null,
    status: (source.status as RentItem['status']) ?? 'ACTIVE',
    rentedDays: Number(source.rentedDays ?? 30),
  }
}

export async function fetchApprovedListings(): Promise<ListingItem[]> {
  const response = await api.get<{ listings?: RawEntityWrapper[] }>('/listing')
  const items = response.data.listings ?? []
  return items.map(normalizeListing)
}

export async function fetchPendingListings(): Promise<ListingItem[]> {
  const response = await api.get<{ listings?: RawEntityWrapper[] }>(
    '/pending/listing',
  )
  const items = response.data.listings ?? []
  return items.map(normalizeListing)
}

export async function uploadListingAttachment(file: File): Promise<{
  id: string
  url: string
}> {
  const formData = new FormData()
  formData.append('file', file)
  const response = await api.post<{
    attachment?: { id?: string; url?: string }
    id?: string
    url?: string
  }>('/listingAttachment', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return {
    id: response.data.attachment?.id ?? response.data.id ?? crypto.randomUUID(),
    url: response.data.attachment?.url ?? response.data.url ?? '',
  }
}

export async function createListing(payload: {
  title: string
  description: string
  price: number
  rentalDurationMonths: number
  loginMethod: string
  attachmentsIds: string[]
}) {
  const response = await api.post('/listing', payload)
  return response.data
}

export async function deleteListing(listingId: string) {
  const response = await api.delete(`/listings/${listingId}`)
  return response.data
}

export async function rentListing(listingId: string): Promise<{
  checkoutUrl: string
}> {
  const response = await api.post<{
    rent?: { checkoutUrl?: string }
    checkoutUrl?: string
  }>('/rent/listing', { listingId })
  const checkoutUrl =
    response.data.rent?.checkoutUrl ?? response.data.checkoutUrl ?? ''
  return { checkoutUrl }
}

export async function fetchActiveRents(): Promise<RentItem[]> {
  const response = await api.get<{ rents?: RawEntityWrapper[] }>('/rents')
  const items = response.data.rents ?? []
  return items.map(normalizeRent)
}
