import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Resort from './pages/Resort'
import Entertainment from './pages/Entertainment'
import Visit from './pages/Visit'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="resort" element={<Resort />} />
        <Route path="entertainment" element={<Entertainment />} />
        <Route path="visit" element={<Visit />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
