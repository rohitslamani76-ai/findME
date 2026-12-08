import { useAuth } from '../context/AuthContext'

export default function AppPage() {
  const { profile, logout } = useAuth()
  return (
    <div className="p-6 space-y-3 dark:text-white">
      <h1 className="text-2xl font-bold">Staff Chat (coming soon)</h1>
      <p>
        Hello {profile?.name} ({profile?.role})
      </p>
      <button
        onClick={logout}
        className="rounded bg-red-600 px-4 py-2 text-white"
      >
        Log out
      </button>
    </div>
  )
}