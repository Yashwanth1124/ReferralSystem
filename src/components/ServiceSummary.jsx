function ServiceSummary({ summary }) {
  const s = summary || {}
  const items = [
    { label: 'Service', value: s.service, accent: true },
    { label: 'Your Referrals', value: s.yourReferrals },
    { label: 'Active Referrals', value: s.activeReferrals },
    { label: 'Total Ref. Earnings', value: s.totalRefEarnings },
  ]

  return (
    <section className="card section" aria-label="Service summary">
      <h2 className="section__title">Service summary</h2>
      <div className="summary-grid">
        {items.map((item) => (
          <div className="summary-item" key={item.label}>
            <span className="summary-item__label">{item.label}</span>
            <span
              className={
                'summary-item__value' +
                (item.accent ? ' summary-item__value--accent' : '')
              }
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServiceSummary
