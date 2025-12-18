import React from 'react';
import hpCert from '../assets/pic.jpeg'; // HP LIFE Certificate
import udemyCert from '../assets/certificate.jpg'; // Udemy Certificate

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: "AI for Beginners",
      issuer: "HP LIFE & HP Foundation",
      date: "December 17, 2025",
      description: "Completed comprehensive online course covering AI fundamentals, key concepts and applications, data importance in AI, business use cases, and ethical implications of artificial intelligence.",
      image: hpCert,
      certificateLink: hpCert,
      color: "#0096D6",
      verified: true
    },
    {
      id: 2,
      title: "Ultimate Web Development Course 2025",
      issuer: "Udemy - Haris Ali Khan",
      date: "September 30, 2025",
      description: "Completed comprehensive 21.5-hour web development course covering modern website building techniques, full-stack development, HTML, CSS, JavaScript, responsive design, and modern web technologies.",
      image: udemyCert,
      certificateLink: udemyCert,
      color: "#A435F0",
      verified: true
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
        }}>Certificates & Achievements</h1>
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
          Professional certifications and courses that showcase my continuous learning journey.
        </p>
      </div>

      {/* Certificates Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '40px',
        marginBottom: '60px'
      }}>
        {certificates.map((cert, index) => (
          <div
            key={cert.id}
            style={{
              background: 'rgba(0, 123, 255, 0.05)',
              border: '2px solid rgba(0, 123, 255, 0.2)',
              borderRadius: '20px',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              animation: `fadeInUp 0.6s ease ${index * 0.1}s both`,
              position: 'relative'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.borderColor = cert.color;
              e.currentTarget.style.boxShadow = `0 20px 40px ${cert.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(0, 123, 255, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Verified Badge */}
            {cert.verified && (
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#10B981',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 'bold',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)'
              }}>
                ✓ Verified
              </div>
            )}

            {/* Certificate Image */}
            <div style={{
              width: '100%',
              height: '300px',
              overflow: 'hidden',
              position: 'relative',
              background: '#ffffff'
            }}>
              <img 
                src={cert.image} 
                alt={cert.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transition: 'transform 0.3s ease',
                  padding: '10px'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              />
            </div>

            {/* Certificate Content */}
            <div style={{ padding: '30px' }}>
              <h3 style={{
                fontSize: '1.8rem',
                color: cert.color,
                marginBottom: '10px',
                fontWeight: 'bold'
              }}>{cert.title}</h3>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '15px'
              }}>
                <span style={{
                  fontSize: '1rem',
                  color: '#00d4ff',
                  fontWeight: '600'
                }}>📜 {cert.issuer}</span>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px'
              }}>
                <span style={{
                  fontSize: '0.95rem',
                  color: '#a0a0a0'
                }}>📅 Issued: {cert.date}</span>
              </div>
              
              <p style={{
                fontSize: '1rem',
                color: '#e0e0e0',
                lineHeight: '1.6',
                marginBottom: '25px',
                minHeight: '60px'
              }}>{cert.description}</p>

              {/* View Certificate Button */}
              <a 
                href={cert.certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  width: '100%',
                  background: cert.color,
                  color: 'white',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = `0 5px 15px ${cert.color}60`;
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                🏆 View Certificate
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon Section */}
      <div style={{
        textAlign: 'center',
        padding: '60px 40px',
        background: 'rgba(0, 123, 255, 0.05)',
        border: '2px dashed rgba(0, 123, 255, 0.3)',
        borderRadius: '20px',
        marginTop: '40px'
      }}>
        <div style={{
          fontSize: '4rem',
          marginBottom: '20px'
        }}>🚀</div>
        <h2 style={{
          fontSize: '2.5rem',
          color: '#007bff',
          marginBottom: '15px',
          fontWeight: 'bold'
        }}>More Certifications Coming Soon!</h2>
        <p style={{
          fontSize: '1.2rem',
          color: '#e0e0e0',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          I'm continuously learning and expanding my skillset. Stay tuned for more certifications in web development, cloud computing, and advanced technologies.
        </p>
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

        @media (max-width: 768px) {
          div[style*="padding: 80px 100px"] {
            padding: 40px 20px !important;
          }
          
          div[style*="grid-template-columns: repeat(auto-fit, minmax(400px, 1fr))"] {
            grid-template-columns: 1fr !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 2.5rem !important;
          }

          h2[style*="font-size: 2.5rem"] {
            font-size: 1.8rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Certificates;