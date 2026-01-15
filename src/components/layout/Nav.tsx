import { NavLink } from 'react-router-dom'
import site from '../../content/site.json'

const Nav = () => (
  <nav className="site-nav">
    <div className="container nav-inner">
      {site.nav.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `nav-link${isActive ? ' nav-link-active' : ''}`
          }
          end={item.path === '/'}
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  </nav>
)

export default Nav
