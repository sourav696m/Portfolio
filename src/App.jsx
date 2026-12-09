
import { useEffect, useState } from 'react';
import './legacy.css';

const roles = [
  'Web Developer',
  'Frontend Developer',
  'React Developer',
  'UI Developer',
  'WordPress Developer',
  'JavaScript Developer',
  'Vibe Coder'
];

const projects = [
  {
    number: '01',
    title: 'Calculator',
    category: 'HTML / CSS / JavaScript',
    description:
      'A responsive calculator built using HTML, CSS, and JavaScript. It performs basic arithmetic operations.',
    link: 'https://sourav696m.github.io/CALCULATOR/'
  },
  {
    number: '02',
    title: 'Todo App',
    category: 'JavaScript / DOM',
    description:
      'A responsive To-Do App built with HTML, CSS, and JavaScript to practice DOM manipulation.',
    link: 'https://sourav696m.github.io/TO-DO-APP/'
  },
  {
    number: '03',
    title: 'Student Registration Form',
    category: 'HTML / CSS',
    description:
      'A clean student registration form built with HTML and CSS.',
    link: 'https://github.com/sourav696m/Student-Registration-Form.git'
  },
  {
    number: '04',
    title: 'Tic-Tac-Toe',
    category: 'JavaScript / Game',
    description:
      'An interactive Tic Tac Toe game featuring turn-based gameplay.',
    link: 'https://github.com/sourav696m/TIC-TAK-TOE'
  },
  {
    number: '05',
    title: 'Portfolio Website',
    category: 'React / Web Design',
    description:
      'A responsive portfolio website showcasing my skills and projects.',
    link: 'https://github.com/sourav696m/Portfolio.git'
  },
  {
    number: '06',
    title: 'VELORA',
    category: 'React / Node.js / PostgreSQL',
    description:
      'A premium fashion accessories e-commerce platform featuring product management, shopping cart, wishlist, checkout and a PostgreSQL-backed backend.',
    link: 'https://github.com/sourav696m/VELORA'
  }
];

const skillCategories = [
  {
    title: 'Web Development',
    subtitle: 'Building for the web',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript ES6+',
      'React.js',
      'Tailwind CSS',
      'Responsive Web Design',
      'DOM Manipulation'
    ]
  },
  {
    title: 'Development Tools',
    subtitle: 'My everyday toolkit',
    skills: ['Git', 'GitHub', 'VS Code']
  },
  {
    title: 'Database & CMS',
    subtitle: 'Data and content management',
    skills: ['SQL', 'MySQL', 'WordPress']
  },
  {
    title: 'Design & Creativity',
    subtitle: 'Designing digital experiences',
    skills: ['Canva', 'Figma (Basics)', 'UI/UX Fundamentals']
  },
  {
    title: 'Office & Productivity',
    subtitle: 'Everyday productivity tools',
    skills: ['MS Excel', 'MS Word', 'MS PowerPoint']
  },
  {
    title: 'Accounting & Computer',
    subtitle: 'Business and computer knowledge',
    skills: [
      'Tally ERP 9',
      'GST Fundamentals',
      'Computer Fundamentals'
    ]
  }
];


const certificates = [
  {
    title: 'HTML: The Complete Guide for Beginners',
    category: 'Web Development',
    file: 'htmlcertificate of sourav.pdf',
    issuer: 'Course Certificate'
  },
  {
    title: 'Capital Budgeting & Variance Analysis',
    category: 'Finance',
    file: 'budgeting.pdf',
    issuer: 'Course Certificate'
  },
  {
    title: 'Advanced Microsoft Word',
    category: 'Office Productivity',
    file: 'ms word certificate.pdf',
    issuer: 'Course Certificate'
  },
  {
    title: 'Excel Formulas & Functions',
    category: 'Office Productivity',
    file: 'ms_excel_certificate.pdf',
    issuer: 'Course Certificate'
  },
  {
    title: 'Advanced PowerPoint Masterclass',
    category: 'Office Productivity',
    file: 'powerpoint_certificate.pdf',
    issuer: 'Course Certificate'
  },
  {
    title: 'Canva Mastery',
    category: 'Design',
    file: 'UC-948879c9-11fc-415e-b2b0-4767cf4955cc.pdf',
    issuer: 'Course Certificate'
  }
];
function App() {
  const [typedText, setTypedText] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // Typing animation
  useEffect(() => {
    let timeout;
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeEffect = () => {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        setTypedText(currentRole.slice(0, charIndex));

        if (charIndex === currentRole.length) {
          deleting = true;
          timeout = setTimeout(typeEffect, 1300);
          return;
        }
      } else {
        charIndex--;
        setTypedText(currentRole.slice(0, charIndex));

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      timeout = setTimeout(typeEffect, deleting ? 45 : 95);
    };

    timeout = setTimeout(typeEffect, 400);

    return () => clearTimeout(timeout);
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="site-header">
        <nav className="navbar">
          <a href="#home" className="brand" onClick={closeMenu}>
            S<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'Ã¢Å“â€¢' : 'Ã¢ËœÂ°'}
          </button>

          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={closeMenu}>Home</a></li>
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#certificates" onClick={closeMenu}>Certificates</a></li>
            <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          </ul>

          <a href="#contact" className="nav-cta">Let's Talk Ã¢â€ â€”</a>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Available for opportunities
            </div>

            <p className="eyebrow">HELLO, I'M SOURAV</p>

            <h1>
              Building digital
              <br />
              experiences<span className="accent">.</span>
            </h1>

            <p className="hero-description">
              I'm a passionate developer who loves turning ideas
              into beautiful, functional and meaningful digital experiences.
            </p>

            <div className="role-line">
              <span className="role-prefix">I'M A</span>
              <span className="typing-text">{typedText}</span>
              <span className="typing-cursor">|</span>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore My Work <span>Ã¢â€ â€”</span>
              </a>

              <a
                href={`${import.meta.env.BASE_URL}sourav_updated_resume.pdf`}
                className="secondary-btn"
                download
              >
                Download CV Ã¢â€ â€œ
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/sourav696m"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Ã¢â€ â€”
              </a>
              <span></span>
              <a href="mailto:souravkum78yfr@gmail.com">
                Email Ã¢â€ â€”
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-glow"></div>

            <div className="portrait-frame">
              <img
                src={import.meta.env.BASE_URL + '58185047-fa79-48d8-9489-feba43250d50.jpg'}
                alt="Sourav - Web Developer"
              />
            </div>

            <div className="floating-card card-top">
              <span className="floating-icon">Ã¢Å“Â³</span>
              <div>
                <strong>Creative Mind</strong>
                <small>Always learning</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span className="code-icon">{'</>'}</span>
              <div>
                <strong>Developer</strong>
                <small>Turning ideas into code</small>
              </div>
            </div>

            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line"></span>
            <span>01 / 04</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section section-padding" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>A little about <span>myself.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-main reveal">
              <p className="about-lead">
                I believe great websites are built where
                <span> creativity meets technology.</span>
              </p>

              <p className="about-description">
                I'm Sourav, an aspiring Web Developer passionate about
                building modern websites and exploring new technologies.
                I enjoy learning by building real projects, experimenting
                with ideas and improving my skills every day.
              </p>

              <a
                href={`${import.meta.env.BASE_URL}sourav_updated_resume.pdf`}
                download
                className="text-link"
              >
                Download my resume <span>Ã¢â€ â€”</span>
              </a>
            </div>

            <div className="about-stats reveal">
              <div className="stat-card">
                <span className="stat-number">06<span>+</span></span>
                <p>Projects built</p>
              </div>

              <div className="stat-card">
                <span className="stat-number">10<span>+</span></span>
                <p>Technologies explored</p>
              </div>

              <div className="stat-card">
                <span className="stat-number">Ã¢Ë†Å¾</span>
                <p>Ideas to build</p>
              </div>
            </div>
          </div>

          {/* SKILLS SECTION */}
          <div className="skills-area">
            <div className="reveal">
              <p className="eyebrow">MY EXPERTISE</p>
              <h2 className="skills-heading">
                Skills & <span>Technologies.</span>
              </h2>
            </div>

            <div className="skills-grid">
              {skillCategories.map((category, index) => (
                <div
                  className="skill-category reveal"
                  key={category.title}
                  style={{ '--delay': `${index * 100}ms` }}
                >
                  <div className="skill-category-top">
                    <span className="skill-category-number">
                      0{index + 1}
                    </span>
                    <span className="skill-category-icon">Ã¢Å“Â³</span>
                  </div>

                  <h3>{category.title}</h3>
                  <p className="skill-subtitle">{category.subtitle}</p>

                  <div className="skills-list">
                    {category.skills.map((skill) => (
                      <span className="skill-pill" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="projects-section section-padding" id="projects">
          <div className="section-heading projects-heading reveal">
            <div>
              <p className="eyebrow">SELECTED WORK</p>
              <h2>Things I've <span>built.</span></h2>
            </div>

            <p className="heading-note">
              A collection of projects, experiments and things I've
              brought to life through code.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project, index) => (
              <article
                className="project-card reveal"
                key={project.number}
                style={{ '--delay': `${index * 100}ms` }}
              >
                <span className="project-number">{project.number}</span>

                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title}`}
                >
                  Ã¢â€ â€”
                </a>
              </article>
            ))}
          </div>
        </section>

        
{/* CERTIFICATES SECTION */}
<section
  className="certificates-section section-padding"
  id="certificates"
>
  <div className="section-heading reveal">
    <p className="eyebrow">LEARNING & ACHIEVEMENTS</p>
    <h2>My <span>Certificates.</span></h2>
  </div>

  <p className="certificate-intro reveal">
    Every certificate represents a new skill, a new lesson
    and another step forward in my learning journey.
  </p>

  <div className="certificates-grid">
    {certificates.map((certificate, index) => {
      const certificateUrl =
        `${import.meta.env.BASE_URL}certificates/${encodeURIComponent(certificate.file)}`;

      return (
        <article
          className="certificate-card reveal"
          key={certificate.file}
          style={{ '--delay': `${index * 100}ms` }}
        >
          <div className="certificate-top">
            <span className="certificate-icon">Ã¢Å“Â³</span>
            <span className="certificate-number">
              0{index + 1}
            </span>
          </div>

          <div className="certificate-info">
            <span className="certificate-category">
              {certificate.category}
            </span>

            <h3>{certificate.title}</h3>
            <p>{certificate.issuer}</p>
          </div>

          <div className="certificate-actions">
            <a
              href={certificateUrl}
              target="_blank"
              rel="noreferrer"
            >
              View Certificate Ã¢â€ â€”
            </a>

            <a
              href={certificateUrl}
              download
            >
              Download Ã¢â€ â€œ
            </a>
          </div>
        </article>
      );
    })}
  </div>
</section>


        {/* CONTACT SECTION */}
        <section className="contact-section section-padding" id="contact">
          <div className="contact-inner reveal">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

            <h2>
              Let's create something
              <br />
              <span>meaningful.</span>
            </h2>

            <p className="contact-description">
              I'm always open to discussing new projects, creative ideas
              and opportunities to be part of something interesting.
            </p>

            <a
              href="mailto:souravkum78yfr@gmail.com"
              className="primary-btn contact-btn"
            >
              Get In Touch <span>Ã¢â€ â€”</span>
            </a>

            <div className="contact-details">
              <a href="mailto:souravkum78yfr@gmail.com">
                souravkum78yfr@gmail.com
              </a>

              <a
                href="https://github.com/sourav696m"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Ã¢â€ â€”
              </a>

              <a
                href="https://wa.me/918882731226"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Ã¢â€ â€”
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="footer-brand">
          S<span>.</span>
        </a>

        <p>Designed & built with curiosity by Sourav.</p>

        <a href="#home" className="back-top">
          BACK TO TOP Ã¢â€ â€˜
        </a>

        <span className="copyright">
          Ã‚Â© {new Date().getFullYear()} SOURAV
        </span>
      </footer>
    </div>
  );
}

export default App;
