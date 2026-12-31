
import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Sparkles,
  Layers3,
  GraduationCap,
  MapPin,
  ExternalLink
} from 'lucide-react'

import './App.css'

const projects = [
  {
    number: '01',
    name: 'MediRecord',
    category: 'HEALTHCARE · WEB PROJECT',
    description:
      'A healthcare record management concept designed to make personal and family medical information easier to organize and access.',
    tags: ['React', 'Web Development', 'Healthcare'],
    status: 'Prototype',
    link: 'https://medirecord-0rv1.netlify.app',
    github: '',
    className: 'project-green'
  },
  {
    number: '02',
    name: 'AssetStory',
    category: 'ASSET MANAGEMENT · WEB PROJECT',
    description:
      'A web project exploring digital asset records through QR-based asset identification, document storage and maintenance history.',
    tags: ['React', 'Vite', 'Supabase'],
    status: 'In progress',
    link: '',
    github: '',
    className: 'project-purple'
  },
  {
    number: '03',
    name: 'FinSmart',
    category: 'FINANCE · CONCEPT PROJECT',
    description:
      'A personal finance and digital payment concept focused on making everyday financial information easier to understand.',
    tags: ['Web Development', 'Finance'],
    status: 'Concept',
    link: 'https://finsmartai12.netlify.app',
    github: '',
    className: 'project-orange'
  }
]

const skills = [
  { name: 'HTML', level: 'Learning & practicing' },
  { name: 'CSS', level: 'Learning & practicing' },
  { name: 'JavaScript', level: 'Basics' },
  { name: 'C Programming', level: 'Basics' },
  { name: 'React', level: 'Project experience' },
  { name: 'Git & GitHub', level: 'Project workflow' }
]


function CursorFollower() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [active, setActive] = useState(false)
  const [tap, setTap] = useState(null)

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches

    if (finePointer) {
      const moveCursor = (event) => {
        setPosition({ x: event.clientX, y: event.clientY })
      }

      const handleOver = (event) => {
        setActive(
          Boolean(
            event.target.closest(
              'a, button, .skill-card, .project-card'
            )
          )
        )
      }

      window.addEventListener('mousemove', moveCursor)
      document.addEventListener('mouseover', handleOver)

      return () => {
        window.removeEventListener('mousemove', moveCursor)
        document.removeEventListener('mouseover', handleOver)
      }
    }

    const handleTouch = (event) => {
      const touch = event.touches[0]
      if (!touch) return

      setTap({
        x: touch.clientX,
        y: touch.clientY,
        id: Date.now()
      })
    }

    window.addEventListener('touchstart', handleTouch, { passive: true })

    return () => {
      window.removeEventListener('touchstart', handleTouch)
    }
  }, [])

  return (
    <>
      <div className="custom-cursor" aria-hidden="true">
        <span
          className={`cursor-ring ${active ? 'cursor-active' : ''}`}
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`
          }}
        />
        <span
          className="cursor-dot"
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`
          }}
        />
      </div>

      {tap && (
        <span
          key={tap.id}
          className="touch-ripple"
          style={{
            left: tap.x,
            top: tap.y
          }}
        />
      )}
    </>
  )
}


function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

const goToSection = (event, id) => {
  event.preventDefault()
  closeMenu()

  const target =
    id === 'home'
      ? document.getElementById('home')
      : document.querySelector(`#${id} .section-label`)

  if (!target) return

  const navbarHeight =
    window.innerWidth <= 600 ? 65 : 82

  const top =
    window.scrollY +
    target.getBoundingClientRect().top -
    navbarHeight

  window.scrollTo({
    top,
    behavior: 'smooth'
  })
}

  return (
    <>
      <CursorFollower />

      <div className="site-shell">
        <nav className="navbar">
          <a href="#home" className="brand" onClick={closeMenu}>
            S<span>.</span>S
          </a>

          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#about" onClick={(e) => goToSection(e, 'about')}>About</a>
          <a href="#skills" onClick={(e) => goToSection(e, 'skills')}>Skills</a>
          <a href="#projects" onClick={(e) => goToSection(e, 'projects')}>Projects</a>
          <a href="#contact" onClick={(e) => goToSection(e, 'contact')}>Contact</a>
          </div>

          <a className="nav-cta" href="#contact">
            LET'S CONNECT <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        <main>
          <section className="hero" id="home">
            <div className="hero-topline">
              <span>
                <i className="status-dot" />
                OPEN TO LEARNING & OPPORTUNITIES
              </span>

              <span className="hero-location">
                <MapPin size={14} /> BIHAR, INDIA
              </span>
            </div>

            <div className="hero-content">
              <div className="hero-intro">
                <span className="eyebrow">HELLO, I'M SAKSHI</span>

                <h1>
                  IDEAS INTO
                  <br />
                  <span className="outline-text">DIGITAL</span>
                  <br />
                  <span className="lime-text">REALITY.</span>
                </h1>

                <p className="hero-description">
                  A B.Tech student exploring web development,
                  technology and building ideas into meaningful projects.
                </p>

                <div className="hero-actions">
                  <a href="#projects" className="primary-button">
                    EXPLORE MY WORK <ArrowUpRight size={17} />
                  </a>

                  <a href="#about" className="text-button">
                    MORE ABOUT ME <ArrowDownRight size={17} />
                  </a>
                </div>
              </div>

              <div className="hero-art">
                <div className="art-orbit orbit-one" />
                <div className="art-orbit orbit-two" />

                <div className="art-center">
                  <span className="art-symbol">S.</span>
                  <span className="art-caption">
                    CREATIVE MIND
                    <br />
                    CURIOUS BUILDER
                  </span>
                </div>

                <div className="floating-tag tag-one">
                  <Code2 size={15} /> CODE
                </div>

                <div className="floating-tag tag-two">
                  <Sparkles size={15} /> CREATE
                </div>

                <div className="art-cross cross-one">+</div>
                <div className="art-cross cross-two">+</div>
              </div>
            </div>

            <div className="hero-bottom">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-line" />
              <span>PORTFOLIO / 2026</span>
            </div>
          </section>

          <section className="about-section section-pad" id="about">
            <div className="section-label">
              <span>01 / ABOUT ME</span>
              <span>A LITTLE INTRODUCTION</span>
            </div>

            <div className="about-grid">
              <h2>
                NOT JUST
                <br />
                <span className="muted-text">LEARNING.</span>
                <br />
                <span className="lime-text">BUILDING.</span>
              </h2>

              <div className="about-copy">
                <span className="eyebrow">WHO AM I?</span>

                <p className="about-lead">
                  I'm Sakshi Singh, a B.Tech student at Government
                  Engineering College, Jamui.
                </p>

                <p>
                  I'm interested in web development and technology.
                  I enjoy exploring new ideas, learning through practice
                  and working on projects that address everyday problems.
                </p>

                <p>
                  I'm still growing as a developer, and every project
                  gives me another opportunity to learn something new.
                </p>

                <div className="education-card">
                  <GraduationCap size={23} />

                  <div>
                    <strong>B.Tech Student</strong>
                    <span>Government Engineering College, Jamui</span>
                  </div>

                  <span className="education-year">2026</span>
                </div>
              </div>
            </div>
          </section>

          <section className="skills-section section-pad" id="skills">
            <div className="section-label">
              <span>02 / MY TOOLBOX</span>
              <span>SKILLS & TECHNOLOGIES</span>
            </div>

            <div className="skills-heading">
              <h2>
                TOOLS I'M <span className="lime-text">EXPLORING.</span>
              </h2>

              <p>
                My current learning journey, represented honestly.
                Always learning, always improving.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill.name}>
                  <span className="skill-number">
                    0{index + 1}
                  </span>

                  <Code2 size={21} className="skill-icon" />

                  <h3>{skill.name}</h3>

                  <span className="skill-level">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="projects-section section-pad" id="projects">
            <div className="section-label">
              <span>03 / SELECTED WORK</span>
              <span>IDEAS I'VE WORKED ON</span>
            </div>

            <div className="projects-heading">
              <h2>
                MADE WITH <span className="lime-text">PURPOSE.</span>
              </h2>

              <p>
                Some ideas, some experiments and a lot of learning.
              </p>
            </div>

            <div className="projects-list">
              {projects.map((project) => (
                <article
                  className={`project-card ${project.className}`}
                  key={project.number}
                >
                  <div className="project-visual">
                    <span className="project-index">
                      {project.number}
                    </span>

                    <Layers3 size={76} strokeWidth={1} />

                    <span className="project-visual-caption">
                      SELECTED PROJECT
                    </span>
                  </div>

                  <div className="project-info">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span className="project-status">
                        {project.status}
                      </span>
                    </div>

                    <h3>{project.name}</h3>

                    <p>{project.description}</p>

                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          LIVE PROJECT <ExternalLink size={15} />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          SOURCE CODE <Code2 size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="contact-section section-pad" id="contact">
            <div className="section-label">
              <span>04 / GET IN TOUCH</span>
              <span>HAVE AN IDEA?</span>
            </div>

            <div className="contact-content">
              <span className="eyebrow">LET'S CONNECT</span>

              <h2>
                LET'S MAKE
                <br />
                <span className="lime-text">SOMETHING</span>
                <br />
                MEANINGFUL.
              </h2>

              <p>
                Interested in connecting, sharing ideas or discussing
                technology? Find me on these platforms.
              </p>

              <div className="social-links">
                <a
                  href="https://github.com/sak076"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code2 /> GITHUB <ArrowUpRight size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/sakshi-singh-6084ba319/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink /> LINKEDIN <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <a href="#home" className="brand">
            S<span>.</span>S
          </a>

          <span>© 2026 SAKSHI SINGH. BUILT WITH CURIOSITY.</span>

          <a href="#home">BACK TO TOP ↑</a>
        </footer>
      </div>
    </>
  )
}

export default App
