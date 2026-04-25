import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import AGB from './pages/AGB'
import DataProtection from './pages/DataProtection'
import Home from './pages/Home'
import Imprint from './pages/Imprint'

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="imprint" element={<Imprint />} />
          <Route path="agb" element={<AGB />} />
          <Route path='data-protection' element={<DataProtection />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App