import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Download,
  RefreshCw,
  Search,
  Users,
  Utensils,
  UserCheck,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import PasscodeGate from '../components/PasscodeGate'

export default function Responses() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [dinnerFilter, setDinnerFilter] = useState('all')
  const [genderFilter, setGenderFilter] = useState('all')
  const [checkinFilter, setCheckinFilter] = useState('all')

  const fetchResponses = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) setRows(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchResponses()
  }, [])

  const filtered = rows.filter((r) => {
    const q = search.toLowerCase()
    const matchesText =
      r.name.toLowerCase().includes(q) ||
      r.mobile.includes(q) ||
      r.batch.toLowerCase().includes(q) ||
      (r.course || '').toLowerCase().includes(q) ||
      (r.native_place || '').toLowerCase().includes(q)

    const matchesDinner =
      dinnerFilter === 'all' ||
      (dinnerFilter === 'yes' && r.dinner_needed) ||
      (dinnerFilter === 'no' && !r.dinner_needed)

    const matchesGender =
      genderFilter === 'all' || r.gender === genderFilter

    const matchesCheckin =
      checkinFilter === 'all' ||
      (checkinFilter === 'yes' && r.checked_in) ||
      (checkinFilter === 'no' && !r.checked_in)

    return matchesText && matchesDinner && matchesGender && matchesCheckin
  })

  const checkedInCount = rows.filter((r) => r.checked_in).length
  const dinnerYes = rows.filter((r) => r.dinner_needed).length
  const maleCount = rows.filter((r) => r.gender === 'Male').length
  const femaleCount = rows.filter((r) => r.gender === 'Female').length

  const exportCsv = () => {
    const headers = [
      'Full Name',
      'Batch',
      'Course',
      'Contact Number',
      'Gender',
      'Native Place',
      'Dinner Required',
      'Checked In',
      'Checked In At',
      'Session Expectations',
      'Suggested Topics',
      'Questions or Suggestions',
      'Registered At',
    ]
    const csvLines = [
      headers.join(','),
      ...filtered.map((r) =>
        [
          `"${(r.name || '').replace(/"/g, '""')}"`,
          `"${r.batch || ''}"`,
          `"${r.course || ''}"`,
          `"${r.mobile || ''}"`,
          `"${r.gender || ''}"`,
          `"${(r.native_place || '').replace(/"/g, '""')}"`,
          r.dinner_needed ? 'Yes' : 'No',
          r.checked_in ? 'Yes' : 'No',
          `"${r.checked_in_at ? new Date(r.checked_in_at).toLocaleString() : ''}"`,
          `"${(r.expectations || '').replace(/"/g, '""')}"`,
          `"${(r.suggested_topics || '').replace(/"/g, '""')}"`,
          `"${(r.questions_suggestions || '').replace(/"/g, '""')}"`,
          `"${new Date(r.created_at).toLocaleString()}"`,
        ].join(',')
      ),
    ]
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'futuwaah-100-registrations.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <PasscodeGate>
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
              SSF CMC Organizer Portal
            </p>
            <h1 className="text-2xl font-bold text-slate-900">
              Registration &amp; Attendance Responses
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/topics"
              className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              View Expectations &amp; Topics →
            </Link>
            <button
              onClick={fetchResponses}
              className="p-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-teal-700" /> Total Registered
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {rows.length}
            </p>
          </div>
          <div className="bg-white border border-emerald-200 rounded-2xl p-4">
            <p className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5" /> Checked In
            </p>
            <p className="text-2xl font-bold text-emerald-700 mt-1">
              {checkedInCount}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <Utensils className="w-3.5 h-3.5 text-amber-600" /> Dinner: Yes
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {dinnerYes}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-500">Male</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">
              {maleCount}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-xs text-slate-500">Female</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">
              {femaleCount}
            </p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, mobile, course, batch, or native place..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:border-teal-700 focus:outline-none"
            />
          </div>
          <select
            value={checkinFilter}
            onChange={(e) => setCheckinFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
          >
            <option value="all">All Attendance</option>
            <option value="yes">Checked In</option>
            <option value="no">Not Checked In</option>
          </select>
          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
          >
            <option value="all">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <select
            value={dinnerFilter}
            onChange={(e) => setDinnerFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
          >
            <option value="all">All Dinner Status</option>
            <option value="yes">Dinner: Yes</option>
            <option value="no">Dinner: No</option>
          </select>
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Full Name</th>
                  <th className="py-3 px-4">Course &amp; Batch</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Gender</th>
                  <th className="py-3 px-4">Native Place</th>
                  <th className="py-3 px-4">Dinner</th>
                  <th className="py-3 px-4">Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-400">
                      Loading responses...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-slate-400">
                      No matching registrations found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((r, idx) => (
                    <tr key={r.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 text-slate-400">
                        {filtered.length - idx}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900">
                        {r.name}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        <span className="font-medium text-slate-800">
                          {r.course}
                        </span>{' '}
                        • {r.batch}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{r.mobile}</td>
                      <td className="py-3 px-4 text-slate-600">{r.gender}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {r.native_place}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            r.dinner_needed
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {r.dinner_needed ? 'Yes' : 'No'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            r.checked_in
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {r.checked_in ? 'Checked In' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PasscodeGate>
  )
}