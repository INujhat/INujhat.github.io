import React from 'react';
export function Header() {
  return (
    <header>
    <a className="brand" href="#top">Nujhat</a>
    <nav aria-label="Main navigation">
    <a href="#about">About</a>
    <a href="#work">Projects</a>
    <a href="#stack">Skills</a>
    <a href="#experience">Experience</a>
    <a href="#education">Education</a>
    <a href="#contact">Contact</a>
    <a href="./resume.pdf">Resume </a>
    <details className="compact"><summary>Menu</summary><div>
    <a href="#about">About</a>
    <a href="#work">Projects</a>
    <a href="#stack">Skills</a>
    <a href="#experience">Experience</a>
    <a href="#education">Education</a>
    <a href="#contact">Contact</a>
    </div></details></nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero centered-hero">
    <div className="hero-main">
    <h1>Nujhat Alam Mredula</h1>
    <h2>AI · Backend Engineering · Software Systems</h2>
    
    <div className="actions">
    <a className="primary" href="#work">View projects </a>
    <a className="secondary" href="./resume.pdf">Resume </a>
    <a className="secondary" href="#contact">Contact </a>
    </div>
    <div className="hero-location">Chicago, IL <span>·</span> Open to Chicago &amp; Germany, including hybrid roles</div>
    <div className="social">
    <a href="https://github.com/INujhat">GitHub </a>
    <a href="https://www.linkedin.com/in/nujhatmredula/">LinkedIn </a>
    </div></div><div className="highlights"><div className="highlight"><strong>350+</strong><span>Students trained in robotics and programming</span></div><div className="highlight"><strong>Top 5</strong><span>Grainger Computing Innovation Prize finalist</span></div></div></section>
  );
}

export function About() {
  return (
    <section id="about" className="about-section"><div className="about-layout"><div><h2>Hey, I’m Nujhat.</h2><p>I like taking things apart to understand how they work, then turning what I learn into something useful. That’s what drew me to AI, backend engineering and cloud infrastructure.</p><p>Lately, I’ve been just as curious about what happens beneath the software — processors, microcontrollers and the electronics inside everyday gadgets. I’d love to build more things that bring code into the physical world.</p><p>When I’m not coding, you’ll probably find me watching <em>The Big Bang Theory</em> or <em>Stranger Things</em>, or reading Jane Austen.</p></div></div></section>
  );
}

export function Skills() {
  return (
    <section id="stack"><h2>Tools &amp; skills</h2><div className="tool-logo-grid"><div className="tool-logo"><img src="https://cdn.simpleicons.org/python" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>Python</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/react" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>React</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/typescript" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>TypeScript</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/javascript" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>JavaScript</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/openjdk" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>Java</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/fastapi" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>FastAPI</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/postgresql" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>PostgreSQL</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/mongodb" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>MongoDB</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/pytorch" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>PyTorch</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/docker" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>Docker</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/git" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>Git</span></div><div className="tool-logo"><img src="https://cdn.simpleicons.org/github" alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>GitHub</span></div></div><div className="skills stack-grid"><article className="skill"><h3>Frontend</h3><p>React.js, TypeScript</p></article><article className="skill"><h3>Backend</h3><p>Python, Java, FastAPI, PostgreSQL, MongoDB</p></article><article className="skill"><h3>AI &amp; ML</h3><p>PyTorch, Computer Vision, RAG</p></article><article className="skill"><h3>Tools</h3><p>Git, Docker, GitHub Actions</p></article></div></section>
  );
}

export function Experience() {
  return (
    <section id="experience">
    <h2>Experience</h2>
    <article className="timeline">
    <div className="date">Oct 2025 – May 2026</div>
    <div>
    <h3>Advancement Ambassador</h3>
    <div className="org">Illinois Institute of Technology</div>
    <p>Managed alumni outreach and donor engagement records; contributed to team campaigns raising $20,000+ in four months.</p>
    </div>
    </article>
<article className="timeline">
    <div className="date">Aug 2025 – May 2026</div>
    <div>
    <h3>IBM Z Student Ambassador</h3>
    <div className="org">IBM</div>
    <p>Explored IBM Z mainframe systems through IBM Z Xplore; introduced 20+ students to enterprise computing.</p>
    </div>
    </article>
<article className="timeline">
    <div className="date">Jan 2024 – May 2026</div>
    <div>
    <h3>Robotics &amp; Programming Instructor</h3>
    <div className="org">NEXPLORE Enrichment</div>
    <p>Trained 350+ K–12 students in programming, robotics and drone development; led 20+ Build-a-Bot activities.</p>
    </div>
    </article>
<article className="timeline">
    <div className="date">Feb 2023 – Aug 2025</div>
    <div>
    <h3>Co-Founder &amp; Vice President</h3>
    <div className="org">ICON Chapter</div>
    <p>Interviewed 180+ students about EdTech needs, coordinated 6+ consultants and expanded engagement to 100+ students.</p>
    </div>
    </article>
<article className="timeline">
    <div className="date">May – Jul 2025</div>
    <div>
    <h3>Makerspace Intern</h3>
    <div className="org">Griffin Museum of Science and Industry</div>
    <p>Guided Python/Raspberry Pi security-system prototypes and hardware/software debugging; demonstrated 3D printing and vinyl cutting.</p>
    </div>
    </article>
<article className="timeline">
    <div className="date">Jun – Aug 2024</div>
    <div>
    <h3>Web Developer / Development Intern</h3>
    <div className="org">Kigumi Group</div>
    <p>Published and QA-reviewed four digital-safety modules reaching 500+ students.</p>
    </div>
    </article></section>
  );
}

export function Education() {
  return (
    <section id="education">
    <h2>Education</h2>
    <h3>Illinois Institute of Technology</h3>
    <p>B.S. Computer Science · Minor in Business</p>
    <p>Dean’s List (Fall 2025)</p>
    <h3>Relevant coursework</h3>
    <div className="course-grid">
    <div>Data Structures &amp; Algorithms</div>
    <div>Operating Systems</div>
    <div>Software Engineering</div>
    <div>Object-Oriented Programming</div>
    <div>Discrete Structures</div>
    <div>Computers and Society</div>
    <div>Introduction to Algorithms</div>
    <div>Database Systems</div>
    <div>Systems Programming</div>
    </div>
    <h3>Credentials</h3>
    <p>IBM SkillsBuild — Retrieval-Augmented Generation (RAG)</p>
    <div className="actions">
    <a className="primary" href="./resume.pdf">Full resume </a>
    <a className="secondary" href="https://www.linkedin.com/in/nujhatmredula/">Connect on LinkedIn </a>
    </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section">
    <h2>Contact me</h2>
    <p className="intro">Based in Chicago, IL. Open to opportunities in Chicago and Germany, including hybrid roles.</p>
    <div className="contact-grid">
    <a className="contact-card" href="mailto:alamnujhat9@gmail.com">
    <div>
    <span className="eyebrow">EMAIL</span>
    <strong>alamnujhat9@gmail.com</strong>
    </div>
    </a>
    <a className="contact-card" href="https://www.linkedin.com/in/nujhatmredula/" target="_blank" rel="noopener">
    <div>
    <span className="eyebrow">LINKEDIN</span>
    <strong>nujhatmredula</strong>
    </div>
    </a>
    <a className="contact-card" href="https://github.com/INujhat" target="_blank" rel="noopener">
    <div>
    <span className="eyebrow">GITHUB</span>
    <strong>INujhat</strong>
    </div>
    </a>
    </div>
    <div className="actions">
    <a className="primary" href="mailto:alamnujhat9@gmail.com">Contact me </a>
    <a className="secondary" href="./resume.pdf">View resume </a>
    </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
    <span>Nujhat Alam Mredula</span>
    <span> <a href="https://github.com/INujhat">GitHub </a>
    </span>
    </footer>
  );
}
