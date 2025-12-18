import React from 'react'
import Navbar from './Navbar'
import img from '../assets/awais.jpeg'

const Home = () => {
  return (
    <div>
      <div className='home-container'>
        <div className='left'>
            <img className='profile' src={img} alt="Profile" />
        </div>
        <div className='Right'>
            <h1>Hi, I'm Awais</h1>
            <h2>MERN Stack Developer</h2>
            <p>
                I am a dedicated MERN stack developer with a strong interest in building modern, scalable, and user-focused web applications. I work with MongoDB, Express.js, React, and Node.js to create clean, efficient, and responsive solutions. I enjoy turning ideas into functional products, writing well-structured code, and continuously improving my development skills. With a passion for learning and real-world project experience, I aim to deliver impactful digital experiences through thoughtful design and reliable performance.
            </p>
        </div>
      </div>
    </div>
  )
}

export default Home