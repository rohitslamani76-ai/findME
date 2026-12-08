import LanguageSwitcher from '../components/LanguageSwitcher'
import ThemeToggle from '../components/ThemeToggle'
import { useTranslation } from 'react-i18next'

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <main className="min-h-svh bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="flex flex-wrap items-center justify-end gap-3 p-4">
        <LanguageSwitcher />
        <ThemeToggle />
      </header>
      <section className="mx-auto flex max-w-xl flex-col items-center px-6 pt-24 text-center">
        <p className="text-sm font-semibold tracking-widest text-teal-700 uppercase dark:text-teal-300">
          SSIT
        </p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">{t('app.title')}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t('app.tagline')}</p>
      </section>
    </main>
  )
}
