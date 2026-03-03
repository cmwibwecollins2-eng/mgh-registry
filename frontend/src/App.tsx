import React, { useState } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Appointments from './pages/Appointments'
import Doctors from './pages/Doctors'
import Reports from './pages/Reports'
import Legal from './pages/Legal'
import Sidebar from './components/Sidebar'

export default function App() {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)
  const [currentPage, setCurrentPage] = useState('dashboard')

  const handleLogin = (userData: { name: string; role: string }) => {
    setUser(userData)
    setCurrentPage('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentPage('dashboard')
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} onPageChange={setCurrentPage} />
      case 'patients':
        return <Patients onPageChange={setCurrentPage} />
      case 'appointments':
        return <Appointments onPageChange={setCurrentPage} />
      case 'doctors':
        return <Doctors onPageChange={setCurrentPage} />
      case 'reports':
        return <Reports onPageChange={setCurrentPage} />
      case 'legal':
        return <Legal onPageChange={setCurrentPage} />
      default:
        return <Dashboard user={user} onPageChange={setCurrentPage} />
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', display: 'flex' }}>
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        user={user}
        onLogout={handleLogout}
      />
      <div style={{
        flex: 1,
        padding: '20px',
        overflowY: 'auto',
        marginLeft: 0
      }}>
        {renderPage()}
      </div>
    </div>
  )
}
