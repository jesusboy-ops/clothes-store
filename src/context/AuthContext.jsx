import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)

  const login = (email, password) => {
    // Simulate login
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: email,
    }
    setUser(mockUser)
    if (email.includes('admin')) {
      setIsAdmin(true)
    }
  }

  const register = (name, email, password) => {
    // Simulate registration
    const mockUser = {
      id: Date.now(),
      name: name,
      email: email,
    }
    setUser(mockUser)
  }

  const logout = () => {
    setUser(null)
    setIsAdmin(false)
  }

  const value = {
    user,
    isAdmin,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
