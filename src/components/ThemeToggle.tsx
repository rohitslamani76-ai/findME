import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const storageKey = 'findme-theme'

function prefersDark() {
  const stored = localStorage.getItem(storageKey)
  if (stored === 'dark') return true
  if (stored === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function ThemeToggle() {
  const { t } = useTranslation()
  const [dark, setDark] = useState(prefersDark)

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem(storageKey, next ? 'dark' : 'light')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
    >
      {dark ? t('theme.toLight') : t('theme.toDark')}
    </button>
  )
}
