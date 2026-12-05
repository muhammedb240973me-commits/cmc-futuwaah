import { useState } from 'react'
import {
  Calendar,
  Clock,
  MapPin,
  HeartPulse,
  Sparkles,
  CheckCircle2,
  MessageCircle,
  Utensils,
  ArrowDown,
  User,
  BookOpen,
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

export default function Home() {
  const [form, setForm] = useState({
    name: '',
    batch: '',
    course: '',
    mobile: '',
    gender: '',
    native_place: '',
    dinner_needed: true,
    expectations: '',
    suggested_topics: '',
    questions_suggestions: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [registeredData, setRegisteredData] = useState(null)

  const whatsappUrl =
    import.meta.env.VITE_WHATSAPP_GROUP_URL || 'https://chat.whatsapp.com'

  const handleRegister = async (e) => {
    e.preventDefault()
    setFormError('')

    const cleanMobile = form.mobile.replace(/\D/g, '')
    if (cleanMobile.length < 10) {
      setFormError('Please enter a valid 10-digit contact number.')
      return
    }
    if (!form.batch || !form.course) {
      setFormError('Please select both your batch and course.')
      return
    }
    if (!form.gender) {
      setFormError('Please select your gender.')
      return
    }

    setSubmitting(true)
    const { data, error } = await supabase
      .from('registrations')
      .insert([
        {
          name: form.name.trim(),
          batch: form.batch,
          course: form.course,
          mobile: cleanMobile,
          gender: form.gender,
          native_place: form.native_place.trim(),
          dinner_needed: form.dinner_needed,
          expectations: form.expectations.trim() || null,
          suggested_topics: form.suggested_topics.trim() || null,
          questions_suggestions: form.questions_suggestions.trim() || null,
        },
      ])
      .select()
      .single()

    setSubmitting(false)

    if (error) {
      if (error.code === '23505') {
        setFormError('This contact number is already registered for the Majlis.')
      } else {
        setFormError(error.message || 'Something went wrong. Please try again.')
      }
      return
    }

    setRegisteredData(data)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-emerald-950 text-white pt-12 pb-20 px-4">
        {/* Continuously Moving Islamic Geometric 8-Point Star Watermark */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 md:w-[28rem] md:h-[28rem] text-amber-300/10 animate-slow-spin"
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
          <circle cx="100" cy="100" r="56" />
        </svg>

        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-200 text-xs font-medium tracking-wide">
            <HeartPulse className="w-3.5 h-3.5 text-emerald-300" />
            <span>SSF CMC Campus Unit • Calicut Medical College</span>
          </div>

          <div className="space-y-2">
            <p className="text-amber-300 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Celebrating 100 Weekly Sessions
            </p>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
              100th Grand Majlis
            </h1>
            <p className="text-lg sm:text-2xl font-medium text-teal-100">
              Futuwaah Circle CMC
            </p>
          </div>

          {/* Continuously Moving Medical Heartbeat / ECG Pulse Divider */}
          <div className="max-w-md mx-auto py-1" aria-hidden="true">
            <svg viewBox="0 0 480 44" className="w-full h-9 overflow-visible">
              <path
                d="M0,22 L150,22 L165,22 L175,8 L188,38 L202,4 L214,32 L224,22 L480,22"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2"
              />
              <path
                d="M0,22 L150,22 L165,22 L175,8 L188,38 L202,4 L214,32 L224,22 L480,22"
                fill="none"
                stroke="#fcd34d"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="animate-ecg"
              />
            </svg>
          </div>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-teal-100/90 leading-relaxed">
            Marking the historic 100th gathering of the weekly moral &amp;
            spiritual study circle at Calicut Medical College—nurturing
            compassion, ethics, and purpose in future healers.
          </p>

          {/* Event Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-2 text-left">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-teal-200">
                  Date
                </p>
                <p className="font-semibold text-white">Dec 8 | 2026</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-teal-200">
                  Time
                </p>
                <p className="font-semibold text-white">4:30 to 6:00 PM</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-teal-200">
                  Venue
                </p>
                <p className="font-semibold text-white">@ Sahayi Auditorium</p>
              </div>
            </div>
          </div>

          <div className="pt-3">
            <a
              href="#register"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-teal-950 font-bold px-7 py-3.5 rounded-full shadow-lg shadow-black/20 transition transform hover:-translate-y-0.5"
            >
              Register Now <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* REGISTRATION OR SUCCESS SECTION */}
      <main
        id="register"
        className="flex-1 max-w-2xl w-full mx-auto px-4 -mt-8 pb-16 relative z-10"
      >
        {!registeredData ? (
          <form
            onSubmit={handleRegister}
            className="bg-white rounded-3xl shadow-xl shadow-teal-950/5 border border-teal-900/10 p-6 sm:p-8 space-y-8"
          >
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                100th Grand Majlis – Registration Form
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Fill in your details below to confirm your seat and dinner
                arrangement.
              </p>
            </div>

            {formError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                {formError}
              </div>
            )}

            {/* SECTION 1: PERSONAL DETAILS */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-teal-800 font-bold text-sm uppercase tracking-wider">
                <User className="w-4 h-4" />
                <span>Personal Details</span>
              </div>

              {/* 1. Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  1. Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>

              {/* 2. Batch & 3. Course */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    2. Batch *
                  </label>
                  <select
                    required
                    value={form.batch}
                    onChange={(e) =>
                      setForm({ ...form, batch: e.target.value })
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
                    3. Course *
                  </label>
                  <select
                    required
                    value={form.course}
                    onChange={(e) =>
                      setForm({ ...form, course: e.target.value })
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
                  4. Contact Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>

              {/* 5. Gender */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  5. Gender *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Male', 'Female'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setForm({ ...form, gender: g })}
                      className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                        form.gender === g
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
                  6. Native Place *
                </label>
                <input
                  type="text"
                  required
                  value={form.native_place}
                  onChange={(e) =>
                    setForm({ ...form, native_place: e.target.value })
                  }
                  placeholder="e.g., Kozhikode, Malappuram, Kannur..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>
            </div>

            {/* SECTION 2: PARTICIPATION DETAILS */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div className="flex items-center gap-2 text-teal-800 font-bold text-sm uppercase tracking-wider">
                <Utensils className="w-4 h-4" />
                <span>Participation Details</span>
              </div>

              {/* 7. Do you require dinner? */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  7. Do you require dinner? *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, dinner_needed: true })}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      form.dinner_needed
                        ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, dinner_needed: false })}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-semibold transition cursor-pointer ${
                      !form.dinner_needed
                        ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>

            {/* SECTION 3: SESSION EXPECTATIONS */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div className="flex items-center gap-2 text-teal-800 font-bold text-sm uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Session Expectations</span>
              </div>

              {/* 8. Expectations */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  8. What are your expectations from this session?
                </label>
                <textarea
                  rows={2}
                  value={form.expectations}
                  onChange={(e) =>
                    setForm({ ...form, expectations: e.target.value })
                  }
                  placeholder="Share what you hope to gain from the 100th Grand Majlis..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>

              {/* 9. Suggest topics */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  9. Suggest topics you would like to see discussed.
                </label>
                <textarea
                  rows={2}
                  value={form.suggested_topics}
                  onChange={(e) =>
                    setForm({ ...form, suggested_topics: e.target.value })
                  }
                  placeholder="Topics for this or upcoming Futuwaah Circle classes..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>

              {/* 10. Any questions or suggestions */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  10. Any questions or suggestions?
                </label>
                <textarea
                  rows={2}
                  value={form.questions_suggestions}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      questions_suggestions: e.target.value,
                    })
                  }
                  placeholder="Any doubts to be clarified or suggestions for organizers..."
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-teal-800 hover:bg-teal-900 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl shadow-sm transition cursor-pointer"
            >
              {submitting ? 'Submitting Registration...' : 'Submit Registration'}
            </button>
          </form>
        ) : (
          /* SUCCESS SCREEN */
          <div className="bg-white rounded-3xl shadow-xl shadow-teal-950/5 border border-teal-900/10 p-6 sm:p-8 space-y-6 text-center">
            <div className="space-y-2">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                Registration Confirmed!
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                JazakAllah Khair,{' '}
                <span className="font-semibold text-slate-900">
                  {registeredData.name}
                </span>
                . We look forward to welcoming you at Sahayi Auditorium on Dec 8
                at 4:30 PM.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-700">
              <span className="bg-stone-100 px-3 py-1 rounded-full">
                {registeredData.course} • {registeredData.batch}
              </span>
              <span className="bg-stone-100 px-3 py-1 rounded-full">
                {registeredData.native_place}
              </span>
              <span className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full">
                Dinner: {registeredData.dinner_needed ? 'Yes' : 'No'}
              </span>
            </div>

            {/* Join WhatsApp Group Button */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1fa855] hover:bg-[#198f48] text-white font-semibold py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2.5 shadow-sm transition"
              >
                <MessageCircle className="w-5 h-5" />
                Join Futuwaah Circle WhatsApp Group
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}