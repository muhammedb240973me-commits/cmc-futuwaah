import { useState } from 'react'
import {
  HeartPulse,
  Sparkles,
  CheckCircle2,
  Phone,
  ArrowRight,
  UserPlus,
  Utensils,
  ArrowLeft,
} from 'lucide-react'
import { supabase } from '../lib/supabase'

const BATCH_OPTIONS = [
  '2026 Batch',
  '2025 Batch',
  '2024 Batch',
  '2023 Batch',
  '2022 Batch',
  '2021 Batch',
  '2020 Batch / Intern',
  'PG / Faculty / Other',
]

const COURSE_OPTIONS = [
  'MBBS',
  'BDS',
  'B.Sc Nursing',
  'B.Pharm',
  'Allied Health / Paramedical',
  'PG (MD / MS / MDS)',
  'Other',
]

function normalizeMobile(raw) {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

export default function Checkin() {
  // step: 'lookup' | 'walkin' | 'success'
  const [step, setStep] = useState('lookup')
  const [mobileInput, setMobileInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [delegate, setDelegate] = useState(null)
  const [alreadyCheckedIn, setAlreadyCheckedIn] = useState(false)

  // Walk-in registration fields (without topic/expectations questions)
  const [walkinForm, setWalkinForm] = useState({
    name: '',
    batch: '',
    course: '',
    mobile: '',
    gender: '',
    native_place: '',
    dinner_needed: true,
  })

  const handleLookup = async (e) => {
    e.preventDefault()
    setError('')

    const cleanMobile = normalizeMobile(mobileInput)
    if (cleanMobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    setLoading(true)
    const { data: existing, error: fetchError } = await supabase
      .from('registrations')
      .select('*')
      .eq('mobile', cleanMobile)
      .maybeSingle()

    if (fetchError) {
      setLoading(false)
      setError(fetchError.message || 'Could not verify number. Please try again.')
      return
    }

    // Case 1: Already registered -> mark as checked in
    if (existing) {
      if (existing.checked_in) {
        setLoading(false)
        setDelegate(existing)
        setAlreadyCheckedIn(true)
        setStep('success')
        return
      }

      const { data: updated, error: updateError } = await supabase
        .from('registrations')
        .update({
          checked_in: true,
          checked_in_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
        .select()
        .single()

      setLoading(false)

      if (updateError) {
        setError(updateError.message || 'Check-in failed. Please try again.')
        return
      }

      setDelegate(updated)
      setAlreadyCheckedIn(false)
      setStep('success')
      return
    }

    // Case 2: Not registered -> open quick walk-in registration without topic fields
    setLoading(false)
    setWalkinForm((prev) => ({ ...prev, mobile: cleanMobile }))
    setStep('walkin')
  }

  const handleWalkinSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const cleanMobile = normalizeMobile(walkinForm.mobile)
    if (cleanMobile.length !== 10) {
      setError('Please enter a valid 10-digit contact number.')
      return
    }
    if (!walkinForm.batch || !walkinForm.course) {
      setError('Please select both your batch and course.')
      return
    }
    if (!walkinForm.gender) {
      setError('Please select your gender.')
      return
    }

    setLoading(true)
    const { data, error: insertError } = await supabase
      .from('registrations')
      .insert([
        {
          name: walkinForm.name.trim(),
          batch: walkinForm.batch,
          course: walkinForm.course,
          mobile: cleanMobile,
          gender: walkinForm.gender,
          native_place: walkinForm.native_place.trim(),
          dinner_needed: walkinForm.dinner_needed,
          checked_in: true,
          checked_in_at: new Date().toISOString(),
        },
      ])
      .select()
      .single()

    setLoading(false)

    if (insertError) {
      if (insertError.code === '23505') {
        setError('This mobile number is already registered. Go back and enter it to check in.')
      } else {
        setError(insertError.message || 'Registration failed. Please try again.')
      }
      return
    }

    setDelegate(data)
    setAlreadyCheckedIn(false)
    setStep('success')
  }

  const resetForNext = () => {
    setMobileInput('')
    setError('')
    setDelegate(null)
    setAlreadyCheckedIn(false)
    setStep('lookup')
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* Compact Event Header */}
      <header className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-950 text-white pt-10 pb-16 px-4 text-center">
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 text-amber-300/10 animate-slow-spin"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <rect x="35" y="35" width="130" height="130" />
          <rect
            x="35"
            y="35"
            width="130"
            height="130"
            transform="rotate(45 100 100)"
          />
          <circle cx="100" cy="100" r="88" />
        </svg>

        <div className="relative max-w-lg mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-200 text-xs font-medium">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-300" />
            <span>SSF CMC Campus Unit</span>
          </div>
          <p className="text-amber-300 font-semibold uppercase tracking-[0.18em] text-[11px] flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Delegate Check-In
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-white">
            100th Grand Majilis
          </h1>
          <p className="text-sm text-teal-100">
            Futuwaah Circle CMC • Sahayi Auditorium
          </p>
        </div>
      </header>

      {/* Main Card */}
      <main className="flex-1 max-w-lg w-full mx-auto px-4 -mt-8 pb-14 relative z-10">
        {step === 'lookup' && (
          <form
            onSubmit={handleLookup}
            className="bg-white rounded-3xl shadow-xl shadow-teal-950/5 border border-teal-900/10 p-6 sm:p-8 space-y-5"
          >
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                Mark Your Attendance
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Enter your registered mobile number to check in to the Majilis.
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Mobile Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  required
                  autoFocus
                  value={mobileInput}
                  onChange={(e) => {
                    setMobileInput(e.target.value)
                    setError('')
                  }}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-4 py-3 text-base focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-800 hover:bg-teal-900 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl shadow-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {loading ? (
                'Checking...'
              ) : (
                <>
                  Check In Now <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {step === 'walkin' && (
          <form
            onSubmit={handleWalkinSubmit}
            className="bg-white rounded-3xl shadow-xl shadow-teal-950/5 border border-teal-900/10 p-6 sm:p-8 space-y-5"
          >
            <div className="border-b border-slate-100 pb-4 space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setError('')
                  setStep('lookup')
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Change mobile number
              </button>
              <div className="flex items-center gap-2 text-amber-700 bg-amber-50 border border-amber-200/80 px-3 py-2 rounded-xl text-xs font-medium">
                <UserPlus className="w-4 h-4 shrink-0" />
                <span>
                  Number not found in pre-registrations. Complete quick spot
                  registration below to check in.
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 pt-1">
                Spot Registration &amp; Check-In
              </h2>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* 1. Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                autoFocus
                value={walkinForm.name}
                onChange={(e) =>
                  setWalkinForm({ ...walkinForm, name: e.target.value })
                }
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
              />
            </div>

            {/* 2. Batch & 3. Course */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Batch *
                </label>
                <select
                  required
                  value={walkinForm.batch}
                  onChange={(e) =>
                    setWalkinForm({ ...walkinForm, batch: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                >
                  <option value="">Select batch</option>
                  {BATCH_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Course *
                </label>
                <select
                  required
                  value={walkinForm.course}
                  onChange={(e) =>
                    setWalkinForm({ ...walkinForm, course: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                >
                  <option value="">Select course</option>
                  {COURSE_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Contact Number */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Contact Number *
              </label>
              <input
                type="tel"
                required
                value={walkinForm.mobile}
                onChange={(e) =>
                  setWalkinForm({ ...walkinForm, mobile: e.target.value })
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
              />
            </div>

            {/* 5. Gender */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Gender *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['Male', 'Female'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setWalkinForm({ ...walkinForm, gender: g })}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      walkinForm.gender === g
                        ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Native Place */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Native Place *
              </label>
              <input
                type="text"
                required
                value={walkinForm.native_place}
                onChange={(e) =>
                  setWalkinForm({ ...walkinForm, native_place: e.target.value })
                }
                placeholder="e.g., Kozhikode, Malappuram, Kannur..."
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
              />
            </div>

            {/* 7. Dinner Needed */}
            <div>
              <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 mb-2">
                <Utensils className="w-4 h-4 text-teal-700" />
                Do you require dinner? *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setWalkinForm({ ...walkinForm, dinner_needed: true })
                  }
                  className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                    walkinForm.dinner_needed
                      ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setWalkinForm({ ...walkinForm, dinner_needed: false })
                  }
                  className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                    !walkinForm.dinner_needed
                      ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-800 hover:bg-teal-900 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl shadow-sm transition cursor-pointer"
            >
              {loading ? 'Completing Check-In...' : 'Register & Check In'}
            </button>
          </form>
        )}

        {step === 'success' && delegate && (
          <div className="bg-white rounded-3xl shadow-xl shadow-teal-950/5 border border-teal-900/10 p-6 sm:p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                {alreadyCheckedIn ? 'Already Checked In' : 'Checked In Successfully'}
              </span>
              <h2 className="text-2xl font-bold text-slate-900 pt-1">
                Welcome, {delegate.name}!
              </h2>
              <p className="text-sm text-slate-600">
                Your attendance at the <strong>100th Grand Majilis</strong> has
                been recorded.
              </p>
            </div>

            <div className="bg-stone-50 border border-slate-200/80 rounded-2xl p-4 text-sm text-slate-700 space-y-1">
              <p className="font-semibold text-slate-900">
                {delegate.course} • {delegate.batch}
              </p>
              <p className="text-xs text-slate-500">
                {delegate.native_place} • Dinner:{' '}
                <span className="font-semibold text-slate-800">
                  {delegate.dinner_needed ? 'Yes' : 'No'}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={resetForNext}
              className="text-xs font-semibold text-teal-700 hover:text-teal-900 underline underline-offset-4 cursor-pointer"
            >
              Check in another delegate
            </button>
          </div>
        )}
      </main>
    </div>
  )
}