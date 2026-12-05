import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { RefreshCw, Compass, Lightbulb, HelpCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'
import PasscodeGate from '../components/PasscodeGate'

export default function Topics() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('all')

  const fetchEntries = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('registrations')
      .select(
        'id, name, course, batch, native_place, expectations, suggested_topics, questions_suggestions, created_at'
      )
      .order('created_at', { ascending: false })

    if (!error && data) {
      const nonEmpty = data.filter(
        (d) =>
          (d.expectations && d.expectations.trim()) ||
          (d.suggested_topics && d.suggested_topics.trim()) ||
          (d.questions_suggestions && d.questions_suggestions.trim())
      )
      setEntries(nonEmpty)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchEntries()
  }, [])

  const filtered = entries.filter((item) => {
    if (tab === 'expectations') return Boolean(item.expectations?.trim())
    if (tab === 'topics') return Boolean(item.suggested_topics?.trim())
    if (tab === 'questions') return Boolean(item.questions_suggestions?.trim())
    return true
  })

  return (
    <PasscodeGate>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              SSF CMC Organizer Portal
            </p>
            <h1 className="text-2xl font-bold text-slate-900">
              Expectations, Topics &amp; Questions ({filtered.length})
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/responses"
              className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              ← Registration Responses
            </Link>
            <button
              onClick={fetchEntries}
              className="p-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Submissions' },
            { id: 'expectations', label: 'Session Expectations' },
            { id: 'topics', label: 'Suggested Topics' },
            { id: 'questions', label: 'Questions & Suggestions' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-teal-800 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-center py-12 text-slate-400 text-sm">
            Loading submissions...
          </p>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-500 text-sm">
            No responses found in this category yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.course} • {item.batch}
                      {item.native_place ? ` • ${item.native_place}` : ''}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>

                <div className="space-y-3 text-sm">
                  {item.expectations && (
                    <div className="flex items-start gap-2.5">
                      <Compass className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                          Expectations
                        </p>
                        <p className="text-slate-700 whitespace-pre-line mt-0.5">
                          {item.expectations}
                        </p>
                      </div>
                    </div>
                  )}

                  {item.suggested_topics && (
                    <div className="flex items-start gap-2.5">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                          Suggested Topics
                        </p>
                        <p className="text-slate-700 whitespace-pre-line mt-0.5">
                          {item.suggested_topics}
                        </p>
                      </div>
                    </div>
                  )}

                  {item.questions_suggestions && (
                    <div className="flex items-start gap-2.5">
                      <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
                          Questions / Suggestions
                        </p>
                        <p className="text-slate-700 whitespace-pre-line mt-0.5">
                          {item.questions_suggestions}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PasscodeGate>
  )
}