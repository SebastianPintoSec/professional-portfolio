import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

const getInitialTheme = (): Theme => {
  const stored = window.localStorage.getItem('portfolio-theme')
  if (stored === 'dark' || stored === 'light') return stored
  return 'light'
}

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return {
    theme,
    toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
  }
}
