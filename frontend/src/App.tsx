import { useState } from 'react'
import axios from 'axios'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'

// Configure axios to point to backend API
axios.defaults.baseURL = 'http://localhost:5000'

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))

  const handleLoginSuccess = (newToken: string) => {
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  return (
    <>
      {!token ? (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      ) : (
        <DashboardPage token={token} onLogout={handleLogout} />
      )}
    </>
  )
}

export default App
