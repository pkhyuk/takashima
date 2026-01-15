import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Company from '../pages/Company'
import Contact from '../pages/Contact'
import Formwork from '../pages/Formwork'
import Home from '../pages/Home'
import Renovation from '../pages/Renovation'
import Waterproofing from '../pages/Waterproofing'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/formwork" element={<Formwork />} />
        <Route path="/waterproofing" element={<Waterproofing />} />
        <Route path="/renovation" element={<Renovation />} />
        <Route path="/company" element={<Company />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  </BrowserRouter>
)

export default App
