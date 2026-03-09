import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'

// Public layout components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Public pages
import Home from './pages/public/Home'
import About from './pages/public/About'
import Packages from './pages/public/Packages'
import Techniques from './pages/public/Techniques'
import IntegrativeTherapy from './pages/public/IntegrativeTherapy'
import Contact from './pages/public/Contact'

// Admin pages
import Login from './pages/admin/Login'
import AdminLayout from './pages/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import CalendarPage from './pages/admin/CalendarPage'
import Patients from './pages/admin/Patients'
import PatientDetail from './pages/admin/PatientDetail'
import Files from './pages/admin/Files'
import Settings from './pages/admin/Settings'

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: '64px' }}>
        {children}
      </div>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/sobre" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/pacotes" element={<PublicLayout><Packages /></PublicLayout>} />
          <Route path="/tecnicas" element={<PublicLayout><Techniques /></PublicLayout>} />
          <Route path="/terapia-integrativa" element={<PublicLayout><IntegrativeTherapy /></PublicLayout>} />
          <Route path="/contato" element={<PublicLayout><Contact /></PublicLayout>} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminLayout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="calendario" element={<CalendarPage />} />
            <Route path="pacientes" element={<Patients />} />
            <Route path="pacientes/:id" element={<PatientDetail />} />
            <Route path="arquivos" element={<Files />} />
            <Route path="configuracoes" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
