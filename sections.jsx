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
    <a href="./resume.html">Resume </a>
    </nav>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero centered-hero">
    <div className="hero-main">
    <h1>Nujhat Alam Mredula</h1>
    <h2>AI · Backend Engineering · Software Systems</h2>
    <p>Exploring AI, cloud infrastructure and the intersection of software and hardware.</p>
    <div className="actions">
    <a className="primary" href="#work">View projects </a>
    <a className="secondary" href="./resume.html">Resume </a>
    <a className="secondary" href="#contact">Contact </a>
    </div>
    <div className="hero-location">Chicago, IL <span>·</span> Open to Chicago &amp; Germany, including hybrid roles</div>
    <div className="social">
    <a href="https://github.com/INujhat">GitHub </a>
    <a href="https://www.linkedin.com/in/nujhatmredula/">LinkedIn </a>
    </div>
    </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about-section">
    <div className="about-layout">
    <div>
    <h2>Hey, I’m Nujhat.</h2>
    <p>I’m a Computer Science senior at Illinois Tech. I like figuring out how things work and building things from what I learn.</p>
    <p>I’m interested in AI, backend development and software systems. Lately, I’ve been working with Python, React.js, TypeScript, Java and PostgreSQL while learning more about cloud infrastructure.</p>
    <p>I’m also curious about computer hardware and gadgets, especially processors, microcontrollers and how they work with software.</p>
    <p>Outside tech, I love <em>The Big Bang Theory</em>, <em>Stranger Things</em> and Jane Austen novels.</p>
    </div>
    <div className="about-aside">
    <blockquote>“What I cannot create, I do not understand.”<cite>— Richard Feynman</cite>
    </blockquote>
    <div className="working-with">
    <div className="eyebrow">TECHNOLOGIES I’VE BEEN WORKING WITH</div>
    <div className="tags">
    <span className="tag">Python</span>
    <span className="tag">React.js</span>
    <span className="tag">TypeScript</span>
    <span className="tag">Java</span>
    <span className="tag">PostgreSQL</span>
    </div>
    </div>
    </div>
    </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="stack">
    <h2>Skills</h2>
    <p className="intro">Tools I’ve used in my projects, coursework and work experience.</p>
    <div className="skills stack-grid">
    <article className="skill">
    <h3>Programming languages</h3>
    <p>Languages used in application development, data processing, coursework and systems programming.</p>
    <div className="tags">
    <span className="tag">Python</span>
    <span className="tag">Java</span>
    <span className="tag">C++</span>
    <span className="tag">C#</span>
    <span className="tag">TypeScript</span>
    <span className="tag">JavaScript</span>
    <span className="tag">SQL</span>
    </div>
    </article>
    <article className="skill">
    <h3>AI & machine learning</h3>
    <p>Model development, evaluation, retrieval and computer vision.</p>
    <div className="tags">
    <span className="tag">PyTorch</span>
    <span className="tag">U-Net</span>
    <span className="tag">ONNX Runtime</span>
    <span className="tag">NumPy</span>
    <span className="tag">OpenAI API</span>
    <span className="tag">RAG</span>
    <span className="tag">Computer Vision</span>
    </div>
    </article>
    <article className="skill">
    <h3>Full-stack engineering</h3>
    <p>Interactive web interfaces, asynchronous data retrieval and backend services.</p>
    <div className="tags">
    <span className="tag">React</span>
    <span className="tag">FastAPI</span>
    <span className="tag">REST APIs</span>
    <span className="tag">HTML</span>
    <span className="tag">CSS</span>
    <span className="tag">Vite</span>
    </div>
    </article>
    <article className="skill">
    <h3>Data & geospatial systems</h3>
    <p>Relational and document databases, spatial data and browser persistence.</p>
    <div className="tags">
    <span className="tag">PostgreSQL</span>
    <span className="tag">MongoDB</span>
    <span className="tag">Supabase</span>
    <span className="tag">IndexedDB</span>
    <span className="tag">Rasterio</span>
    <span className="tag">MapLibre GL</span>
    <span className="tag">NASA ASF API</span>
    <span className="tag">GeoTIFF</span>
    </div>
    </article>
    <article className="skill">
    <h3>Developer infrastructure</h3>
    <p>Version control, automated testing, packaging and deployment.</p>
    <div className="tags">
    <span className="tag">Git</span>
    <span className="tag">GitHub</span>
    <span className="tag">GitHub Actions</span>
    <span className="tag">Docker</span>
    <span className="tag">Linux</span>
    <span className="tag">pytest</span>
    <span className="tag">Vercel</span>
    <span className="tag">GitHub Pages</span>
    </div>
    </article>
    <article className="skill">
    <h3>Physical & immersive computing</h3>
    <p>Prototyping, spatial interaction and enterprise computing exposure.</p>
    <div className="tags">
    <span className="tag">Raspberry Pi</span>
    <span className="tag">Unity</span>
    <span className="tag">XR Interaction Toolkit</span>
    <span className="tag">Meta Quest 3</span>
    <span className="tag">IBM Z</span>
    </div>
    </article>
    </div>
    <div className="cloud-panel">
    <div className="eyebrow">
    <i className="live">
    </i> ACTIVE LEARNING / CLOUD ENGINEERING</div>
    <h3>Learning cloud infrastructure</h3>
    <p>Building my understanding of cloud infrastructure, deployment pipelines and scalable AI services, with Avenry as a practical learning project.</p>
    <div className="skills">
    <article className="skill">
    <h3>Amazon Web Services (AWS)</h3>
    <p>Cloud foundations, compute, storage, networking and identity concepts. Continuing to explore deployment architecture and managed services.</p>
    <div className="tags">
    <span className="tag">AWS Cloud Foundations</span>
    <span className="tag">EC2 concepts</span>
    <span className="tag">S3 concepts</span>
    <span className="tag">IAM concepts</span>
    </div>
    </article>
    <article className="skill">
    <h3>Cloud &amp; MLOps learning roadmap</h3>
    <p>Exploring containerized workloads, automated satellite-data pipelines, model serving, monitoring and reproducible infrastructure. Currently exploring these concepts through hands-on projects.</p>
    <div className="tags">
    <span className="tag">Cloud architecture</span>
    <span className="tag">CI/CD</span>
    <span className="tag">ML inference</span>
    <span className="tag">Observability</span>
    <span className="tag">Infrastructure fundamentals</span>
    </div>
    </article>
    </div>
    </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience">
    <h2>Experience</h2>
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
    <p>Taught 200+ K–12 students programming, Edison robotics and drone building; led 20+ Build-a-Bot activities.</p>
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
    </article>
    <article className="timeline">
    <div className="date">Oct 2025 – May 2026</div>
    <div>
    <h3>Advancement Ambassador</h3>
    <div className="org">Illinois Institute of Technology</div>
    <p>Managed alumni outreach and donor engagement records; contributed to team campaigns raising $20,000+ in four months.</p>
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
    </section>
  );
}

export function Education() {
  return (
    <section id="education">
    <h2>Education</h2>
    <h3>Illinois Institute of Technology</h3>
    <p>B.S. Computer Science · Minor in Business · Expected May 2027</p>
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
    <a className="primary" href="./resume.html">Full resume </a>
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
    <a className="secondary" href="./resume.html">View resume </a>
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
