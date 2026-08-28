import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Routes, Route, Link } from 'react-router-dom';
import './styles.css';

const projects = [
  { title: 'Luma Finance', type: 'Fintech dashboard', year: '2026', description: 'A focused analytics dashboard that turns complex financial data into clear, actionable insights.', tags: ['React', 'Charts', 'UX'], accent: 'violet' },
  { title: 'Northstar Studio', type: 'Creative platform', year: '2025', description: 'A responsive portfolio platform for a creative studio, designed around storytelling and motion.', tags: ['React', 'CSS', 'Motion'], accent: 'cyan' },
  { title: 'Field Notes', type: 'Productivity app', year: '2025', description: 'A calm note-taking experience with lightweight organization and a distraction-free editor.', tags: ['JavaScript', 'UI', 'Product'], accent: 'amber' },
  { title: 'Atlas Commerce', type: 'E-commerce concept', year: '2024', description: 'A conversion-minded storefront concept balancing editorial visuals with fast product discovery.', tags: ['Web', 'Design', 'A11y'], accent: 'rose' }
];

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="site-shell">
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}><span className="brand-mark">AM</span><span>Alex Morgan</span></Link>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span></span><span></span></button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {['/', '/projects', '/about', '/contact'].map((path) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{path === '/' ? 'Home' : path.slice(1).replace(/^[a-z]/, c => c.toUpperCase())}</NavLink>)}
          <Link className="nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>Let’s talk <span>↗</span></Link>
        </nav>
      </div>
    </header>
    <main>{children}</main>
    <footer className="footer"><div className="container footer-grid"><div><Link to="/" className="brand"><span className="brand-mark">AM</span><span>Alex Morgan</span></Link><p className="muted footer-copy">Digital designer & developer creating thoughtful, useful experiences.</p></div><div className="footer-links"><span className="muted">Explore</span><Link to="/projects">Projects</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div><div className="footer-links"><span className="muted">Elsewhere</span><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div><div className="container footer-bottom"><span>© 2026 Alex Morgan</span><span>Built with React + Vite</span></div></footer>
  </div>;
}

function SectionTitle({ eyebrow, title, text }) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div> }

function Home() { return <>
  <section className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow">Independent designer & developer</span><h1>I build digital experiences with <em>clarity</em> and character.</h1><p className="hero-lede">I’m Alex — a multidisciplinary creative focused on building purposeful websites and products that feel as good as they work.</p><div className="hero-actions"><Link className="button primary" to="/projects">View selected work <span>↗</span></Link><Link className="text-link" to="/about">More about me <span>→</span></Link></div></div><div className="hero-card"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="card-note"><span>Currently</span><strong>Available for select projects</strong><small>Based in Karachi · Working worldwide</small></div><div className="grid-lines"></div></div></div></section>
  <section className="section"><div className="container"><SectionTitle eyebrow="Selected work" title="A few things I’ve made." text="A small selection of recent digital work across product, brand, and web."/><div className="project-grid">{projects.slice(0,3).map((p,i)=><ProjectCard project={p} key={p.title} index={i}/>)}</div><div className="center"><Link className="button secondary" to="/projects">See all projects →</Link></div></div></section>
  <section className="statement"><div className="container statement-inner"><span className="eyebrow">Approach</span><p>Good design should make the complex feel <strong>simple</strong>, the ordinary feel <strong>considered</strong>, and every interaction feel <strong>intentional</strong>.</p></div></section>
</> }

function ProjectCard({ project, index }) { return <article className={`project-card ${project.accent}`}><div className="project-visual"><span className="project-index">0{index + 1}</span><div className="visual-shape"></div><span className="visual-label">{project.type}</span></div><div className="project-meta"><div><h3>{project.title}</h3><p>{project.description}</p></div><span className="year">{project.year}</span></div><div className="tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div></article> }

function Projects() { return <section className="page-section"><div className="container"><SectionTitle eyebrow="Projects" title="Selected work, built with intent." text="Each project starts with a problem and ends with a simpler, more useful experience."/><div className="project-grid projects-page">{projects.map((p,i)=><ProjectCard project={p} key={p.title} index={i}/>)}</div></div></section> }

function About() { return <section className="page-section"><div className="container about-grid"><div><SectionTitle eyebrow="About" title="Curious by nature. Precise by practice."/><p className="about-lede">I’m a designer and front-end developer who enjoys the space between visual systems and working interfaces. I care about the details, but always in service of the bigger picture.</p><p>Over the years, I’ve worked across brand sites, product interfaces, and experimental digital experiences. My process is collaborative, iterative, and grounded in making things people can actually use.</p><Link className="button secondary" to="/contact">Start a conversation →</Link></div><div className="about-panel"><div className="portrait-placeholder"><span>AM</span></div><div className="facts"><div><span>Focus</span><strong>Product · Web · Brand</strong></div><div><span>Tools</span><strong>React · Figma · CSS</strong></div><div><span>Values</span><strong>Clarity · Craft · Curiosity</strong></div></div></div></div></section> }

function Contact() { const [form,setForm]=useState({name:'',email:'',message:''}); const [errors,setErrors]=useState({}); const [sent,setSent]=useState(false); const validate=()=>{const e={}; if(!form.name.trim())e.name='Please enter your name.'; if(!/^\S+@\S+\.\S+$/.test(form.email))e.email='Please enter a valid email.'; if(form.message.trim().length<10)e.message='Please share a little more (10+ characters).'; return e}; const submit=(ev)=>{ev.preventDefault();const e=validate();setErrors(e);if(!Object.keys(e).length){setSent(true);setForm({name:'',email:'',message:''})}}; return <section className="page-section"><div className="container contact-grid"><div><SectionTitle eyebrow="Contact" title="Have a project in mind? Let’s make it real." text="Tell me a little about what you’re building, what you need, and where you are in the process."/><div className="contact-details"><div><span className="muted">Email</span><a href="mailto:hello@alexmorgan.dev">hello@alexmorgan.dev</a></div><div><span className="muted">Response time</span><strong>Usually within 1–2 days</strong></div></div></div><div className="form-card">{sent ? <div className="success"><span>✓</span><h3>Message ready to send.</h3><p>Thanks — the form passed validation. In a production app, this is where you would connect your preferred backend or email service.</p><button className="button secondary" onClick={()=>setSent(false)}>Send another</button></div> : <form onSubmit={submit} noValidate><label>Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" aria-invalid={!!errors.name}/>{errors.name&&<small>{errors.name}</small>}</label><label>Email<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" aria-invalid={!!errors.email}/>{errors.email&&<small>{errors.email}</small>}</label><label>Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me about your project..." rows="6" aria-invalid={!!errors.message}></textarea>{errors.message&&<small>{errors.message}</small>}</label><button className="button primary" type="submit">Send message <span>↗</span></button></form>}</div></div></section> }

function App(){return <Layout><Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/></Routes></Layout>}

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
