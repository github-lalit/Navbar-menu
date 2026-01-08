import React from 'react'
import './app.css'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home';
import WebDesign from './Pages/WebDesign';
import Frontend from './Pages/Frontend';
import Nodejs from './Pages/Nodejs';
import Php from './Pages/Php';
import Seo from './Pages/Seo';
import WhoWeAre from './Pages/WhoWeAre';
import OurMission from './Pages/OurMission';




const App = () => {
  return (
    <>
      <header>
        <div className="nav-area">
          <a href="/#" className="logo">
            CodeSolution
          </a>
          <Navbar />
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/web-design" element={<WebDesign />} />
        <Route path="/frontend" element={<Frontend />} />
        <Route path="/nodejs" element={<Nodejs />} />
        <Route path="/php" element={<Php />} />
        <Route path="/seo" element={<Seo />} />
        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/our-mission" element={<OurMission />} />
      </Routes>
    </>
      
    
  )
}

export default App