import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatDate, formatProfit } from '../utils/format.js'

const PAGE_SIZE = 10

function ReferralsTable({
  referrals = [],
  search,
  onSearchChange,
  sort,
  onSortChange,
  loading,
}) {
  const navigate = useNavigate()
  const [page, setPage] = useState(1)

  const total = referrals.length
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))

  // Whenever the underlying list changes (new search/sort), reset to page 1.
  useEffect(() => {
    setPage(1)
  }, [referrals])

  // Guard against page going out of range.
  useEffect(() => {
    if (page > pageCount) setPage(pageCount)
  }, [page, pageCount])

  const pageRows = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return referrals.slice(start, start + PAGE_SIZE)
  }, [referrals, page])

  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const to = Math.min(page * PAGE_SIZE, total)

  const goToRow = (id) => navigate(`/referral/${id}`)

  return (
    <section className="card section">
      <h2 className="section__title">All referrals</h2>

      <div className="table-controls">
        <label className="control control--search">
          <span className="control__label">Search</span>
          <input
            className="field__input control__input"
            type="text"
            placeholder="Name or service…"
            aria-label="Search referrals"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>

        <label className="control control--sort">
          <span className="control__label">Sort by date</span>
          <select
            className="field__input control__select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
      </div>

      <div className="table-wrap">
        <table className="referrals-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Service</th>
              <th>Date</th>
              <th className="referrals-table__profit">Profit</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={4} className="referrals-table__empty">
                  {loading ? 'Loading…' : 'No matching entries'}
                </td>
              </tr>
            ) : (
              pageRows.map((row) => (
                <tr
                  key={row.id}
                  className="referrals-table__row"
                  tabIndex={0}
                  role="button"
                  onClick={() => goToRow(row.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      goToRow(row.id)
                    }
                  }}
                >
                  <td>{row.name}</td>
                  <td>{row.serviceName}</td>
                  <td>{formatDate(row.date)}</td>
                  <td className="referrals-table__profit">
                    {formatProfit(row.profit)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <span className="pagination__summary">
          Showing {from}–{to} of {total} entries
        </span>

        <div className="pagination__controls">
          <button
            type="button"
            className="btn btn--page"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
          >
            Previous
          </button>

          {pageCount > 1 &&
            Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={
                  'btn btn--page' + (n === page ? ' btn--page-active' : '')
                }
                aria-current={n === page ? 'page' : undefined}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}

          <button
            type="button"
            className="btn btn--page"
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            disabled={page >= pageCount}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  )
}

export default ReferralsTable
