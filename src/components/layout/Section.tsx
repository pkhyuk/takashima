type SectionProps = {
  label?: string
  title?: string
  children: React.ReactNode
  tone?: 'light' | 'neutral'
}

const Section = ({ label, title, children, tone = 'light' }: SectionProps) => (
  <section className={`section section-${tone}`}>
    <div className="container">
      {label && <div className="section-label">{label}</div>}
      {title && <h2 className="section-title">{title}</h2>}
      <div className="section-content">{children}</div>
    </div>
  </section>
)

export default Section
