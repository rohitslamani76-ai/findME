import { useTranslation } from 'react-i18next'

const languages = ['en', 'kn', 'hi'] as const

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation()
  const active = i18n.resolvedLanguage ?? 'en'

  return (
    <label className="inline-flex items-center gap-2 text-sm font-medium">
      <span>{t('language.label')}</span>
      <select
        value={languages.includes(active as (typeof languages)[number]) ? active : 'en'}
        aria-label={t('language.label')}
        onChange={(event) => {
          void i18n.changeLanguage(event.target.value)
        }}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
      >
        {languages.map((code) => (
          <option key={code} value={code}>
            {t(`language.${code}`)}
          </option>
        ))}
      </select>
    </label>
  )
}
