import { Link } from 'react-router-dom'
import site from '../../content/site.json'

const Header = () => (
  <header className="site-header">
    <div className="container header-inner">
      <div className="brand">
        <Link to="/" className="brand-link">
          <img
            className="brand-logo"
            src="/takashima-logo.png"
            alt={site.companyName}
          />
        </Link>
        <div className="brand-sub">{site.labels.company}</div>
      </div>
      <div className="header-contact">
        <div className="phone">TEL {site.phone}</div>
        <Link className="btn btn-outline" to="/contact">
          {site.labels.contact}
        </Link>
      </div>
    </div>
  </header>
)

export default Header
