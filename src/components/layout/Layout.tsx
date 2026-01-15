import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import Nav from './Nav'

const Layout = () => (
  <div className="site">
    <Header />
    <Nav />
    <main className="site-main">
      <Outlet />
    </main>
    <Footer />
  </div>
)

export default Layout
