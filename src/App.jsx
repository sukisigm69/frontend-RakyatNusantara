import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { AuthProvider, useAuth } from "./context/AuthContext"
import Navbar from "./components/Navbar"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import BuatLaporan from "./pages/BuatLaporan"
import DetailLaporan from "./pages/DetailLaporan"
import Kategori from "./pages/Kategori"
import Users from "./pages/Users"

const PrivateRoute = ({ children, roles }) => {
  const { user, token } = useAuth()
  if (!token) return <Navigate to="/login" />
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" />
  return children
}

const Layout = ({ children }) => (
  <div className="min-h-screen bg-dark">
    <Navbar />
    <main>{children}</main>
  </div>
)

function AppRoutes() {
  const { token } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={token ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={token ? <Navigate to="/" /> : <Register />} />
      <Route path="/" element={<PrivateRoute><Layout><Dashboard /></Layout></PrivateRoute>} />
      <Route path="/laporan/buat" element={<PrivateRoute><Layout><BuatLaporan /></Layout></PrivateRoute>} />
      <Route path="/laporan/:id" element={<PrivateRoute><Layout><DetailLaporan /></Layout></PrivateRoute>} />
      <Route path="/kategori" element={<PrivateRoute roles={["admin","super_admin"]}><Layout><Kategori /></Layout></PrivateRoute>} />
      <Route path="/users" element={<PrivateRoute roles={["super_admin"]}><Layout><Users /></Layout></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{
          style: { background: "#1e293b", color: "#f1f5f9", border: "1px solid #334155" }
        }} />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
