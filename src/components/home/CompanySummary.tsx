import home from '../../content/home.json'
import Table from '../shared/Table'

const CompanySummary = () => <Table rows={home.companySummary.rows} />

export default CompanySummary
