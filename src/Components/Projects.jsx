import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Netflix Clone",
      description: "A fully responsive Netflix UI clone with modern design, featuring movie browsing, categorized content, and smooth animations. Built with React and styled to replicate the original Netflix experience.",
      tech: ["React", "CSS", "JavaScript", "Responsive Design"],
      link: "https://awais4212.github.io/Netflix---Clone/",
      github: "https://github.com/awais4212/Netflix---Clone",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&q=80",
      color: "#E50914"
    },
    {
      id: 2,
      title: "Twitter UI Clone",
      description: "A pixel-perfect Twitter interface clone showcasing social media UI/UX design skills. Features include tweet feed, sidebar navigation, and responsive layout mimicking Twitter's clean design.",
      tech: ["React", "CSS", "JavaScript", "UI/UX"],
      link: "https://awais4212.github.io/Twitter-UI-Clone/",
      github: "https://github.com/awais4212/Twitter-UI-Clone",
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&q=80",
      color: "#1DA1F2"
    },
    {
      id: 3,
      title: "Notely - Notes Taking App",
      description: "A modern, feature-rich notes taking application with intuitive UI. Users can create, edit, delete, and organize notes efficiently. Built with React and deployed on Vercel for optimal performance.",
      tech: ["React", "Tailwind CSS", "Local Storage", "Vercel"],
      link: "https://notely-notes-taking-app.vercel.app/",
      github: "https://github.com/awais4212/notely-notes-taking-app",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
      color: "#10B981"
    },
    {
      id: 4,
      title: "Planify - Task Planner",
      description: "An elegant task planning and management application designed to boost productivity. Features include task creation, priority setting, and deadline tracking with a beautiful, user-friendly interface.",
      tech: ["React", "CSS", "JavaScript", "Task Management"],
      link: "https://planify-z.vercel.app/",
      github: "https://github.com/awais4212/planify-z",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
      color: "#8B5CF6"
    },
    {
      id: 5,
      title: "My Day Planner",
      description: "A comprehensive daily planning tool that helps users organize their schedule effectively. Features time-block planning, task lists, and a clean interface for day-to-day productivity management.",
      tech: ["React", "CSS", "JavaScript", "Planning Tools"],
      link: "https://awais4212.github.io/My-Day-Planner/",
      github: "https://github.com/awais4212/My-Day-Planner",
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80",
      color: "#F59E0B"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #0f3460 100%)',
      padding: '80px 100px',
      color: 'white'
    }}>
      {/* Header Section */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 'bold',
          color: 'white',
          textShadow: '0 0 20px rgba(0, 123, 255, 0.5)',
          marginBottom: '20px'
        }}>My Projects</h1>
        <div style={{
          width: '120px',
          height: '4px',
          background: 'linear-gradient(90deg, #007bff, #00d4ff)',
          margin: '0 auto',
          borderRadius: '2px',
          boxShadow: '0 0 10px rgba(0, 123, 255, 0.8)'
        }}></div>
        <p style={{
          fontSize: '1.2rem',
          color: '#e0e0e0',
          marginTop: '20px',
          maxWidth: '700px',
          margin: '20px auto 0'
        }}>
          Here are some of my recent projects showcasing my skills in web development, UI/UX design, and full-stack applications.
        </p>
      </div>

      {/* Projects Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '40px',
        marginBottom: '60px'
      }}>
        {projects.map((project, index) => (
          <div
            key={project.id}
            style={{
              background: 'rgba(0, 123, 255, 0.05)',
              border: '2px solid rgba(0, 123, 255, 0.2)',
              borderRadius: '20px',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              animation: `fadeInUp 0.6s ease ${index * 0.1}s both`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.borderColor = project.color;
              e.currentTarget.style.boxShadow = `0 20px 40px ${project.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(0, 123, 255, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Project Image */}
            <div style={{
              width: '100%',
              height: '200px',
              overflow: 'hidden',
              position: 'relative',
              background: `linear-gradient(135deg, ${project.color}20, ${project.color}40)`
            }}>
              <img 
                src={project.image} 
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: '0.6',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
              <div style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: project.color,
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold'
              }}>
                Project {project.id}
              </div>
            </div>

            {/* Project Content */}
            <div style={{ padding: '30px' }}>
              <h3 style={{
                fontSize: '1.8rem',
                color: project.color,
                marginBottom: '15px',
                fontWeight: 'bold'
              }}>{project.title}</h3>
              
              <p style={{
                fontSize: '1rem',
                color: '#e0e0e0',
                lineHeight: '1.6',
                marginBottom: '20px',
                minHeight: '80px'
              }}>{project.description}</p>

              {/* Tech Stack */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginBottom: '25px'
              }}>
                {project.tech.map((tech, idx) => (
                  <span key={idx} style={{
                    background: `${project.color}20`,
                    color: project.color,
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    border: `1px solid ${project.color}40`
                  }}>
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div style={{
                display: 'flex',
                gap: '15px'
              }}>
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    background: project.color,
                    color: 'white',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    textAlign: 'center',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = `0 5px 15px ${project.color}60`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  🚀 Live Demo
                </a>
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    textAlign: 'center',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                    e.target.style.borderColor = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  💻 GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* TABLETS (1024px) */
        @media (max-width: 1024px) {
          div[style*="padding: 80px 100px"] {
            padding: 60px 50px !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 3rem !important;
          }
          
          p[style*="font-size: 1.2rem"] {
            font-size: 1.1rem !important;
          }
          
          div[style*="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
          }
        }

        /* MOBILE (768px) */
        @media (max-width: 768px) {
          div[style*="padding: 80px 100px"] {
            padding: 40px 20px !important;
          }
          
          div[style*="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 2.5rem !important;
          }
          
          p[style*="font-size: 1.2rem"] {
            font-size: 1rem !important;
          }
          
          div[style*="height: 200px"] {
            height: 180px !important;
          }
          
          h3[style*="font-size: 1.8rem"] {
            font-size: 1.5rem !important;
          }
          
          p[style*="font-size: 1rem"] {
            font-size: 0.95rem !important;
          }
          
          div[style*="padding: 30px"] {
            padding: 25px !important;
          }
        }

        /* SMALL MOBILE (480px) */
        @media (max-width: 480px) {
          div[style*="padding: 80px 100px"] {
            padding: 30px 15px !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 2rem !important;
          }
          
          div[style*="width: 120px"] {
            width: 80px !important;
            height: 3px !important;
          }
          
          p[style*="font-size: 1.2rem"] {
            font-size: 0.95rem !important;
          }
          
          div[style*="height: 200px"] {
            height: 160px !important;
          }
          
          h3[style*="font-size: 1.8rem"] {
            font-size: 1.3rem !important;
          }
          
          div[style*="padding: 30px"] {
            padding: 20px !important;
          }
          
          div[style*="gap: 15px"] {
            gap: 12px !important;
          }
          
          span[style*="padding: 6px 12px"] {
            padding: 5px 10px !important;
            font-size: 0.8rem !important;
          }
        }

        /* LARGE SCREENS (1440px+) */
        @media (min-width: 1440px) {
          div[style*="padding: 80px 100px"] {
            padding: 100px 150px !important;
            max-width: 1600px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Projects;