import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Overview from '../components/Overview.jsx'
import ServiceSummary from '../components/ServiceSummary.jsx'
import ShareReferral from '../components/ShareReferral.jsx'
import ReferralsTable from '../components/ReferralsTable.jsx'
import { fetchReferrals } from '../api/client.js'

function Dashboard() {
  // Static dashboard sections (metrics / summary / share) come from the first
  // load; the table data is refetched on search/sort.
  const [data, setData] = useState(null)
  const [referrals, setReferrals] = useState([])
  const [loading, setLoading] = useState(true)
  const [tableLoading, setTableLoading] = useState(false)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')

  const isFirstLoad = useRef(true)

  // Initial full load.
  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError('')
      try {
        const result = await fetchReferrals({ sort: 'desc' })
        if (cancelled) return
        setData(result)
        setReferrals(Array.isArray(result.referrals) ? result.referrals : [])
      } catch (err) {
        if (cancelled) return
        setError(describeError(err))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  // Refetch table data when search or sort changes (debounced for search).
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }
    let cancelled = false
    const handle = setTimeout(async () => {
      setTableLoading(true)
      setError('')
      try {
        const result = await fetchReferrals({ search, sort })
        if (cancelled) return
        setReferrals(Array.isArray(result.referrals) ? result.referrals : [])
      } catch (err) {
        if (cancelled) return
        setError(describeError(err))
      } finally {
        if (!cancelled) setTableLoading(false)
      }
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(handle)
    }
  }, [search, sort])

  return (
    <div className="page">
      <Navbar />

      <main className="dashboard container">
        <header className="dashboard__header">
          <h1 className="dashboard__title">Referral Dashboard</h1>
          <p className="dashboard__subtitle">
            Track your referrals, earnings, and partner activity in one place.
          </p>
        </header>

        {loading ? (
          <div className="state state--loading">Loading your dashboard…</div>
        ) : error ? (
          <div className="state state--error" role="alert">
            {error}
          </div>
        ) : (
          <>
            <Overview metrics={data?.metrics || []} />
            <ServiceSummary summary={data?.serviceSummary} />
            <ShareReferral referral={data?.referral} />
            <ReferralsTable
              referrals={referrals}
              search={search}
              onSearchChange={setSearch}
              sort={sort}
              onSortChange={setSort}
              loading={tableLoading}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}

// Build a human-readable error string from whatever the client knows:
// the JSON message plus the HTTP status code when present.
function describeError(err) {
  const status = err?.response?.status
  const message =
    err?.response?.data?.message || err?.message || 'Failed to load referrals.'
  return status ? `${message} (status ${status})` : message
}

export default Dashboard
