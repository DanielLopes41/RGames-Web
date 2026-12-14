import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Gamepad2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const authSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido'),
  password: z
    .string()
    .min(8, 'Mínimo de 8 caracteres')
    .max(200, 'Máximo de 200 caracteres')
    .regex(/[a-z]/, 'Inclua ao menos uma letra minúscula')
    .regex(/[A-Z]/, 'Inclua ao menos uma letra maiúscula'),
})

type AuthFormData = z.infer<typeof authSchema>

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success'
    message: string
  } | null>(null)
  const { login, registerCustomer } = useAuth()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  })

  async function onSubmit(data: AuthFormData) {
    setFeedback(null)
    try {
      if (mode === 'login') {
        await login(data.email, data.password)
        navigate('/explorar')
      } else {
        await registerCustomer(data.email, data.password)
        reset()
        setMode('login')
        setFeedback({
          type: 'success',
          message: 'Conta criada com sucesso! Agora faça login.',
        })
      }
    } catch {
      setFeedback({
        type: 'error',
        message:
          mode === 'login'
            ? 'E-mail ou senha inválidos (ou API RGames indisponível).'
            : 'Não foi possível concluir o cadastro. Verifique se o e-mail já está em uso.',
      })
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-14">
      <div className="w-full rounded-3xl border border-white/10 bg-[#131e33]/90 p-7 shadow-2xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-white">
            {mode === 'login' ? 'Entrar no RGames' : 'Criar conta no RGames'}
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            {mode === 'login'
              ? 'Acesse seus aluguéis e gerencie seus anúncios.'
              : 'Cadastre-se para alugar ou anunciar contas de jogos.'}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-950/70 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setFeedback(null)
            }}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              mode === 'login'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register')
              setFeedback(null)
            }}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              mode === 'register'
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Criar conta
          </button>
        </div>

        {feedback && (
          <div
            className={`mb-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
              feedback.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-300'
            }`}
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              E-mail
            </label>
            <input
              type="email"
              placeholder="voce@email.com"
              {...register('email')}
              className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              Senha
            </label>
            <input
              type="password"
              placeholder="Mínimo 8 caracteres (A-z)"
              {...register('password')}
              className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            {isSubmitting
              ? 'Processando...'
              : mode === 'login'
                ? 'Entrar'
                : 'Cadastrar'}
          </button>
        </form>
      </div>
    </div>
  )
}
