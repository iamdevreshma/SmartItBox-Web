import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light')
  const [contactFormData, setContactFormData] = useState(null)

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  const saveContactForm = useCallback((data) => {
    setContactFormData(data)
  }, [])

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      contactFormData,
      saveContactForm,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}

export default AppContext
