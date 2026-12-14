import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2, ImagePlus, Upload, X } from 'lucide-react'
import { createListing, uploadListingAttachment } from '../lib/api'
import { useAuth } from '../contexts/AuthContext'

const createListingSchema = z.object({
  title: z
    .string()
    .min(8, 'O título deve ter pelo menos 8 caracteres')
    .max(40, 'O título deve ter no máximo 40 caracteres'),
  price: z.coerce.number().positive('Informe um valor maior que zero'),
  rentalDurationMonths: z.coerce.number().int().positive(),
  description: z
    .string()
    .min(20, 'A descrição deve ter pelo menos 20 caracteres'),
  loginMethod: z
    .string()
    .min(15, 'Explique o método de login com pelo menos 15 caracteres')
    .max(500, 'Máximo de 500 caracteres'),
})

type CreateListingFormData = z.infer<typeof createListingSchema>

const DURATION_OPTIONS = [
  { label: '1 Mês', value: 1 },
  { label: '3 Meses', value: 3 },
  { label: '6 Meses', value: 6 },
  { label: 'Permanente (Venda)', value: 999 * 12 },
]

export function CreateListingPage() {
  const { session } = useAuth()
  const [attachments, setAttachments] = useState<
    Array<{ id: string; url: string }>
  >([])
  const [isUploading, setIsUploading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateListingFormData>({
    resolver: zodResolver(createListingSchema),
    defaultValues: {
      rentalDurationMonths: 1,
    },
  })

  const selectedDuration = watch('rentalDurationMonths')

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (!files.length) return
    const remainingSlots = 5 - attachments.length
    const toUpload = files.slice(0, remainingSlots)

    setIsUploading(true)
    setApiError(null)
    try {
      const uploaded = await Promise.all(
        toUpload.map((file) => uploadListingAttachment(file)),
      )
      setAttachments((prev) => [...prev, ...uploaded])
    } catch {
      setApiError(
        'Não foi possível enviar as imagens. Verifique se você está logado e se a API está ativa.',
      )
    } finally {
      setIsUploading(false)
      event.target.value = ''
    }
  }

  async function onSubmit(data: CreateListingFormData) {
    setApiError(null)
    try {
      await createListing({
        ...data,
        attachmentsIds: attachments.map((a) => a.id),
      })
      setSubmitted(true)
    } catch {
      setApiError(
        'Não foi possível enviar o anúncio. Verifique os dados e a conexão com a API RGames.',
      )
    }
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-[#131e33]/90 p-8">
          <h1 className="text-2xl font-bold text-white">
            Faça login para anunciar
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Você precisa estar autenticado para publicar uma conta para venda ou
            aluguel.
          </p>
          <Link
            to="/auth"
            className="mt-6 inline-flex rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            Ir para Login
          </Link>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
        <div className="w-full rounded-3xl border border-emerald-500/30 bg-[#131e33]/90 p-10">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-400" />
          <h1 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
            O anúncio foi enviado e será revisado em até 3 dias úteis
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Assim que um administrador aprovar, seu anúncio aparecerá no
            catálogo público do RGames.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 rounded-3xl border border-white/10 bg-[#131e33]/90 p-6 sm:p-8"
      >
        <div>
          <h1 className="text-2xl font-extrabold text-white">
            Criar novo anúncio
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Preencha os detalhes da conta. Anúncios de usuários passam por
            revisão administrativa antes da publicação.
          </p>
        </div>

        {apiError && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-200">
            {apiError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-semibold text-slate-200">
              Título do anúncio
            </label>
            <input
              type="text"
              placeholder="Ex.: Elden Ring + DLC Shadow of the Erdtree"
              {...register('title')}
              className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-400">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-200">
              Valor do anúncio (R$)
            </label>
            <input
              type="number"
              step="0.01"
              placeholder="29.90"
              {...register('price')}
              className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            {errors.price && (
              <p className="mt-1 text-xs text-red-400">
                {errors.price.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-200">
              Duração / Modalidade
            </label>
            <div className="grid grid-cols-2 gap-2">
              {DURATION_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setValue('rentalDurationMonths', option.value)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    Number(selectedDuration) === option.value
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/10 bg-slate-950/50 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-200">
            Descrição detalhada
          </label>
          <textarea
            rows={4}
            placeholder="Descreva jogos inclusos, DLCs, nível da conta e benefícios..."
            {...register('description')}
            className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-400">
              {errors.description.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-200">
            Método de login
          </label>
          <textarea
            rows={2}
            placeholder="Ex.: Acesso via Steam Guard ou transferência completa de e-mail"
            {...register('loginMethod')}
            className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          {errors.loginMethod && (
            <p className="mt-1 text-xs text-red-400">
              {errors.loginMethod.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-200">
            Imagens (até 5 fotos — a primeira será a capa)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {attachments.map((att) => (
              <div
                key={att.id}
                className="relative h-20 w-20 overflow-hidden rounded-xl border border-white/15"
              >
                <img
                  src={att.url}
                  alt="Preview"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setAttachments((prev) =>
                      prev.filter((item) => item.id !== att.id),
                    )
                  }
                  className="absolute right-1 top-1 rounded-full bg-slate-950/80 p-0.5 text-white hover:bg-red-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            {attachments.length < 5 && (
              <label className="flex h-20 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-white/20 bg-slate-950/50 text-xs text-slate-400 transition hover:border-emerald-400 hover:text-emerald-300">
                {isUploading ? (
                  <Upload className="h-5 w-5 animate-bounce" />
                ) : (
                  <ImagePlus className="h-5 w-5" />
                )}
                <span>{isUploading ? 'Enviando...' : 'Adicionar'}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || isUploading}
          className="w-full rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-60"
        >
          {isSubmitting ? 'Enviando anúncio...' : 'Enviar anúncio'}
        </button>
      </form>
    </div>
  )
}
