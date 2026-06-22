import { Navigate, Route, Routes } from 'react-router-dom'
import type { ReactElement } from 'react'
import { isSupabaseConfigured } from './lib/supabase'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { ThemeProvider } from './theme/ThemeContext'
import ConfigNeeded from './components/ConfigNeeded'
import Layout from './components/Layout'
import { FullPageLoader } from './components/Spinner'
import Login from './pages/Login'
import MyPlants from './pages/MyPlants'
import PlantForm from './pages/PlantForm'
import PlantDetail from './pages/PlantDetail'
import Settings from './pages/Settings'

function RequireAuth({ children }: { children: ReactElement }) {
  const { session, loading } = useAuth()
  if (loading) return <FullPageLoader />
  if (!session) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  if (!isSupabaseConfigured) {
    return (
      <ThemeProvider>
        <ConfigNeeded />
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <RequireAuth>
                <Layout />
              </RequireAuth>
            }
          >
            <Route path="/" element={<MyPlants />} />
            <Route path="/plant/new" element={<PlantForm />} />
            <Route path="/plant/:id" element={<PlantDetail />} />
            <Route path="/plant/:id/edit" element={<PlantForm />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  )
}
