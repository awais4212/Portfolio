import React from "react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Empowerment Pathway",
      description:
        "An SDG-aligned career support platform built for an Ethics Course project, connecting candidates with employment opportunities through CV evaluation, application tracking, and an admin review dashboard.",
      tech: ["Next.js", "React", "Supabase", "PostgreSQL", "Tailwind CSS"],
      liveLink: "https://empowerment-pathway-two.vercel.app/",
      githubLink: "https://github.com/awais4212/Empowerment-Pathway",
      color: "#007bff",
      image: "https://placehold.co/600x400/0f3460/ffffff?text=Empowerment+Pathway",
    },
    {
      id: 2,
      title: "Client Portfolio Website (Mannan)",
      description:
        "A personal portfolio website built for a client, developed with Next.js for fast performance and a clean, modern presentation.",
      tech: ["Next.js", "React", "Supabase", "Tailwind CSS"],
      liveLink: "https://mannan-s-portfolio.vercel.app/",
      githubLink: "https://github.com/awais4212/Mannan-s-Portfolio",
      color: "#00d4ff",
      image: "https://placehold.co/600x400/1a1a2e/ffffff?text=Mannan%27s+Portfolio",
    },
    {
      id: 3,
      title: "Get Me a Chai",
      description:
        "A full-stack crowdfunding platform enabling creators to receive support from their audience, with secure payment processing and GitHub-based authentication.",
      tech: ["Next.js", "Node.js", "MongoDB", "GitHub OAuth", "Razorpay"],
      liveLink: "",
      githubLink: "",
      color: "#ffdd59",
      image: "https://placehold.co/600x400/0f3460/ffffff?text=Get+Me+a+Chai",
    },
    {
      id: 4,
      title: "MyHospital",
      description:
        "A hospital appointment booking platform allowing patients to schedule visits and manage records, built with a native MongoDB driver for optimized database operations.",
      tech: ["Node.js", "Express", "MongoDB", "React"],
      liveLink: "",
      githubLink: "",
      color: "#4bc2c7",
      image: "https://placehold.co/600x400/1a1a2e/ffffff?text=MyHospital",
    },
    {
      id: 5,
      title: "Brain Tumor Detection (FYP)",
      description:
        "An AI-powered medical imaging tool that detects brain tumors from NIfTI scan files using deep learning, built as a final year project with a modern web interface.",
      tech: ["Next.js", "FastAPI", "EfficientNet", "Python"],
      liveLink: "",
      githubLink: "",
      color: "#e84118",
      image: "https://placehold.co/600x400/0f3460/ffffff?text=Brain+Tumor+Detection",
    },
    {
      id: 6,
      title: "Code Compass",
      description:
        "A developer tool combining AI-powered assistance with a modern full-stack architecture for faster, smarter coding workflows.",
      tech: ["Next.js", "Groq API", "Supabase"],
      liveLink: "https://code-compass-eight.vercel.app/",
      githubLink: "",
      color: "#9c88ff",
      image: "https://placehold.co/600x400/1a1a2e/ffffff?text=Code+Compass",
    },
    {
      id: 7,
      title: "Passify",
      description:
        "A secure password management application for storing and organizing credentials, built with a focus on clean architecture and data security.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      liveLink: "",
      githubLink: "",
      color: "#44bd32",
      image: "https://placehold.co/600x400/0f3460/ffffff?text=Passify",
    },
    {
      id: 8,
      title: "ZIP URL",
      description:
        "A fast URL shortening service with persistent storage and analytics tracking.",
      tech: ["Node.js", "MongoDB Atlas"],
      liveLink: "https://zip-url-zeta.vercel.app/",
      githubLink: "",
      color: "#fbc531",
      image: "https://placehold.co/600x400/1a1a2e/ffffff?text=ZIP+URL",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #000000 0%, #1a1a2e 50%, #0f3460 100%)",
        padding: "80px 100px",
        color: "white",
      }}
    >
      {/* Header Section */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: "bold",
            color: "white",
            textShadow: "0 0 20px rgba(0, 123, 255, 0.5)",
            marginBottom: "20px",
          }}
        >
          My Projects
        </h1>
        <div
          style={{
            width: "120px",
            height: "4px",
            background: "linear-gradient(90deg, #007bff, #00d4ff)",
            margin: "0 auto",
            borderRadius: "2px",
            boxShadow: "0 0 10px rgba(0, 123, 255, 0.8)",
          }}
        ></div>
        <p
          style={{
            fontSize: "1.2rem",
            color: "#e0e0e0",
            marginTop: "20px",
            maxWidth: "700px",
            margin: "20px auto 0",
          }}
        >
          Here are some of my recent projects showcasing my skills in web
          development, UI/UX design, and full-stack applications.
        </p>
      </div>

      {/* Projects Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "40px",
          marginBottom: "60px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            style={{
              background: "rgba(0, 123, 255, 0.05)",
              border: "2px solid rgba(0, 123, 255, 0.2)",
              borderRadius: "20px",
              overflow: "hidden",
              transition: "all 0.3s ease",
              cursor: "pointer",
              animation: `fadeInUp 0.6s ease ${index * 0.1}s both`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.borderColor = project.color;
              e.currentTarget.style.boxShadow = `0 20px 40px ${project.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "rgba(0, 123, 255, 0.2)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Project Image */}
            <div
              style={{
                width: "100%",
                height: "200px",
                overflow: "hidden",
                position: "relative",
                background: `linear-gradient(135deg, ${project.color}20, ${project.color}40)`,
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: "0.8",
                  transition: "transform 0.3s ease",
                }}
                onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
              />
              <div
                style={{
                  position: "absolute",
                  top: "15px",
                  right: "15px",
                  background: project.color,
                  color: "white",
                  padding: "8px 15px",
                  borderRadius: "20px",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                }}
              >
                Project {project.id}
              </div>
            </div>

            {/* Project Content */}
            <div style={{ padding: "30px" }}>
              <h3
                style={{
                  fontSize: "1.8rem",
                  color: project.color,
                  marginBottom: "15px",
                  fontWeight: "bold",
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  fontSize: "1rem",
                  color: "#e0e0e0",
                  lineHeight: "1.6",
                  marginBottom: "20px",
                  minHeight: "80px",
                }}
              >
                {project.description}
              </p>

              {/* Tech Stack */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginBottom: "25px",
                }}
              >
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: `${project.color}20`,
                      color: project.color,
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "0.85rem",
                      fontWeight: "500",
                      border: `1px solid ${project.color}40`,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div
                style={{
                  display: "flex",
                  gap: "15px",
                }}
              >
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      background: project.color,
                      color: "white",
                      padding: "12px 20px",
                      borderRadius: "10px",
                      textAlign: "center",
                      textDecoration: "none",
                      fontWeight: "bold",
                      transition: "all 0.3s ease",
                      border: "none",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.05)";
                      e.target.style.boxShadow = `0 5px 15px ${project.color}60`;
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    🚀 Live Demo
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      background: "rgba(255, 255, 255, 0.1)",
                      color: "white",
                      padding: "12px 20px",
                      borderRadius: "10px",
                      textAlign: "center",
                      textDecoration: "none",
                      fontWeight: "bold",
                      transition: "all 0.3s ease",
                      border: "2px solid rgba(255, 255, 255, 0.2)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(255, 255, 255, 0.2)";
                      e.target.style.borderColor = "white";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(255, 255, 255, 0.1)";
                      e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                    }}
                  >
                    💻 GitHub
                  </a>
                )}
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
          
          p[style*="font-size: 1.0rem"] {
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
            padding: 100px 15px !important;
            max-width: 1600px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Projects;