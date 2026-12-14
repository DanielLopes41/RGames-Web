import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { ExplorePage } from './pages/ExplorePage'
import { ListingDetailPage } from './pages/ListingDetailPage'
import { CreateListingPage } from './pages/CreateListingPage'
import { MyRentsPage } from './pages/MyRentsPage'
import { AdminModerationPage } from './pages/AdminModerationPage'
import { AuthPage } from './pages/AuthPage'
import { SupportPage } from './pages/SupportPage'

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex flex-1 flex-col">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/explorar" element={<ExplorePage />} />
              <Route path="/anuncio/:id" element={<ListingDetailPage />} />
              <Route path="/anunciar" element={<CreateListingPage />} />
              <Route path="/meus-alugueis" element={<MyRentsPage />} />
              <Route path="/admin" element={<AdminModerationPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/suporte" element={<SupportPage />} />
            </Routes>
          </main>
          <footer className="border-t border-white/5 bg-[#0b1120]/70 py-6 text-center text-xs text-slate-500">
            RGames Marketplace • Compra e aluguel seguro de contas de jogos
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
