import { useState } from 'react'
import { Lock, ArrowRight } from 'lucide-react'

export default function PasscodeGate({ children }) {
  const expected = import.meta.env.VITE_ADMIN_PASSCODE || 'ssfcmc100'
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem('futuwaah_admin') === 'true'
  )
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  const handleUnlock = (e) => {
    e.preventDefault()
    if (code.trim() === expected) {
      sessionStorage.setItem('futuwaah_admin', 'true')
      setUnlocked(true)
    } else {
      setError('Incorrect organizer passcode.')
    }
  }

  if (unlocked) return children

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4">
      <form
        onSubmit={handleUnlock}
        className="w-full max-w-sm bg-white border border-teal-900/10 rounded-2xl p-6 shadow-sm space-y-4"
      >
        <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Organizer Access</h2>
          <p className="text-sm text-slate-500">
            Enter the SSF CMC organizer passcode to view submissions.
          </p>
        </div>
        <div>
          <input
            type="password"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setError('')
            }}
            placeholder="Enter passcode"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-teal-700 focus:outline-none"
            required
          />
          {error && <p className="text-xs text-red-600 mt-1.5">{error}</p>}
        </div>
        <button
          type="submit"
          className="w-full bg-teal-800 hover:bg-teal-900 text-white font-medium py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition"
        >
          Unlock Dashboard <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}