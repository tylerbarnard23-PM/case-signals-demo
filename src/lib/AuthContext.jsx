import React, { createContext, useContext } from 'react'

const AuthContext = createContext({
  user: null,
  loading: false,
  isAuthenticated: false,
  login: async () => {},
  logout: async () => {},
})

export function AuthProvider({ children }) {
  const value = {
    user: {
      id: 'demo-user',
      full_name: 'Demo User',
      email: 'demo@example.com',
      role: 'Analyst',
    },
    loading: false,
    isAuthenticated: true,
    login: async () => {},
    logout: async () => {},
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}