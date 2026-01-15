import Section from '../components/layout/Section'
import Table from '../components/shared/Table'
import company from '../content/company.json'
import site from '../content/site.json'

const Company = () => (
  <div className="page">
    <Section label={site.labels.company} title={company.title}>
      <Table rows={company.rows} />
    </Section>
    <Section label="Message" title="代表メッセージ" tone="neutral">
      <p className="lead">{company.message}</p>
    </Section>
  </div>
)

export default Company
