# RGames Web

Front-end do marketplace **RGames** (compra e aluguel de contas de jogos), desenvolvido com **React, TypeScript, Vite e Tailwind CSS**, baseado no protótipo do Figma e integrado diretamente à [RGames API](https://github.com/DanielLopes41/RGames).

## Funcionalidades

- **Página inicial (`/`):** vitrine de categorias (`Indie`, `RPG`, `FPS`, `MOBA`), botão **Surpreenda-me (Random)** e anúncios em destaque
- **Explorar (`/explorar`):** busca por texto e filtro por duração (`1 Mês`, `3 Meses`, `6 Meses`, `Permanente`) consumindo `GET /listing` (com modo demonstração automático caso a API não esteja conectada)
- **Detalhes do anúncio (`/anuncio/:id`):** galeria de até 5 fotos, método de acesso, garantia ativa e checkout Stripe (`POST /rent/listing` para Cartão/Pix)
- **Criar anúncio (`/anunciar`):** formulário validado com React Hook Form + Zod, upload de até 5 imagens (`POST /listingAttachment`) e criação do anúncio (`POST /listing`)
- **Meus Aluguéis (`/meus-alugueis`):** acompanhamento de aluguéis ativos/expirados (`GET /rents`)
- **Moderação Admin (`/admin`):** fila de anúncios pendentes (`GET /pending/listing`) restrita a administradores
- **Autenticação (`/auth`):** login (`POST /sessions`) e cadastro (`POST /customer`) com decodificação de role via JWT

## Stack

- React 19, TypeScript, Vite 6
- Tailwind CSS v4
- React Router DOM v7
- React Hook Form + Zod
- Axios, Lucide React

## Variáveis de Ambiente

Copie `.env.example` para `.env` e aponte para a URL da sua API RGames:

```env
VITE_API_URL="http://localhost:3333"
```

## Como Executar Localmente

```bash
git clone https://github.com/DanielLopes41/RGames-Web.git
cd RGames-Web
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
```
