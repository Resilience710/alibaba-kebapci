import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { LanguageProvider } from './contexts/LanguageContext'
import { AuthProvider } from './contexts/AuthContext'
import { Analytics } from './services/analytics'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import FloatingCTA from './components/FloatingCTA'
import ProtectedRoute from './components/admin/ProtectedRoute'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import StoryPage from './pages/StoryPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'
import ReservationsPage from './pages/ReservationsPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import ReservationsAdminPage from './pages/admin/ReservationsAdminPage'
import MenuAdminPage from './pages/admin/MenuAdminPage'

Analytics.init()

function PublicRoutes() {
  const location = useLocation()

  useEffect(() => {
    Analytics.pageView(location.pathname)
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-charcoal">
      <Navigation />
      <main>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/qr-menu" element={<Navigate to="/menu" replace />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  )
}

function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<AdminLoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="reservations" replace />} />
        <Route path="reservations" element={<ReservationsAdminPage />} />
        <Route path="menu" element={<MenuAdminPage />} />
      </Route>
    </Routes>
  )
}

function AppRoutes() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return isAdmin ? <AdminRoutes /> : <PublicRoutes />
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App
