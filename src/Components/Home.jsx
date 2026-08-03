import React from "react";
import Navbar from "./Navbar";
import img from "../assets/awais.jpg";

const Home = () => {
  return (
    <div className="home-wrapper">
      <div className="home-container">
        {/* Left Profile Image Container */}
        <div className="left-content">
          <div className="img-frame">
            <img
              className="profile-img"
              src={img}
              alt="Profile of Awais, MERN Stack Developer"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="right-content">
          <h1 className="home-title">Hi, I'm Awais</h1>
          <h2 className="home-subtitle">MERN Stack Developer</h2>
          <p className="home-description">
            I am a dedicated MERN stack developer with a strong interest in
            building modern, scalable, and user-focused web applications. I work
            with MongoDB, Express.js, React, and Node.js to create clean,
            efficient, and responsive solutions. I enjoy turning ideas into
            functional products, writing well-structured code, and continuously
            improving my development skills. With a passion for learning and
            real-world project experience, I aim to deliver impactful digital
            experiences through thoughtful design and reliable performance.
          </p>
        </div>
      </div>

      <style>{`
        /* Base / Desktop Styles */
        .home-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #0f3460 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .home-container {
          display: grid;
          grid-template-columns: minmax(300px, 400px) 1fr;
          gap: 60px;
          align-items: center;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 80px 40px;
        }

        .left-content {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }

        .img-frame {
          width: 100%;
          max-width: 380px;
          aspect-ratio: 1 / 1;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 0 35px rgba(0, 123, 255, 0.8), 0 0 15px rgba(0, 212, 255, 0.4);
          border: 2px solid rgba(0, 123, 255, 0.6);
          background: #0a0a16;
        }

        .profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }

        .right-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .home-title {
          font-size: 3.8rem;
          font-weight: bold;
          margin-bottom: 10px;
          letter-spacing: -1px;
          color: #ffffff;
        }

        .home-subtitle {
          font-size: 2.2rem;
          color: #007bff;
          margin-bottom: 25px;
          font-weight: 600;
        }

        .home-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #e0e0e0;
          background-color: rgba(255, 255, 255, 0.05);
          padding: 30px;
          border-radius: 15px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* TABLET BREAKPOINT (max-width: 1024px) */
        @media (max-width: 1024px) {
          .home-container {
            gap: 40px;
            padding: 60px 30px;
          }

          .home-title {
            font-size: 3rem;
          }

          .home-subtitle {
            font-size: 1.8rem;
          }

          .img-frame {
            max-width: 320px;
          }
        }

        /* MOBILE BREAKPOINT (max-width: 768px) */
        @media (max-width: 768px) {
          .home-container {
            grid-template-columns: 1fr; /* Stacks image and text vertically */
            gap: 35px;
            padding: 50px 20px;
            text-align: center;
          }

          .img-frame {
            max-width: 280px;
            margin: 0 auto;
          }

          .home-title {
            font-size: 2.5rem;
          }

          .home-subtitle {
            font-size: 1.5rem;
            margin-bottom: 15px;
          }

          .home-description {
            font-size: 0.98rem;
            padding: 20px;
            text-align: left; /* Keeps paragraph easy to read */
          }
        }

        /* SMALL MOBILE BREAKPOINT (max-width: 480px) */
        @media (max-width: 480px) {
          .home-container {
            padding: 40px 15px;
          }

          .img-frame {
            max-width: 240px;
          }

          .home-title {
            font-size: 2.1rem;
          }

          .home-subtitle {
            font-size: 1.3rem;
          }

          .home-description {
            font-size: 0.9rem;
            line-height: 1.6;
            padding: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
