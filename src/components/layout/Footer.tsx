import site from '../../content/site.json'

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <img
          className="footer-logo"
          src="/takashima-logo.png"
          alt={site.companyName}
        />
        <div className="footer-address">{site.address}</div>
      </div>
      <div className="footer-contact">TEL {site.phone}</div>
    </div>
  </footer>
)

export default Footer
