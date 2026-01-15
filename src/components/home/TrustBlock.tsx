import home from '../../content/home.json'

const TrustBlock = () => (
  <div className="trust-grid">
    {home.trust.items.map((item) => (
      <div className="trust-card" key={item.label}>
        <div className="trust-label">{item.label}</div>
        <div className="trust-values">
          {item.values.map((value) => (
            <div className="trust-value" key={value}>
              {value}
            </div>
          ))}
        </div>
        {item.note && <div className="trust-note">{item.note}</div>}
      </div>
    ))}
  </div>
)

export default TrustBlock
