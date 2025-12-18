import {Route, Routes, Link} from 'react-router-dom'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Projects from './Components/Projects'
import Certificates from './Components/Certificates'
import Contact from './Components/Contact'
import './App.css'

function App() {
 

  return (
    <>
    <Navbar/>
    

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/certificates" element={<Certificates/>}/>
    </Routes>
    </>
  )
}

export default App
