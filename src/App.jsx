import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { profile } from './data/profile'
import { mobileProjects, projects, pythonProjects } from './data/projects'

const navItems = ['Home', 'About', 'Skills', 'Education', 'Projects', 'Experience', 'Contact']
const filters = ['All', 'Web', 'Mobile', 'Python', 'Full Stack']

const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building modern, responsive and interactive web interfaces.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Responsive Web Design', 'UI/UX'],
    icon: '</>',
  },
  {
    title: 'Mobile App Development',
    description: 'Building Android applications with Java, Android Studio and local data storage.',
    tech: ['Java', 'Android Studio', 'XML', 'Android Development', 'SQLite'],
    icon: '▣',
  },
  {
    title: 'Python Development',
    description: 'Developing Python-based applications and solutions with a focus on clean logic and practical problem solving.',
    tech: ['Python', 'Python Programming', 'Object-Oriented Programming', 'Problem Solving', 'Python Application Development'],
    icon: 'PY',
  },
]

const buildCards = [
  {
    title: 'Frontend Development',
    description: 'Modern, responsive and interactive websites and web applications.',
    tech: ['React', 'JavaScript', 'HTML', 'CSS'],
    icon: '</>',
  },
  {
    title: 'Mobile App Development',
    description: 'Android applications focused on practical functionality and user-friendly interfaces.',
    tech: ['Java', 'Android Studio', 'XML', 'SQLite'],
    icon: '▣',
  },
  {
    title: 'Python Development',
    description: 'Python-based applications and solutions focused on programming logic and practical problem solving.',
    tech: ['Python'],
    icon: 'PY',
  },
]

const tools = [
  'Git',
  'GitHub',
  'VS Code',
  'SQL',
  'MySQL',
  'SQLite',
  'Firebase',
  'React',
  'Flutter',
  'Java',
  'Kotlin',
]

const educationProfile = {
  institution: 'KIET University',
  degree: 'Bachelor of Science in Computer Science',
  status: 'Final-year student',
  cgpa: '3.0',
  strengths: ['Strong grades across multiple core courses', 'Consistent academic performance', 'Practical software development focus'],
}

const experienceEntries = [
  {
    company: 'Ingenuity Production',
    role: 'Full Stack Developer Intern',
    period: 'Web Development',
    certificateImagePath: 'certificates/ingenuity-production-internship-certificate-exact.png',
    description:
      'Worked on web-based projects with a focus on full stack development, user-facing features, and practical application logic.',
    highlights: [
      'Developed and improved web application features',
      'Worked across frontend and backend-driven implementation work',
      'Focused on clean functionality and user experience',
    ],
  },
  {
    company: 'WebEra Solutions',
    role: 'Front-End Developer Intern',
    period: 'Remote',
    certificateImagePath: 'certificates/webera-solutions-internship-certificate.jpeg',
    description:
      'Contributed to front-end development tasks with emphasis on responsive interfaces and interactive web experiences.',
    highlights: [
      'Built and refined responsive frontend components',
      'Improved UI behavior and user experience',
      'Worked on modern web interface development tasks',
    ],
  },
  {
    company: 'Neuro Five',
    role: 'Front-End Developer Intern',
    period: 'Remote',
    certificateImagePath: 'certificates/neurofive-internship-certificate.png',
    description:
      'Worked on frontend-focused development tasks, improving interface quality and delivering practical web solutions.',
    highlights: [
      'Built frontend components and page improvements',
      'Focused on clear UI structure and responsiveness',
      'Contributed to web-based implementation work',
    ],
  },
  {
    company: 'DecodeLabs',
    role: 'AI Internship',
    period: 'Online / Remote',
    certificateImagePath: 'certificates/decodelabs-internship-certificate.png',
    description:
      'Completed an AI-focused internship with exposure to practical AI learning, problem solving, and application-oriented development work.',
    highlights: [
      'Worked on AI-related learning and project exposure',
      'Focused on practical application and problem solving',
      'Strengthened technical understanding through remote internship experience',
    ],
  },
]

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [certificatePreview, setCertificatePreview] = useState(null)
  const cursorRingRef = useRef(null)
  const cursorDotRef = useRef(null)
  const cvUrl = `${import.meta.env.BASE_URL}cv.pdf`
  const emailSubject = 'Project Collaboration Inquiry'
  const emailBody = 'Hello Muhammad Asad,\n\nI would like to discuss a project or development opportunity with you.\n\nBest regards,'
  const emailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

  const openCv = (event) => {
    event.preventDefault()
    const cvWindow = window.open(cvUrl, '_blank', 'noopener,noreferrer')
    if (!cvWindow) window.location.assign(cvUrl)
  }

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${event.clientX - 17}px, ${event.clientY - 17}px, 0)`
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${event.clientX - 3}px, ${event.clientY - 3}px, 0)`
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  const visibleProjects = useMemo(() => {
    const mergedProjects = [...projects, ...pythonProjects, ...mobileProjects]

    if (activeFilter === 'All') return mergedProjects
    if (activeFilter === 'Web') return projects
    if (activeFilter === 'Mobile') return mobileProjects
    if (activeFilter === 'Python') return pythonProjects
    if (activeFilter === 'Full Stack') return projects.filter((project) => project.type === 'web')

    return mergedProjects
  }, [activeFilter])

  return (
    <div className="portfolio-shell">
      <div ref={cursorRingRef} className="cursor-ring" aria-hidden="true" />
      <div ref={cursorDotRef} className="cursor-dot" aria-hidden="true" />

      <div className="video-background" aria-hidden="true">
        <video src="https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080.mp4" autoPlay muted loop playsInline />
        <div className="tech-grid" />
        <div className="tech-scanline" />
        <div className="video-overlay" />
      </div>

      <header className="topbar container">
        <div className="brand">
          <span className="brand-mark" aria-label="MA tech logo">
            <span className="brand-bracket">&lt;</span>
            <span className="brand-initials">MA</span>
            <span className="brand-bracket">/&gt;</span>
            <span className="brand-node brand-node-one" />
            <span className="brand-node brand-node-two" />
          </span>
          <span className="brand-name">Muhammad Asad</span>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section container">
          <div className="hero-copy reveal-up">
            <p className="eyebrow">Developer Portfolio</p>
            <h1>
              Hi, I&apos;m <span>{profile.name}</span>
            </h1>
            <h2>{profile.title}</h2>
            <p className="hero-description">{profile.description}</p>

            <div className="cta-row">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>
              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="cv-actions" aria-label="Curriculum vitae actions">
              <a href={cvUrl} className="cv-link" onClick={openCv}>
                View CV PDF
              </a>
              <a href={cvUrl} className="cv-link cv-link-muted" download="Muhammad-Asad-CV.pdf">
                Download CV
              </a>
            </div>

            <div className="capability-grid">
              <div className="capability-card reveal-up delay-1">
                <span className="capability-icon">{skillGroups[0].icon}</span>
                <span>Frontend Development</span>
              </div>
              <div className="capability-card reveal-up delay-2">
                <span className="capability-icon">{skillGroups[1].icon}</span>
                <span>Mobile App Development</span>
              </div>
              <div className="capability-card reveal-up delay-3">
                <span className="capability-icon">{skillGroups[2].icon}</span>
                <span>Python Development</span>
              </div>
            </div>
          </div>

          <div className="hero-visual reveal-up delay-2" aria-label="Developer visual">
            <div className="visual-orb orb-one" />
            <div className="visual-orb orb-two" />
            <div className="visual-panel panel-lg">
              <span className="panel-tag">&lt;/&gt;</span>
              <strong>Frontend</strong>
            </div>
            <div className="visual-panel panel-md">
              <span className="panel-tag">▣</span>
              <strong>Android Mobile</strong>
            </div>
            <div className="visual-panel panel-sm">
              <span className="panel-tag">PY</span>
              <strong>Python</strong>
            </div>
            <div className="code-line line-one">const build = &quot;web&quot;</div>
            <div className="code-line line-two">interface mobileApp</div>
            <div className="code-line line-three">print(&quot;python logic&quot;)</div>
          </div>
        </section>

        <section id="about" className="container section-block">
          <div className="section-heading reveal-up">
            <p className="eyebrow">About</p>
            <h3>About Me</h3>
          </div>
          <div className="about-layout">
            <div className="about-card glass-card reveal-up">
              <p>
                I am a developer focused on creating modern frontend web applications,
                responsive user interfaces, and practical software solutions across web,
                mobile, and Python development.
              </p>
              <p>
                My work includes React-based applications, Android/mobile development with
                Java and Android Studio, Python programming, and Python-based solutions that
                focus on logic, functionality, and real-world use cases. I enjoy building
                user-friendly experiences, working with local data storage, and turning
                ideas into working projects that are useful in practice.
              </p>
            </div>
            <div className="about-points glass-card reveal-up delay-1">
              <ul>
                <li>Modern frontend web applications</li>
                <li>Responsive user interfaces</li>
                <li>React-based applications</li>
                <li>Android/mobile applications</li>
                <li>Java and Android Studio</li>
                <li>Python programming</li>
                <li>Python-based applications and solutions</li>
                <li>Databases and local data storage</li>
                <li>UI/UX</li>
                <li>Real-world development projects</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="skills" className="container section-block">
          <div className="section-heading reveal-up">
            <p className="eyebrow">Skills</p>
            <h3>Core Skills</h3>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="skill-card glass-card reveal-up">
                <div className="skill-header">
                  <span className="skill-icon">{group.icon}</span>
                  <h4>{group.title}</h4>
                </div>
                <p>{group.description}</p>
                <div className="tech-list">
                  {group.tech.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="tools-card glass-card reveal-up">
            <h4>Tools & Database</h4>
            <div className="tech-list compact-list">
              {tools.map((tool) => (
                <span key={tool} className="tech-pill">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="container section-block education-section">
          <div className="section-heading reveal-up">
            <p className="eyebrow">Education</p>
            <h3>Academic Profile</h3>
          </div>

          <div className="education-layout">
            <article className="education-card education-primary glass-card reveal-up">
              <span className="education-label">Current Degree</span>
              <h4>{educationProfile.degree}</h4>
              <p className="education-institution">{educationProfile.institution}</p>
              <p className="education-status">{educationProfile.status}</p>
              <div className="education-metric">
                <span>CGPA</span>
                <strong>{educationProfile.cgpa}</strong>
              </div>
            </article>

            <article className="education-card glass-card reveal-up delay-1">
              <span className="education-label">Academic Highlights</span>
              <ul className="education-list">
                {educationProfile.strengths.map((strength) => (
                  <li key={strength}>{strength}</li>
                ))}
              </ul>
            </article>
          </div>

          <div className="education-tools glass-card reveal-up delay-2">
            <div>
              <span className="education-label">Technical Toolkit</span>
              <h4>Tools, Databases & Frameworks</h4>
            </div>
            <div className="tech-list compact-list">
              {tools.map((tool) => (
                <span key={tool} className="tech-pill">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="container section-block">
          <div className="section-heading project-header reveal-up">
            <div>
              <p className="eyebrow">Projects</p>
              <h3>Selected Work</h3>
            </div>
            <div className="filter-group" aria-label="Project filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={filter === activeFilter ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project) => (
              <article key={`${project.title}-${project.type}`} className="project-card glass-card reveal-up">
                <div className="project-image-wrap">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                        event.currentTarget.parentElement.classList.add('image-fallback')
                      }}
                    />
                  ) : (
                    <div className="project-placeholder placeholder-dark">
                      <span>{project.title}</span>
                    </div>
                  )}
                </div>

                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-type">{project.type}</span>
                    {project.categories.map((category) => (
                      <span key={category} className="project-tag">
                        {category}
                      </span>
                    ))}
                  </div>

                  <h4>{project.title}</h4>
                  <p>{project.description}</p>

                  {project.features.length > 0 && (
                    <ul className="feature-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  )}

                  {project.technologies.length > 0 && (
                    <div className="tech-list">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="project-links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                    )}
                    {project.apkUrl && (
                      <a href={project.apkUrl} download="MAD-Project.apk">
                        Download APK
                      </a>
                    )}
                    {project.reportUrl && (
                      <a href={project.reportUrl} target="_blank" rel="noreferrer">
                        View Report
                      </a>
                    )}
                    {project.reportUrl && (
                      <a href={project.reportUrl} download="MAD-Project-Report.pdf">
                        Download Report
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="container section-block">
          <div className="section-heading reveal-up">
            <p className="eyebrow">Experience</p>
            <h3>Internships & Learning</h3>
          </div>

          <div className="experience-grid">
            {experienceEntries.map((item) => (
              <article key={item.company} className="experience-card glass-card reveal-up">
                <div className="experience-header">
                  <div>
                    <span className="experience-period">{item.period}</span>
                    <h4>{item.role}</h4>
                    <p className="experience-program">{item.company}</p>
                  </div>
                </div>
                <p className="experience-description">{item.description}</p>
                <ul className="experience-list">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {item.certificateImagePath && (
                  <div className="certificate-link">
                    <button
                      type="button"
                      onClick={() => setCertificatePreview({
                        company: item.company,
                        url: `${import.meta.env.BASE_URL}${item.certificateImagePath}`,
                      })}
                    >
                      View Certificate
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="what-i-build" className="container section-block">
          <div className="section-heading reveal-up">
            <p className="eyebrow">Development focus</p>
            <h3>What I Build</h3>
          </div>
          <div className="build-grid">
            {buildCards.map((card) => (
              <article key={card.title} className="build-card glass-card reveal-up">
                <div className="build-icon">{card.icon}</div>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
                <div className="tech-list">
                  {card.tech.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="container section-block contact-block">
          <div className="section-heading reveal-up">
            <p className="eyebrow">Contact</p>
            <h3>Let&apos;s build something useful.</h3>
          </div>
          <div className="contact-card glass-card reveal-up">
            <p>
              I am available for frontend, mobile, and Python-focused development work.
            </p>
            <div className="contact-links">
              <a href={cvUrl} onClick={openCv}>
                View CV PDF
              </a>
              <a href={cvUrl} download="Muhammad-Asad-CV.pdf">
                Download CV
              </a>
              <a href={emailUrl} target="_blank" rel="noreferrer">
                Email Me
              </a>
              <a href={profile.github || '#'} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profile.linkedin || '#'} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {certificatePreview && (
        <div className="certificate-modal" role="presentation" onClick={() => setCertificatePreview(null)}>
          <div className="certificate-modal-content" role="dialog" aria-modal="true" aria-label={`${certificatePreview.company} certificate`} onClick={(event) => event.stopPropagation()}>
            <div className="certificate-modal-header">
              <h4>{certificatePreview.company} Certificate</h4>
              <button type="button" aria-label="Close certificate preview" onClick={() => setCertificatePreview(null)}>
                Close
              </button>
            </div>
            <img src={certificatePreview.url} alt={`${certificatePreview.company} certificate`} />
            <a className="certificate-open-link" href={certificatePreview.url} target="_blank" rel="noreferrer">
              Open in New Tab
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
