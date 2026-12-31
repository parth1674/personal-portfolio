import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check,
  Code2, Download, FolderKanban, Github, GraduationCap, Home, Layers3, Linkedin, Mail,
  Menu, Moon, Palette, Search, Sun, UserRound, X,
} from 'lucide-react';
import {
  BrandMark, OrbitVisual, ProjectCard, ProjectDialog, EMAIL, GITHUB, LINKEDIN,
  credentials, filters, projects, skillGroups,
} from './PortfolioElements.jsx';

const pages = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About Me', icon: UserRound },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'toolkit', label: 'Toolkit', icon: Layers3 },
  { id: 'credentials', label: 'Credentials', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const accents = [
  { id: 'lime', label: 'Lime', color: '#baff67' },
  { id: 'aqua', label: 'Aqua', color: '#65e2d1' },
  { id: 'violet', label: 'Violet', color: '#bfabff' },
  { id: 'coral', label: 'Coral', color: '#ff9c83' },
];

function readPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem('parth-portfolio-theme') || '{}');
    return { mode: stored.mode === 'light' ? 'light' : 'dark', accent: accents.some((item) => item.id === stored.accent) ? stored.accent : 'lime' };
  } catch {
    return { mode: 'dark', accent: 'lime' };
  }
}

function ThemeControls({ preferences, setPreferences }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => { if (!root.current?.contains(event.target)) setOpen(false); };
    const escape = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  const light = preferences.mode === 'light';
  return (
    <div className="theme-controls" ref={root}>
      <button className="theme-mode" onClick={() => setPreferences((value) => ({ ...value, mode: light ? 'dark' : 'light' }))} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>
        {light ? <Moon size={16} /> : <Sun size={16} />} <span>{light ? 'Dark mode' : 'Light mode'}</span>
      </button>
      <button className="theme-palette" aria-label="Choose accent theme" aria-expanded={open} aria-controls="accent-options" onClick={() => setOpen(!open)}><Palette size={17} /></button>
      {open && <div className="accent-popover" id="accent-options" role="group" aria-label="Accent theme">
        <span className="eyebrow">ACCENT COLOR</span>
        <div className="accent-options">{accents.map((accent) => <button key={accent.id} style={{ '--swatch': accent.color }} className={preferences.accent === accent.id ? 'selected' : ''} aria-label={accent.label} aria-pressed={preferences.accent === accent.id} onClick={() => { setPreferences((value) => ({ ...value, accent: accent.id })); setOpen(false); }} />)}</div>
      </div>}
    </div>
  );
}

function routeFromHash() {
  const hash = window.location.hash.slice(1).toLowerCase();
  if (hash === 'work') return 'projects';
  if (hash === 'top' || !hash) return 'home';
  return pages.some((page) => page.id === hash) ? hash : 'home';
}

function PageHeading({ number, label, title, accent, children }) {
  return (
    <div className="page-heading section-shell reveal is-visible">
      <div className="eyebrow"><span className="section-number">{number}</span> / {label}</div>
      <div className="page-heading-row">
        <h1>{title}<br /><span>{accent}</span></h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

function PageEnd({ page }) {
  const index = pages.findIndex((item) => item.id === page);
  const next = pages[(index + 1) % pages.length];
  return (
    <footer className="page-end section-shell">
      <div className="page-end-line">
        <div><span className="eyebrow">{String(index + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}</span><span className="page-end-name">Parth Verma</span></div>
        <a className="next-page" href={`#${next.id}`}><span><small>{page === 'contact' ? 'RETURN TO' : 'NEXT PAGE'}</small>{next.label}</span><ArrowRight size={20} /></a>
      </div>
      <div className="page-end-caption"><span>APPLICATION DEVELOPER / INDIA</span><span>© 2026 PARTH VERMA</span></div>
    </footer>
  );
}

function HomeView({ onOpenProject }) {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="hero-eyebrow reveal is-visible"><span className="status-led" /> PARTH VERMA <span className="eyebrow-divider">/</span> APPLICATION DEVELOPER</div>
          <h1 className="hero-title reveal is-visible">Good systems<br />make the hard<br /><span>parts feel <i>easy.</i></span></h1>
          <p className="hero-intro reveal is-visible">I’m Parth Verma. I build web applications and data tools that turn complicated workflows into something people can actually use.</p>
          <div className="hero-actions reveal is-visible"><a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a><a className="text-link" href="#about">A little more about me <ArrowUpRight size={16} /></a></div>
          <div className="hero-footnote reveal is-visible"><span>PYTHON <i>·</i> WEB <i>·</i> DATA <i>·</i> APPLIED AI</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
        </div>
        <div className="hero-visual reveal is-visible"><OrbitVisual /><div className="hero-card hero-card-top"><span className="hero-card-label">CURRENTLY</span><span className="hero-card-value">Building at <b>Sunanda Renewables</b></span><span className="hero-card-arrow"><ArrowUpRight size={15} /></span></div><div className="hero-card hero-card-bottom"><span className="mini-check"><Check size={13} /></span><span><b>Curiosity → working software</b><small>My favourite kind of progress</small></span></div></div>
        <div className="hero-side-index">PORTFOLIO / 2026</div>
      </section>
      <div className="ticker" aria-label="Python, web development, data, applied AI"><div className="ticker-track" aria-hidden="true">{Array.from({ length: 2 }, (_, copy) => <div className="ticker-group" key={copy}><span>PYTHON</span><b>✳</b><span>WEB DEVELOPMENT</span><b>✳</b><span>DATA</span><b>✳</b><span>APPLIED AI</span><b>✳</b><span>SOFTWARE THAT WORKS</span><b>✳</b></div>)}</div></div>
      <section className="work-section home-highlights section-shell">
        <div className="section-heading reveal"><div><span className="eyebrow"><span className="section-number">01</span> / FEATURED PROJECTS</span><h2>Two recent builds.<br /><span>More to explore.</span></h2></div><p>Explore the work behind my approach to application development, data, and AI.</p></div>
        <div className="projects-grid">{projects.slice(0, 2).map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={onOpenProject} />)}</div>
        <div className="work-foot reveal"><span>VIEW THE COMPLETE PROJECT COLLECTION</span><a href="#projects">All projects <ArrowUpRight size={15} /></a></div>
      </section>
      <PageEnd page="home" />
    </>
  );
}

function AboutView() {
  return (
    <>
      <PageHeading number="02" label="ABOUT ME" title="Curious by default." accent="Careful by design.">My background in application development, data, and the work that makes software dependable.</PageHeading>
      <section className="about-section page-section section-shell">
        <div className="about-content">
          <div className="about-story reveal"><span className="quote-mark">“</span><p className="about-lede">I like the moment when a messy problem starts to make sense.</p><p>My work sits between application development, data, and the details that make software dependable. I enjoy tracing a bug to its real cause, shaping a workflow that feels clear, and learning whatever the problem asks me to learn.</p><p>At Sunanda Renewables Energies, I build and maintain web application features with Python, work on backend logic and data processing, and collaborate with the team in Agile sprints.</p><div className="signature">Parth Verma <span>Software Developer</span></div><a className="button button-secondary cv-download" href={`${import.meta.env.BASE_URL}Parth-Verma-CV.pdf`} download="Parth-Verma-CV.pdf"><Download size={16} /> Download my CV</a></div>
          <div className="timeline reveal" aria-label="Experience and education timeline">
            <div className="timeline-item current"><div className="timeline-marker"><BriefcaseBusiness size={16} /></div><div className="timeline-content"><div className="timeline-top"><span>PROFESSIONAL EXPERIENCE</span><span>AUG 2025 — PRESENT</span></div><h3>Software Developer</h3><p>Sunanda Renewables Energies Pvt. Ltd.</p><ul><li>Building and maintaining application features with Python</li><li>Working on backend logic, data processing, debugging, and stability</li><li>Collaborating with the team using Git and Agile sprints</li></ul></div></div>
            <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={16} /></div><div className="timeline-content"><div className="timeline-top"><span>EDUCATION</span><span>2020 — 2024</span></div><h3>B.Tech, Computer Science &amp; Engineering</h3><p>Data Science · Gyan Ganga Institute of Technology and Sciences, Jabalpur</p><div className="timeline-badge">CGPA 7.83</div></div></div>
            <div className="timeline-item"><div className="timeline-marker"><Code2 size={16} /></div><div className="timeline-content"><div className="timeline-top"><span>TRAINING</span><span>SEP 2024 — FEB 2025</span></div><h3>Full Stack Python Development</h3><p>Naresh i Technologies, Hyderabad</p><ul><li>Practised Python, Django, HTML, CSS, MySQL, and MongoDB</li><li>Used NumPy, Pandas, Matplotlib, Git, and debugging tools</li></ul></div></div>
          </div>
        </div>
        <div className="credentials reveal"><span className="eyebrow">CERTIFICATIONS</span><div>{credentials.slice(0, 3).map((item) => <a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.title} <ArrowUpRight size={13} /></a>)}</div><a className="credentials-all" href="#credentials">View all credentials <ArrowRight size={15} /></a></div>
      </section>
      <PageEnd page="about" />
    </>
  );
}

function ProjectsView({ onOpenProject }) {
  const [filter, setFilter] = useState('All work');
  const visible = filter === 'All work' ? projects : projects.filter((project) => project.category === filter);
  return (
    <>
      <PageHeading number="03" label="PROJECTS" title="Built for a reason." accent="Made to be used.">A collection of applications, data tools, and AI systems. Select a project to explore its stack and details.</PageHeading>
      <section className="work-section page-section section-shell">
        <div className="work-toolbar reveal"><span className="work-count">{String(visible.length).padStart(2, '0')} PROJECTS IN VIEW</span><div className="filter-list" role="group" aria-label="Filter projects">{filters.map((item) => <button className={`filter-chip ${filter === item ? 'active' : ''}`} key={item} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}</div></div>
        <div className="projects-grid">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={onOpenProject} />)}</div>
        <div className="work-foot reveal"><span>MORE BUILDS AND CODE</span><a href={GITHUB} target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={15} /></a></div>
      </section>
      <PageEnd page="projects" />
    </>
  );
}

const practices = [
  { title: 'Understand the problem', text: 'Trace the workflow and reproduce issues before changing the application.', icon: Search },
  { title: 'Build the feature', text: 'Connect the interface, backend logic, and data around the people using it.', icon: Code2 },
  { title: 'Check and refine', text: 'Debug edge cases, review changes in Git, and improve reliability with the team.', icon: Check },
];

function ToolkitView() {
  return (
    <>
      <PageHeading number="04" label="TOOLKIT" title="Useful tools." accent="Thoughtful choices.">The languages, frameworks, and practices I use across application development and data projects.</PageHeading>
      <section className="toolkit-section page-section section-shell">
        <div className="skill-groups">{skillGroups.map(({ title, icon: Icon, items }, index) => <div className="skill-group reveal" key={title}><div className="skill-group-head"><span className="skill-icon"><Icon size={19} /></span><div><span className="skill-group-number">0{index + 1}</span><h2>{title}</h2></div></div><div className="skill-meters">{items.map(([name, level]) => <div className="skill-meter" key={name}><div><span>{name}</span><b>{level}%</b></div><div className="meter-track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={level}><i style={{ '--level': `${level}%` }} /></div></div>)}</div></div>)}</div>
        <p className="skill-caption">Self-assessed familiarity levels. Percentages are approximate.</p>
        <div className="practice-heading reveal"><span className="eyebrow">HOW I WORK</span><h2>From the first question<br /><span>to a reliable result.</span></h2></div>
        <div className="practice-grid">{practices.map(({ title, text, icon: Icon }, index) => <div className="practice-card reveal" key={title}><div><span className="skill-icon"><Icon size={18} /></span><span className="skill-group-number">0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></div>)}</div>
        <div className="toolkit-note reveal"><span className="note-symbol">✳</span><p>One steady habit: understand the system before trying to outsmart it.</p><span>DEBUGGING / 001</span></div>
      </section>
      <PageEnd page="toolkit" />
    </>
  );
}

function CredentialsView() {
  return (
    <>
      <PageHeading number="05" label="CREDENTIALS" title="Learning in practice." accent="Credentials to verify.">Explore my badges and course certificates through their original verification links.</PageHeading>
      <section className="credential-page page-section section-shell">
        <div className="credential-grid">{credentials.map((item, index) => <a className="credential-card reveal" key={item.href} href={item.href} target="_blank" rel="noreferrer">
          <div className="credential-card-top"><span className={`credential-emblem ${item.type === 'Badge' ? 'badge-emblem' : ''} ${item.image ? 'official-badge' : ''}`}>{item.image ? <img src={`${import.meta.env.BASE_URL}${item.image}`} alt="" /> : item.type === 'Badge' ? <Award size={24} /> : <GraduationCap size={24} />}</span><span className="credential-index">0{index + 1} / {item.type.toUpperCase()}</span><ArrowUpRight size={17} /></div>
          <h2>{item.title}</h2><p>{item.issuer}{item.note && ` · ${item.note}`}</p><span className="credential-verify">View {item.type.toLowerCase()} <ArrowUpRight size={14} /></span>
        </a>)}</div>
      </section>
      <PageEnd page="credentials" />
    </>
  );
}

function ContactView() {
  const [copied, setCopied] = useState(false);
  const [submission, setSubmission] = useState({ state: 'idle', message: '' });
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  const sendMessage = async (event) => {
    event.preventDefault();
    if (submission.state === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = String(data.get('subject') || '').trim() || `Portfolio enquiry from ${name}`;
    if (!accessKey) {
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ''}\n\n${message}`);
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;
      setSubmission({ state: 'draft', message: 'Email draft requested. Please send it from your email app.' });
      return;
    }
    setSubmission({ state: 'sending', message: 'Sending your message…' });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, name, email, subject, message, ...(phone ? { phone } : {}), ...(data.has('botcheck') ? { botcheck: true } : {}) }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Submission failed');
      form.reset();
      setSubmission({ state: 'success', message: 'Message sent successfully. Thank you for reaching out!' });
    } catch {
      setSubmission({ state: 'error', message: 'Your message could not be sent. Please try again or email me directly.' });
    } finally {
      window.clearTimeout(timeout);
    }
  };
  return (
    <>
      <section className="contact-section contact-page section-shell">
        <div className="contact-top reveal is-visible"><span className="eyebrow"><span className="section-number">06</span> / CONTACT</span><span className="contact-index">GOOD WORK STARTS WITH A GOOD QUESTION.</span></div>
        <div className="contact-main reveal is-visible"><h1>Have a tricky<br />problem? <span>Let’s talk.</span></h1><p>Tell me what you’re working on. I’d love to hear about the problem, the people it affects, and what a better solution might look like.</p><div className="contact-actions"><a className="button button-primary button-large" href={`mailto:${EMAIL}`}>Start a conversation <ArrowUpRight size={18} /></a><button className="copy-email" onClick={copyEmail} aria-label="Copy email address to clipboard">{copied ? <Check size={16} /> : <Mail size={16} />} {copied ? 'Copied to clipboard' : EMAIL}</button></div></div>
        <div className="contact-form-panel reveal">
          <div className="contact-form-intro"><span className="eyebrow">MESSAGE FORM</span><h2>Send a note.</h2><p>{accessKey ? 'Send a message directly from this form. Your details are processed by Web3Forms and delivered to my inbox.' : 'Fill in the details to open a draft in your email app. Review it and press send there.'}</p></div>
          <form className="contact-form" onSubmit={sendMessage} onChange={() => { if (submission.state !== 'sending') setSubmission({ state: 'idle', message: '' }); }}>
            <div className="contact-form-row">
              <label>Your name<input name="name" autoComplete="name" placeholder="Name" required maxLength={80} /></label>
              <label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
            </div>
            <div className="contact-form-row">
              <label>Subject<input name="subject" placeholder="What is this about?" required maxLength={120} /></label>
              <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" maxLength={40} /></label>
            </div>
            <label>Message<textarea name="message" rows={5} placeholder="Tell me about your project or question…" required maxLength={1500} /></label>
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="form-honeypot" aria-hidden="true" />
            <div className="contact-form-actions"><button className="button button-primary" type="submit" disabled={submission.state === 'sending'}>{submission.state === 'sending' ? 'Sending…' : accessKey ? 'Send message' : 'Open email draft'} <ArrowUpRight size={16} /></button><span role="status" aria-live="polite" className={`form-status ${submission.state}`}>{submission.message || (accessKey ? 'Delivered through Web3Forms.' : 'Your email app handles sending.')}</span></div>
          </form>
        </div>
        <div className="contact-links reveal">
          <a href={`mailto:${EMAIL}`}><span className="skill-icon"><Mail size={19} /></span><span><b>Email</b><small>Start a conversation</small></span><ArrowUpRight size={17} /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><span className="skill-icon"><Linkedin size={19} /></span><span><b>LinkedIn</b><small>Connect with me</small></span><ArrowUpRight size={17} /></a>
          <a href={GITHUB} target="_blank" rel="noreferrer"><span className="skill-icon"><Github size={19} /></span><span><b>GitHub</b><small>Explore my code</small></span><ArrowUpRight size={17} /></a>
        </div>
      </section>
      <PageEnd page="contact" />
    </>
  );
}

function PageContent({ page, onOpenProject }) {
  if (page === 'about') return <AboutView />;
  if (page === 'projects') return <ProjectsView onOpenProject={onOpenProject} />;
  if (page === 'toolkit') return <ToolkitView />;
  if (page === 'credentials') return <CredentialsView />;
  if (page === 'contact') return <ContactView />;
  return <HomeView onOpenProject={onOpenProject} />;
}

function App() {
  const [navigation, setNavigation] = useState(() => ({ page: routeFromHash(), key: 0, previous: null, direction: 'forward' }));
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [preferences, setPreferences] = useState(readPreferences);
  const panelRef = useRef(null);
  const progressRef = useRef(null);
  const closeProject = useCallback(() => setActiveProject(null), []);

  useLayoutEffect(() => {
    document.documentElement.dataset.mode = preferences.mode;
    document.documentElement.dataset.accent = preferences.accent;
    try { localStorage.setItem('parth-portfolio-theme', JSON.stringify(preferences)); } catch { /* Storage may be unavailable. */ }
  }, [preferences]);

  useEffect(() => {
    const handleRoute = () => {
      const page = routeFromHash();
      setMenuOpen(false);
      setActiveProject(null);
      setNavigation((current) => {
        if (current.page === page) return current;
        const from = pages.findIndex((item) => item.id === current.page);
        const to = pages.findIndex((item) => item.id === page);
        return {
          page,
          key: current.key + 1,
          previous: { page: current.page, key: current.key },
          direction: to > from ? 'forward' : 'backward',
        };
      });
    };
    const handleEscape = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    const updatePointer = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };
    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('keydown', handleEscape);
    window.addEventListener('pointermove', updatePointer, { passive: true });
    return () => {
      window.removeEventListener('hashchange', handleRoute);
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('pointermove', updatePointer);
    };
  }, []);

  useEffect(() => {
    if (!navigation.previous) return undefined;
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 620;
    const timer = window.setTimeout(() => setNavigation((current) => current.key === navigation.key ? { ...current, previous: null } : current), duration);
    return () => window.clearTimeout(timer);
  }, [navigation.key, navigation.previous]);

  useLayoutEffect(() => {
    if (progressRef.current) progressRef.current.style.transform = 'scaleX(0)';
    if (navigation.key > 0) panelRef.current?.focus({ preventScroll: true });
    const label = pages.find((page) => page.id === navigation.page)?.label;
    document.title = `${label} | Parth Verma — Application Developer`;
  }, [navigation.key, navigation.page]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;
    const elements = panel.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { root: panel, rootMargin: '0px 0px -5% 0px', threshold: 0.05 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [navigation.key]);

  const handleNavClick = (event, page) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    if (page === navigation.page) {
      event.preventDefault();
      panelRef.current?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  const updateProgress = (event) => {
    const panel = event.currentTarget;
    const range = panel.scrollHeight - panel.clientHeight;
    if (progressRef.current) progressRef.current.style.transform = `scaleX(${range > 0 ? panel.scrollTop / range : 0})`;
  };

  const layers = navigation.previous ? [navigation.previous, { page: navigation.page, key: navigation.key }] : [{ page: navigation.page, key: navigation.key }];

  return (
    <div className="portfolio-app">
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="pointer-glow" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Parth Verma home" onClick={(event) => handleNavClick(event, 'home')}><BrandMark /><span className="brand-caption">PARTH VERMA<br />PORTFOLIO</span></a>
        <button className="mobile-menu-button icon-button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav id="site-nav" aria-label="Portfolio pages" className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          {pages.map((page, index) => <a key={page.id} className={`${navigation.page === page.id ? 'is-active' : ''}`} href={`#${page.id}`} aria-current={navigation.page === page.id ? 'page' : undefined} onClick={(event) => handleNavClick(event, page.id)}><page.icon size={18} /><span>{page.label}</span><small>{String(index + 1).padStart(2, '0')}</small></a>)}
        </nav>
        <div className="sidebar-bottom"><span className="sidebar-status"><i /> CONNECT WITH ME</span><div><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div></div>
      </header>
      <div className="workspace-bar"><div className="workspace-breadcrumb"><span>PORTFOLIO</span><i>/</i><b>{pages.find((page) => page.id === navigation.page)?.label}</b></div><ThemeControls preferences={preferences} setPreferences={setPreferences} /></div>
      <main className={`view-stack direction-${navigation.direction}`}>
        {layers.map((layer) => {
          const active = layer.key === navigation.key;
          const motion = navigation.previous ? (active ? 'view-enter' : 'view-exit') : 'view-current';
          return <div key={layer.key} ref={active ? panelRef : null} className={`view-panel ${motion}`} tabIndex={active ? -1 : undefined} aria-label={`${pages.find((page) => page.id === layer.page)?.label} page`} aria-hidden={active ? undefined : true} inert={active ? undefined : true} onScroll={active ? updateProgress : undefined}><PageContent page={layer.page} onOpenProject={setActiveProject} /></div>;
        })}
      </main>
      {activeProject && <ProjectDialog project={activeProject} onClose={closeProject} />}
    </div>
  );
}

export default App;
