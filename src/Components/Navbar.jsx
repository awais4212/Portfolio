import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
   <nav className='nav'>
    <p className='heading'>Awais's Portfolio</p>
    <ul className='list'>
        <Link to="/"> <li>Home</li> </Link>
        <Link to="about"> <li>About</li> </Link>
        <Link to="/projects"> <li>Projects</li> </Link>
        <Link to="/certificates"> <li>Certificates</li> </Link>
        <Link to="/contact"><li>Contact </li> </Link>
    </ul>
   </nav>
  )
}

export default Navbar
