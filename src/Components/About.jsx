import React from 'react';

const About = () => {
  const skills = [
    {
      category: "Frontend",
      techs: [
        { name: "React", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
        { name: "Next.js", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" },
        { name: "Tailwind", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
        { name: "Bootstrap", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/bootstrap/bootstrap-original.svg" }
      ]
    },
    {
      category: "Backend",
      techs: [
        { name: "Node.js", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" },
        { name: "Express", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" },
        { name: "MongoDB", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" },
        { name: "Java", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg" },
        { name: "C++", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg" },
        { name: "PHP", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/php/php-original.svg" }
      ]
    },
    {
      category: "Tools & Others",
      techs: [
        { name: "Git", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" },
        { name: "GitHub", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg" },
        { name: "Figma", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/figma/figma-original.svg" },
        { name: "Postman", icon: "https://www.svgrepo.com/show/354202/postman-icon.svg" }
      ]
    }
  ];

  return (
    <div className="about-container">
      {/* Header Section */}
      <div className="about-header">
        <h1 className="about-title">About Me</h1>
        <div className="title-underline"></div>
      </div>

      {/* Content Section */}
      <div className="about-content">
        {/* Left Side - Info */}
        <div className="about-info">
          <h2 className="info-heading">Hello! I'm Awais</h2>
          <p className="info-text">
            I'm currently a <span className="highlight">6th semester Computer Science student</span> with 
            a passion for building impactful web applications. As a full-stack developer, I specialize in 
            the <span className="highlight">MERN stack</span> and <span className="highlight">Next.js</span>, 
            creating modern, scalable, and user-centric solutions.
          </p>
          <p className="info-text">
            My backend expertise extends beyond JavaScript to include <span className="highlight">Java</span>, 
            <span className="highlight"> C++</span>, and <span className="highlight">PHP</span>, allowing me 
            to tackle diverse technical challenges. I'm proficient in modern design tools like 
            <span className="highlight"> Figma</span> and styling frameworks including 
            <span className="highlight"> Tailwind CSS</span> and <span className="highlight">Bootstrap</span>.
          </p>
          <p className="info-text">
            I leverage industry-standard tools like <span className="highlight">Git</span>, 
            <span className="highlight"> GitHub</span>, and <span className="highlight">Postman</span> for 
            efficient development workflows. I'm always eager to learn new technologies and deliver 
            high-quality, performant applications.
          </p>
        </div>

        {/* Right Side - Education Card */}
        <div className="education-card">
          <div className="card-icon">🎓</div>
          <h3 className="card-title">Education</h3>
          <p className="card-text">Computer Science Student</p>
          <p className="card-semester">6th Semester</p>
          <div className="card-divider"></div>
          <p className="card-status">🚀 Actively Learning & Building</p>
        </div>
      </div>

      {/* Skills Section */}
      <div className="skills-section">
        <h2 className="skills-heading">Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="tech-grid">
                {category.techs.map((tech, index) => (
                  <div key={index} className="tech-card">
                    <img 
                      src={tech.icon} 
                      alt={tech.name} 
                      className="tech-icon"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <p className="tech-name">{tech.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .about-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #0f3460 100%);
          padding: 80px 100px;
          color: white;
        }

        .about-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .about-title {
          font-size: 3.5rem;
          font-weight: bold;
          color: white;
          text-shadow: 0 0 20px rgba(0, 123, 255, 0.5);
          margin-bottom: 20px;
        }

        .title-underline {
          width: 120px;
          height: 4px;
          background: linear-gradient(90deg, #007bff, #00d4ff);
          margin: 0 auto;
          border-radius: 2px;
          box-shadow: 0 0 10px rgba(0, 123, 255, 0.8);
        }

        .about-content {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 60px;
          margin-bottom: 80px;
        }

        .about-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .info-heading {
          font-size: 2.5rem;
          color: #007bff;
          margin-bottom: 10px;
          text-shadow: 0 0 10px rgba(0, 123, 255, 0.6);
        }

        .info-text {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #e0e0e0;
        }

        .highlight {
          color: #007bff;
          font-weight: 600;
        }

        .education-card {
          background: rgba(0, 123, 255, 0.1);
          border: 2px solid rgba(0, 123, 255, 0.3);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          height: fit-content;
        }

        .card-icon {
          font-size: 4rem;
          margin-bottom: 20px;
        }

        .card-title {
          font-size: 2rem;
          color: #007bff;
          margin-bottom: 15px;
        }

        .card-text {
          font-size: 1.3rem;
          margin-bottom: 10px;
          color: white;
        }

        .card-semester {
          font-size: 1.5rem;
          font-weight: bold;
          color: #00d4ff;
          margin-bottom: 20px;
        }

        .card-divider {
          width: 80%;
          height: 2px;
          background: rgba(0, 123, 255, 0.5);
          margin: 20px auto;
        }

        .card-status {
          font-size: 1rem;
          color: #00ff88;
        }

        .skills-section {
          margin-top: 40px;
        }

        .skills-heading {
          font-size: 2.5rem;
          text-align: center;
          color: white;
          margin-bottom: 50px;
          text-shadow: 0 0 20px rgba(0, 123, 255, 0.5);
        }

        .skills-grid {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .skill-category {
          background: rgba(0, 123, 255, 0.05);
          border: 1px solid rgba(0, 123, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
          backdrop-filter: blur(10px);
        }

        .category-title {
          font-size: 1.8rem;
          color: #007bff;
          margin-bottom: 25px;
          text-align: center;
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 25px;
        }

        .tech-card {
          background: rgba(0, 123, 255, 0.1);
          border: 2px solid rgba(0, 123, 255, 0.3);
          border-radius: 15px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .tech-card:hover {
          transform: translateY(-10px);
          border-color: #007bff;
          box-shadow: 0 10px 30px rgba(0, 123, 255, 0.4);
        }

        .tech-icon {
          width: 60px;
          height: 60px;
          object-fit: contain;
          filter: brightness(1.2);
        }

        .tech-name {
          font-size: 0.95rem;
          color: white;
          font-weight: 500;
          text-align: center;
        }

        /* ===========================
           RESPONSIVE - TABLETS (1024px)
           =========================== */
        @media (max-width: 1024px) {
          .about-container {
            padding: 60px 50px;
          }

          .about-title {
            font-size: 3rem;
          }

          .about-content {
            gap: 40px;
          }

          .info-heading {
            font-size: 2.2rem;
          }

          .info-text {
            font-size: 1rem;
          }

          .card-title {
            font-size: 1.8rem;
          }

          .skills-heading {
            font-size: 2.2rem;
          }

          .category-title {
            font-size: 1.6rem;
          }

          .tech-grid {
            grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
            gap: 20px;
          }
        }

        /* ===========================
           RESPONSIVE - MOBILE (768px)
           =========================== */
        @media (max-width: 768px) {
          .about-container {
            padding: 40px 20px;
          }

          .about-header {
            margin-bottom: 40px;
          }

          .about-title {
            font-size: 2.5rem;
          }

          .title-underline {
            width: 100px;
          }

          .about-content {
            grid-template-columns: 1fr;
            gap: 40px;
            margin-bottom: 60px;
          }

          .info-heading {
            font-size: 2rem;
            text-align: center;
          }

          .info-text {
            font-size: 1rem;
            text-align: left;
          }

          .education-card {
            padding: 30px;
          }

          .card-icon {
            font-size: 3.5rem;
          }

          .card-title {
            font-size: 1.6rem;
          }

          .card-text {
            font-size: 1.2rem;
          }

          .card-semester {
            font-size: 1.3rem;
          }

          .skills-heading {
            font-size: 2rem;
            margin-bottom: 40px;
          }

          .skills-grid {
            gap: 30px;
          }

          .skill-category {
            padding: 25px;
          }

          .category-title {
            font-size: 1.5rem;
          }

          .tech-grid {
            grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
            gap: 15px;
          }

          .tech-card {
            padding: 15px;
          }

          .tech-icon {
            width: 50px;
            height: 50px;
          }

          .tech-name {
            font-size: 0.9rem;
          }
        }

        /* ===========================
           RESPONSIVE - SMALL MOBILE (480px)
           =========================== */
        @media (max-width: 480px) {
          .about-container {
            padding: 30px 15px;
          }

          .about-title {
            font-size: 2rem;
          }

          .title-underline {
            width: 80px;
            height: 3px;
          }

          .about-content {
            gap: 30px;
            margin-bottom: 50px;
          }

          .info-heading {
            font-size: 1.7rem;
          }

          .info-text {
            font-size: 0.95rem;
            line-height: 1.6;
          }

          .education-card {
            padding: 25px;
          }

          .card-icon {
            font-size: 3rem;
            margin-bottom: 15px;
          }

          .card-title {
            font-size: 1.4rem;
          }

          .card-text {
            font-size: 1.1rem;
          }

          .card-semester {
            font-size: 1.2rem;
          }

          .card-status {
            font-size: 0.9rem;
          }

          .skills-heading {
            font-size: 1.8rem;
            margin-bottom: 30px;
          }

          .skills-grid {
            gap: 25px;
          }

          .skill-category {
            padding: 20px;
          }

          .category-title {
            font-size: 1.3rem;
            margin-bottom: 20px;
          }

          .tech-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .tech-card {
            padding: 12px;
          }

          .tech-icon {
            width: 45px;
            height: 45px;
          }

          .tech-name {
            font-size: 0.85rem;
          }
        }

        /* ===========================
           EXTRA SMALL MOBILE (375px)
           =========================== */
        @media (max-width: 375px) {
          .about-container {
            padding: 25px 12px;
          }

          .about-title {
            font-size: 1.8rem;
          }

          .info-heading {
            font-size: 1.5rem;
          }

          .info-text {
            font-size: 0.9rem;
          }

          .card-icon {
            font-size: 2.5rem;
          }

          .card-title {
            font-size: 1.3rem;
          }

          .skills-heading {
            font-size: 1.6rem;
          }

          .tech-icon {
            width: 40px;
            height: 40px;
          }
        }

        /* ===========================
           LARGE SCREENS (1440px+)
           =========================== */
        @media (min-width: 1440px) {
          .about-container {
            padding: 100px 150px;
            max-width: 1600px;
            margin: 0 auto;
          }

          .about-title {
            font-size: 4rem;
          }

          .info-heading {
            font-size: 2.8rem;
          }

          .info-text {
            font-size: 1.2rem;
          }

          .skills-heading {
            font-size: 2.8rem;
          }
        }
      `}</style>
    </div>
  );
};

export default About;