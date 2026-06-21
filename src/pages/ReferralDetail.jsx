import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { fetchReferralById } from '../api/client.js'
import { formatDate, formatProfit } from '../utils/format.js'

function ReferralDetail() {
  const { id } = useParams()
  const [referral, setReferral] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setNotFound(false)
      setError('')
      try {
        const row = await fetchReferralById(id)
        if (cancelled) return
        if (row) {
          setReferral(row)
        } else {
          setNotFound(true)
        }
      } catch (err) {
        if (cancelled) return
        // A failed fetch (e.g. bad/expired token, 404) falls back to not-found.
        if (err?.response?.status === 404) {
          setNotFound(true)
        } else {
          setError(describeError(err))
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [id])

  const initials = referral?.serviceName
    ? referral.serviceName.slice(0, 2).toUpperCase()
    : ''

  return (
    <div className="page">
      <Navbar />

      <main className="detail container">
        <Link className="detail__back" to="/">
          ← Back to dashboard
        </Link>

        <h1 className="detail__title">Referral Details</h1>
        <p className="detail__subtitle">Full information for this referral partner.</p>

        {loading ? (
          <div className="state state--loading">Loading referral…</div>
        ) : error ? (
          <div className="state state--error" role="alert">
            {error}
          </div>
        ) : notFound ? (
          <div className="card detail__card">
            <h2>Referral not found</h2>
            <p className="detail__muted">
              We couldn’t find a referral matching that id.
            </p>
          </div>
        ) : (
          <div className="card detail__card">
            <div className="detail__head">
              <h2 className="detail__name">{referral.name}</h2>
              {initials && <span className="detail__badge">{initials}</span>}
            </div>

            <dl className="detail__list">
              <div className="detail__row">
                <dt>Referral ID</dt>
                <dd>{referral.id}</dd>
              </div>
              <div className="detail__row">
                <dt>Name</dt>
                <dd>{referral.name}</dd>
              </div>
              <div className="detail__row">
                <dt>Service Name</dt>
                <dd>{referral.serviceName}</dd>
              </div>
              <div className="detail__row">
                <dt>Date</dt>
                <dd>{formatDate(referral.date)}</dd>
              </div>
              <div className="detail__row">
                <dt>Profit</dt>
                <dd>{formatProfit(referral.profit)}</dd>
              </div>
            </dl>
          </div>
        )}
      </main>
    </div>
  )
}

function describeError(err) {
  const status = err?.response?.status
  const message =
    err?.response?.data?.message || err?.message || 'Failed to load referral.'
  return status ? `${message} (status ${status})` : message
}

export default ReferralDetail
