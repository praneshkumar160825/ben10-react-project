import './App.css'
import { HashRouter as BrowserRouter, Routes, Route } from "react-router-dom";

import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import Footer from './components/Footer/Footer'

// Pages
import Aliens from './pages/Aliens'
import Powers from './pages/Powers'
import Episodes from './pages/Episodes'
import About from './pages/About'
import Login from './pages/Login'
import Battle from './pages/Battle'   // 🔥 NEW PAGE

function App() {
  return (
    <BrowserRouter>

      {/* HEADER */}
      <Header />

      {/* ROUTES */}
      <Routes>

        {/* HOME */}
        <Route 
          path="/" 
          element={
            <>
              <Hero />

              {/* 🔥 FEATURES WITHOUT GAP */}
              <Features />
            </>
          } 
        />

        {/* PAGES */}
        <Route path="/aliens" element={<Aliens />} />
        <Route path="/powers" element={<Powers />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/battle" element={<Battle />} /> {/* 🔥 ADDED */}

      </Routes>

      {/* FOOTER */}
      <Footer />

    </BrowserRouter>
  )
}

export default App