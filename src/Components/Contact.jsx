import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const mailtoLink = `mailto:awaisalihashmi@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    
    window.location.href = mailtoLink;
    
    setStatus('Opening your email client... 📧');
    setTimeout(() => setStatus(''), 3000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'awaisalihashmi@gmail.com',
      link: 'mailto:awaisalihashmi@gmail.com',
      color: '#0096D6'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+92 324 3468820',
      link: 'tel:+923243468820',
      color: '#10B981'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'Connect with me',
      link: 'https://www.linkedin.com/in/syed-mohammed-awais-hashmi-823b56284?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      color: '#0077B5'
    },
    {
      icon: '💻',
      title: 'GitHub',
      value: '@awais4212',
      link: 'https://github.com/awais4212',
      color: '#333333'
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
        }}>Get In Touch</h1>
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
          Have a project in mind or want to collaborate? Feel free to reach out. I'd love to hear from you!
        </p>
      </div>

      {/* Contact Info Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
        marginBottom: '60px'
      }}>
        {contactInfo.map((info, index) => (
          <a
            key={index}
            href={info.link}
            target={info.link.startsWith('http') ? '_blank' : '_self'}
            rel="noopener noreferrer"
            style={{
              background: 'rgba(0, 123, 255, 0.05)',
              border: '2px solid rgba(0, 123, 255, 0.2)',
              borderRadius: '15px',
              padding: '25px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              textDecoration: 'none',
              color: 'white',
              animation: `fadeInUp 0.6s ease ${index * 0.1}s both`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.borderColor = info.color;
              e.currentTarget.style.boxShadow = `0 10px 30px ${info.color}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(0, 123, 255, 0.2)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>{info.icon}</div>
            <h3 style={{
              fontSize: '1.3rem',
              color: info.color,
              marginBottom: '10px',
              fontWeight: 'bold'
            }}>{info.title}</h3>
            <p style={{
              fontSize: '0.95rem',
              color: '#e0e0e0',
              wordBreak: 'break-word'
            }}>{info.value}</p>
          </a>
        ))}
      </div>

      {/* Contact Form */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'rgba(0, 123, 255, 0.05)',
        border: '2px solid rgba(0, 123, 255, 0.2)',
        borderRadius: '20px',
        padding: '40px',
        animation: 'fadeInUp 0.8s ease'
      }}>
        <h2 style={{
          fontSize: '2rem',
          color: '#007bff',
          marginBottom: '30px',
          textAlign: 'center'
        }}>Send Me a Message</h2>

        <div>
          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              marginBottom: '10px',
              color: '#e0e0e0'
            }}>Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(0, 123, 255, 0.1)',
                border: '2px solid rgba(0, 123, 255, 0.3)',
                borderRadius: '10px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#007bff'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(0, 123, 255, 0.3)'}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              marginBottom: '10px',
              color: '#e0e0e0'
            }}>Your Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(0, 123, 255, 0.1)',
                border: '2px solid rgba(0, 123, 255, 0.3)',
                borderRadius: '10px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#007bff'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(0, 123, 255, 0.3)'}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              marginBottom: '10px',
              color: '#e0e0e0'
            }}>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(0, 123, 255, 0.1)',
                border: '2px solid rgba(0, 123, 255, 0.3)',
                borderRadius: '10px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#007bff'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(0, 123, 255, 0.3)'}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              fontSize: '1rem',
              marginBottom: '10px',
              color: '#e0e0e0'
            }}>Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Enter your message"
              rows="6"
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(0, 123, 255, 0.1)',
                border: '2px solid rgba(0, 123, 255, 0.3)',
                borderRadius: '10px',
                color: 'white',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                resize: 'vertical',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => e.target.style.borderColor = '#007bff'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(0, 123, 255, 0.3)'}
            />
          </div>

          <button
            onClick={handleSubmit}
            style={{
              width: '100%',
              padding: '15px',
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.02)';
              e.target.style.boxShadow = '0 5px 20px rgba(0, 123, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Send Message 🚀
          </button>

          {status && (
            <div style={{
              marginTop: '20px',
              padding: '15px',
              background: 'rgba(16, 185, 129, 0.2)',
              border: '2px solid #10B981',
              borderRadius: '10px',
              color: '#10B981',
              textAlign: 'center',
              fontSize: '1rem'
            }}>
              {status}
            </div>
          )}
        </div>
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

        input::placeholder,
        textarea::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }

        /* TABLETS (1024px) */
        @media (max-width: 1024px) {
          div[style*="padding: 80px 100px"] {
            padding: 60px 50px !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 3rem !important;
          }
          
          div[style*="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))"] {
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) !important;
          }
          
          div[style*="max-width: 800px"] {
            max-width: 700px !important;
          }
        }

        /* MOBILE (768px) */
        @media (max-width: 768px) {
          div[style*="padding: 80px 100px"] {
            padding: 40px 20px !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 2.5rem !important;
          }

          div[style*="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))"] {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }

          div[style*="padding: 40px"] {
            padding: 30px !important;
          }
          
          div[style*="max-width: 800px"] {
            max-width: 100% !important;
          }
          
          h2[style*="font-size: 2rem"] {
            font-size: 1.7rem !important;
          }
          
          h3[style*="font-size: 1.3rem"] {
            font-size: 1.2rem !important;
          }
          
          div[style*="font-size: 3rem"] {
            font-size: 2.5rem !important;
          }
          
          p[style*="font-size: 1.2rem"] {
            font-size: 1rem !important;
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
          
          div[style*="padding: 40px"] {
            padding: 25px !important;
          }
          
          h2[style*="font-size: 2rem"] {
            font-size: 1.5rem !important;
          }
          
          h3[style*="font-size: 1.3rem"] {
            font-size: 1.1rem !important;
          }
          
          div[style*="font-size: 3rem"] {
            font-size: 2.2rem !important;
            margin-bottom: 10px !important;
          }
          
          p[style*="font-size: 1.2rem"] {
            font-size: 0.95rem !important;
          }
          
          input, textarea {
            font-size: 0.95rem !important;
            padding: 10px 15px !important;
          }
          
          button[style*="font-size: 1.1rem"] {
            font-size: 1rem !important;
            padding: 12px !important;
          }
          
          div[style*="padding: 25px"] {
            padding: 20px !important;
          }
        }

        /* EXTRA SMALL (375px) */
        @media (max-width: 375px) {
          div[style*="padding: 80px 100px"] {
            padding: 25px 12px !important;
          }
          
          h1[style*="font-size: 3.5rem"] {
            font-size: 1.8rem !important;
          }
          
          h2[style*="font-size: 2rem"] {
            font-size: 1.4rem !important;
          }
          
          div[style*="padding: 40px"] {
            padding: 20px !important;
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

export default Contact;