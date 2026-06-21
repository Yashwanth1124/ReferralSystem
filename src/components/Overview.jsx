import {
  FiDollarSign,
  FiPercent,
  FiUsers,
  FiTag,
  FiTrendingUp,
  FiCreditCard,
  FiGift,
  FiActivity,
} from 'react-icons/fi'

// Pick an icon based on the metric id / kind so the cards look like the design.
function iconFor(metric) {
  const id = (metric.id || '').toLowerCase()
  if (id.includes('balance')) return <FiDollarSign />
  if (id.includes('discountpct') || id.includes('commissiondisc'))
    return <FiPercent />
  if (id.includes('totalref') || id.includes('ref')) return <FiUsers />
  if (id.includes('discountamt')) return <FiTag />
  if (id.includes('commissionamt')) return <FiActivity />
  if (id.includes('earn')) return <FiTrendingUp />
  if (id.includes('bank')) return <FiCreditCard />
  return <FiGift />
}

function Overview({ metrics = [] }) {
  return (
    <section
      className="card section"
      role="region"
      aria-label="Overview metrics"
    >
      <h2 className="section__title">Overview</h2>
      <div className="metrics-grid">
        {metrics.map((m) => (
          <div className="metric" key={m.id || m.label}>
            <span className="metric__icon" aria-hidden="true">
              {iconFor(m)}
            </span>
            <span className="metric__value">{m.value}</span>
            <span className="metric__label">{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Overview
