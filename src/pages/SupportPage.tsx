import { Link } from 'react-router-dom'
import { Mail, Phone, ShieldCheck } from 'lucide-react'

export function SupportPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-white/10 bg-[#131e33]/90 p-8 sm:p-10">
        <h1 className="text-3xl font-extrabold text-white">
          Entre em contato por e-mail ou telefone
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Precisa de ajuda com um aluguel, anúncio pendente ou acesso à conta?
          Nossa equipe responde rapidamente.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
            <Mail className="h-6 w-6 text-emerald-400" />
            <div>
              <p className="text-xs text-slate-400">E-mail de suporte</p>
              <p className="text-sm font-semibold text-white">
                suporte@rgames.app
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
            <Phone className="h-6 w-6 text-cyan-400" />
            <div>
              <p className="text-xs text-slate-400">Atendimento WhatsApp</p>
              <p className="text-sm font-semibold text-white">
                (21) 99999-9999
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs text-emerald-200">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p>
            Todos os anúncios passam por revisão administrativa e contam com
            garantia ativa durante todo o período do aluguel contratado.
          </p>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  )
}
