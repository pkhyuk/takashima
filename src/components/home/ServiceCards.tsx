import { Link } from 'react-router-dom'
import home from '../../content/home.json'

const ServiceCards = () => (
  <div className="service-grid">
    {home.services.map((service) => (
      <Link to={service.path} className="service-card" key={service.title}>
        <div className="service-title">{service.title}</div>
        <p className="service-description">{service.description}</p>
        <span className="service-link">詳しく見る</span>
      </Link>
    ))}
  </div>
)

export default ServiceCards
