import { useState } from 'react'

import './App.css'
import Header from './pages/header'
import HomePage from './pages/HomePage'
import AboutUs from './pages/aboutus'
import Skills from './pages/skills'
import Projects from './pages/Projects'
import Contact from './pages/Contect'
import Footer from './pages/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Header/>
   <HomePage/>
   <AboutUs/>
   <Skills/>
   <Projects/>
   <Contact/>
   <Footer/>
   </>
  )
}

export default App
