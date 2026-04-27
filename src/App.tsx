import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddPropertyPage from './AddPropertyPage.tsx'
import DetailPage from './DetailPage'
import HomePage from './HomePage'
import LoginPage from './LoginPage'
import OwnerDashboard from './OwnerDashboard'
import { PropertyDetailPage } from './pages/PropertyDetailPage'
import RegisterPage from './RegisterPage'
import SearchPage from './SearchPage'
import { AuthProvider } from './context/AuthContext'

export default function App() {
  return (
    <div className="min-h-dvh bg-[var(--color-bg)]">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
            <Route path="/owner" element={<OwnerDashboard />} />
            <Route path="/dashboard" element={<OwnerDashboard />} />
            <Route path="/dashboard/add-property" element={<AddPropertyPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  )
}
