import React, { useEffect, useState } from 'react';
import './index.css';
import profilePic from './assets/JheelProfile.jpeg';

const SKILLS = {
  'Languages': ['C', 'Python', 'Java', 'JavaScript', 'HTML', 'CSS'],
  'Web Tech': ['MERN Stack', 'Next.js', 'React.js', 'Tailwind CSS', 'Node.js'],
  'AI / Data': ['scikit-learn', 'Pandas', 'Streamlit', 'Eel'],
  'Databases & Cloud': ['SQL', 'Oracle', 'SQLite', 'MongoDB', 'Convex']
};

const SECTIONS = ['home', 'about', 'experience', 'projects', 'contact'];

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('Languages');
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Scroll spy for side dots
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      SECTIONS.forEach(sec => {
        const element = document.getElementById(sec);
        if (element && scrollPos >= element.offsetTop - 300) {
          setActiveSection(sec);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className="portfolio-container">
      <div className="cursor-glow" style={{ left: mousePos.x, top: mousePos.y }}></div>
      <div className="glow-orb" style={{ top: '-10%', left: '-10%', background: 'var(--accent-1)' }}></div>
      <div className="glow-orb" style={{ bottom: '-10%', right: '-10%', background: 'var(--accent-2)' }}></div>

      {/* Side Dot Navigation */}
      <div className="side-nav">
        {SECTIONS.map(sec => (
          <a key={sec} href={`#${sec}`} className={`nav-dot ${activeSection === sec ? 'active' : ''}`} title={`Go to ${sec}`}></a>
        ))}
      </div>

      <nav className="navbar glass animate-fade-in">
        <div className="logo">Jheel<span className="text-gradient">.dev</span></div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a href="#contact" className="btn btn-primary" style={{ padding: '8px 20px', marginLeft: '10px' }}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero">
        <div className="hero-content">
          <p className="greeting animate-fade-in">Hi there, I'm</p>
          <h1 className="name text-gradient animate-fade-in delay-1">Jheel Toshniwal</h1>
          <h2 className="title animate-fade-in delay-2">Software Developer</h2>
          <p className="bio animate-fade-in delay-3">
            A passionate B.Tech CSE student at Mody University specializing in MERN stack development. I love building robust software, dynamic web applications, and constantly exploring new technologies like Artificial Intelligence.
          </p>
          <div className="cta-buttons animate-fade-in delay-3">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="https://github.com/jheel28" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ marginLeft: '16px' }}>GitHub</a>
          </div>
        </div>
        <div className="hero-image-container animate-fade-in delay-2">
          <img src={profilePic} alt="Jheel Toshniwal" className="hero-img" />
        </div>
      </header>

      {/* About & Skills Section */}
      <section id="about" className="section glass" style={{ margin: '0 5%' }}>
        <h2 className="section-title text-gradient">About Me</h2>
        <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Recent graduate with a <strong>Bachelor of Technology in Computer Science (8.68 CGPA - Up to 7th Sem)</strong> from Mody University of Science and Technology (Class of 2026). I am a results-driven developer seeking to contribute technical expertise and analytical skills to dynamic engineering teams.
        </p>

        <h3 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '1.8rem', color: 'var(--text-primary)' }}>Technical Skills</h3>
        <div className="tabs">
          {Object.keys(SKILLS).map(category => (
            <button 
              key={category} 
              className={`tab-btn ${activeTab === category ? 'active' : ''}`}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="skills-container animate-fade-in" key={activeTab}>
          {SKILLS[activeTab].map(skill => (
            <span key={skill} className="skill-badge">{skill}</span>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <h2 className="section-title text-gradient">Internships & Experience</h2>
        <div className="timeline" style={{ maxWidth: '900px', margin: '0 auto' }}>

          <div className="timeline-item glass">
            <h3 className="card-title">Frontend Developer Intern</h3>
            <p className="card-subtitle">Correct Steps | 2026</p>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Developed and optimized the Online Test Learning Platform (OLTP) utilizing React.js.</li>
              <li>Resolved critical mobile responsiveness issues, redesigned the landing page UI, and enhanced user authentication flows.</li>
              <li>Integrated dynamic course catalogs, a Quick Connect widget, and implemented a modern, premium design system.</li>
            </ul>
          </div>
          
          <div className="timeline-item glass">
            <h3 className="card-title">AI & Machine Learning Intern</h3>
            <p className="card-subtitle">Edunet Foundation (AICTE & Shell India) | June 2025 – July 2025</p>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Developed a machine learning model to predict supply chain GHG emission factors using industry-wise data.</li>
              <li>Deployed real-time prediction model on Streamlit with an R² accuracy of ~ 0.999.</li>
            </ul>
          </div>

          <div className="timeline-item glass">
            <h3 className="card-title">Generative AI Intern</h3>
            <p className="card-subtitle">YBI Foundation (Remote) | May 2025 – July 2025</p>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Developed a Student Performance Predictor using Logistic Regression to classify academic outcomes based on student data.</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Achievements & Leadership */}
      <section className="section glass" style={{ margin: '50px 5%' }}>
        <h2 className="section-title text-gradient">Achievements & Leadership</h2>
        <div className="card-grid">
          <div className="card" style={{ background: 'rgba(0,0,0,0.2)', padding: '20px' }}>
            <h3 className="card-title" style={{ fontSize: '1.2rem' }}>Hackathons</h3>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Walmart Sparkathon 2025:</strong> Project 'RePackAR'.</li>
              <li><strong>Myntra HackerRamp WeForShe:</strong> Phase 1 Qualifier.</li>
              <li><strong>Flipkart Girls Wanna Code:</strong> Successful participant.</li>
            </ul>
          </div>
          <div className="card" style={{ background: 'rgba(0,0,0,0.2)', padding: '20px' }}>
            <h3 className="card-title" style={{ fontSize: '1.2rem' }}>Certifications</h3>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Research Paper:</strong> Animal Testing in Medical Research.</li>
              <li><strong>Deloitte Tech Simulation:</strong> Completed via Forage.</li>
              <li><strong>Cisco CCNA:</strong> Introduction to Networks.</li>
            </ul>
          </div>
          <div className="card" style={{ background: 'rgba(0,0,0,0.2)', padding: '20px' }}>
            <h3 className="card-title" style={{ fontSize: '1.2rem' }}>Leadership</h3>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><strong>Captain, Table Tennis:</strong> Mody University.</li>
              <li><strong>Executive Member:</strong> Penumbra & NSS.</li>
              <li><strong>Executive Member:</strong> GDSC Outreach Team.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2 className="section-title text-gradient">Featured Projects</h2>
        <div className="card-grid" style={{ padding: '0 5%' }}>

          <div className="card glass project-card">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="IntVue Project" className="project-img" />
            <div className="project-content">
              <h3 className="card-title">IntVue - Remote Interview Platform</h3>
              <div className="project-tags">
                <span className="project-tag">Next.js</span>
                <span className="project-tag">Convex</span>
                <span className="project-tag">Clerk</span>
                <span className="project-tag">Stream SDK</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1 }}>
                Built an advanced remote interview platform integrating real-time video communication and collaborative live coding via Monaco Editor. Implemented secure role-based access and synced live sessions.
              </p>
              <div className="project-links">
                <a href="#" className="project-link">🌐 Live Demo</a>
                <a href="https://github.com/jheel28" target="_blank" rel="noreferrer" className="project-link">💻 GitHub</a>
              </div>
            </div>
          </div>
          
          <div className="card glass project-card">
            <img src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Eryx AI Assistant" className="project-img" />
            <div className="project-content">
              <h3 className="card-title">Eryx - AI Desktop Assistant</h3>
              <div className="project-tags">
                <span className="project-tag">Python</span>
                <span className="project-tag">SQLite</span>
                <span className="project-tag">Eel</span>
                <span className="project-tag">Porcupine</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1 }}>
                Developed a voice-controlled desktop assistant with WhatsApp automation, YouTube playback, and hotword detection. Designed an interactive UI using Eel.
              </p>
              <div className="project-links">
                <a href="https://github.com/jheel28" target="_blank" rel="noreferrer" className="project-link">💻 GitHub</a>
              </div>
            </div>
          </div>

          <div className="card glass project-card">
            <img src="https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="ERP System" className="project-img" />
            <div className="project-content">
              <h3 className="card-title">AI-Driven School ERP System</h3>
              <div className="project-tags">
                <span className="project-tag">MERN Stack</span>
                <span className="project-tag">JWT</span>
                <span className="project-tag">React</span>
                <span className="project-tag">Node.js</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1 }}>
                Created a MERN-based ERP system for school result management with AI-powered speech-to-text for result entry, reducing data entry time by 50%.
              </p>
              <div className="project-links">
                <a href="https://github.com/jheel28" target="_blank" rel="noreferrer" className="project-link">💻 GitHub</a>
              </div>
            </div>
          </div>

          <div className="card glass project-card">
            <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Music Player" className="project-img" />
            <div className="project-content">
              <h3 className="card-title">Java Desktop Music Player</h3>
              <div className="project-tags">
                <span className="project-tag">Java</span>
                <span className="project-tag">JFrame</span>
                <span className="project-tag">Swing</span>
                <span className="project-tag">OOP</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', flex: 1 }}>
                Built a fully functional desktop music player application. Designed an intuitive GUI using Java Swing with complete media control functionalities including play, pause, track selection, and volume adjustment.
              </p>
              <div className="project-links">
                <a href="https://github.com/jheel28" target="_blank" rel="noreferrer" className="project-link">💻 GitHub</a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="section" style={{ paddingBottom: '40px' }}>
        <h2 className="section-title text-gradient">Let's Connect</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3 style={{ fontSize: '2rem', marginBottom: '15px', color: 'var(--text-primary)' }}>Get In Touch</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '30px' }}>
              I'm a recent graduate actively looking for new opportunities as a Software Engineer. Whether you have a question, a job opening, or just want to say hi, I'll try my best to get back to you!
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', color: 'var(--text-primary)' }}>
              <p><strong>Email:</strong> jtoshniwal103@gmail.com</p>
              <p><strong>Phone:</strong> +91 9351789219</p>
              <p><strong>Location:</strong> Rajasthan, India</p>
            </div>
            <div className="social-links" style={{ justifyContent: 'flex-start', marginTop: '30px' }}>
              <a href="https://www.linkedin.com/in/jheel-toshniwal-36a791250" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/jheel28" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>

          <form className="contact-form glass" style={{ padding: '30px' }} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your Name" className="form-input" required />
            <input type="email" placeholder="Your Email" className="form-input" required />
            <textarea placeholder="Your Message" className="form-textarea" required></textarea>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', alignSelf: 'flex-start' }}>Send Message</button>
          </form>
        </div>
        
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '80px', fontSize: '0.9rem', opacity: 0.5 }}>
          © {new Date().getFullYear()} Jheel Toshniwal. Built with React & Vite.
        </p>
      </footer>
    </div>
  );
}

export default App;
