import type { ListingItem } from '../types/rgames'

export const DEMO_LISTINGS: ListingItem[] = [
  {
    id: 'demo-hollow-knight',
    title: 'Hollow Knight + DLCs Completas',
    description:
      'Conta verificada com Hollow Knight completo, todas as expansões desbloqueadas e saves em nuvem. Garantia integral durante todo o período do aluguel.',
    loginMethod: 'Login via Steam Guard com suporte imediato após pagamento.',
    price: 15.9,
    rentalDurationMonths: 1,
    status: 'approved',
    userId: 'demo-admin',
    userIsAdmin: true,
    createdAt: new Date().toISOString(),
    category: 'Indie',
    attachments: [
      {
        id: 'att-1',
        url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'demo-diablo-iv',
    title: 'Diablo IV — Edição Ultimate',
    description:
      'Conta pronta para jogar temporada atual com passe cosmético, montarias desbloqueadas e acesso completo ao endgame em modo solo ou cooperativo.',
    loginMethod: 'Acesso via Battle.net com código temporário enviado no painel.',
    price: 39.9,
    rentalDurationMonths: 3,
    status: 'approved',
    userId: 'demo-admin',
    userIsAdmin: true,
    createdAt: new Date().toISOString(),
    category: 'RPG',
    attachments: [
      {
        id: 'att-2',
        url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'demo-cod-mw',
    title: 'Call of Duty — Pacote Multi + Zombies',
    description:
      'Conta com campanha completa, multiplayer liberado e armas upadas para partidas ranqueadas. Entrega imediata após confirmação via Pix ou Cartão.',
    loginMethod: 'Acesso Activision/Battle.net com guia passo a passo.',
    price: 29.9,
    rentalDurationMonths: 1,
    status: 'approved',
    userId: 'demo-admin',
    userIsAdmin: true,
    createdAt: new Date().toISOString(),
    category: 'FPS',
    attachments: [
      {
        id: 'att-3',
        url: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'demo-lol-skins',
    title: 'League of Legends — 120+ Skins Raras',
    description:
      'Conta nível 240 no servidor BR com coleção de skins lendárias, todos os campeões liberados e histórico limpo sem restrições.',
    loginMethod: 'Transferência definitiva com alteração de e-mail e senha.',
    price: 189.0,
    rentalDurationMonths: 999 * 12,
    status: 'approved',
    userId: 'demo-admin',
    userIsAdmin: true,
    createdAt: new Date().toISOString(),
    category: 'MOBA',
    attachments: [
      {
        id: 'att-4',
        url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'demo-gamepass',
    title: 'Xbox Game Pass Ultimate — 6 Meses',
    description:
      'Catálogo com centenas de jogos no PC e Xbox, incluindo lançamentos Day One e EA Play incluso com suporte durante toda a vigência.',
    loginMethod: 'Ativação em conta dedicada Microsoft Store / Xbox App.',
    price: 54.9,
    rentalDurationMonths: 6,
    status: 'approved',
    userId: 'demo-admin',
    userIsAdmin: true,
    createdAt: new Date().toISOString(),
    category: 'RPG',
    attachments: [
      {
        id: 'att-5',
        url: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
  {
    id: 'demo-valorant',
    title: 'Valorant — Pacote Vandal + Faca',
    description:
      'Conta BR com skins premium de Vandal, Phantom e faca exclusiva, pronta para filas competitivas e com proteção ativa.',
    loginMethod: 'Login Riot Client com entrega supervisionada após checkout.',
    price: 49.9,
    rentalDurationMonths: 3,
    status: 'approved',
    userId: 'demo-admin',
    userIsAdmin: true,
    createdAt: new Date().toISOString(),
    category: 'FPS',
    attachments: [
      {
        id: 'att-6',
        url: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=900&q=80',
      },
    ],
  },
]
