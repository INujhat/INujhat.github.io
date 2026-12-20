import React, { useState } from 'react';

export function Avenry() {
  return (
    <article className="project feature" data-category="AI / Research" id="avenry">
    <div className="eyebrow">
    
    <span>Active development</span>
    </div>
    <h3>Avenry — AI &amp; Geospatial Intelligence Platform</h3>
    <p className="org">Applied Machine Learning · Remote Sensing · Geospatial Computing · Full-Stack Engineering</p>
    <p>Independent Developer &amp; AI Researcher</p>
    <div className="actions">
    <a className="primary" href="https://avenry-earth-intelligence.vercel.app/" target="_blank" rel="noopener">Live platform </a>
    <a className="secondary" href="https://github.com/INujhat/Avenry-Earth-Intelligence" target="_blank" rel="noopener">Source code </a>
    </div>
    <div className="avenry-gallery">
    <figure>
    <a href="./avenry-overview.webp" target="_blank" rel="noopener">
    <img src="./avenry-overview.webp" alt="Avenry workspace showing Sentinel-1 search and map" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} />
    </a>
    <figcaption>Search Sentinel-1 scenes by region and date, then explore the map.</figcaption>
    </figure>
    <figure>
    <a href="./avenry-observations.webp" target="_blank" rel="noopener">
    <img src="./avenry-observations.webp" alt="Avenry satellite acquisition records" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} />
    </a>
    <figcaption>NASA acquisition records, with filtering and JSON export.</figcaption>
    </figure>
    </div>
    <div className="case-copy">
    <p>Avenry is an independent Earth intelligence platform I am developing at the intersection of artificial intelligence, satellite remote sensing and geospatial computing. It explores how satellite observations and machine learning can support environmental monitoring, surface-water detection and geographic risk investigations.</p>
    <details className="case-details">
    <summary>Explore technical implementation</summary>
    <div className="avenry-tech">
<div><h4>Frontend and satellite data</h4><p>React and TypeScript interface for searching Sentinel-1 records through NASA ASF and exploring them with MapLibre.</p></div>
<div><h4>Machine learning</h4><p>Trained a PyTorch U-Net using dual-channel radar inputs. Evaluated segmentation with IoU, Dice/F1, precision and recall across separate events.</p></div>
<div><h4>Backend and deployment</h4><p>FastAPI endpoints, ONNX inference infrastructure, browser persistence and Vercel deployment.</p></div>
</div></details>
    <p>The research interface and evaluation tools are live. Production satellite inference and broader model validation are still in development.</p></div>
    <div className="tags">
    <span className="tag">Python</span>
    <span className="tag">TypeScript</span>
    <span className="tag">React.js</span>
    <span className="tag">FastAPI</span>
    <span className="tag">PyTorch</span>
    <span className="tag">U-Net</span>
    <span className="tag">ONNX Runtime</span>
    <span className="tag">NumPy</span>
    <span className="tag">Rasterio</span>
    <span className="tag">MapLibre GL</span>
    <span className="tag">NASA ASF API</span>
    <span className="tag">REST APIs</span>
    <span className="tag">IndexedDB</span>
    <span className="tag">GitHub Actions</span>
    <span className="tag">Vercel</span>
    </div>
    </article>
  );
}

export function PriorityOS() {
  return (
    <article className="project " data-category="Software systems">
    <div className="eyebrow">
    
    <span>In development</span>
    </div>
    
    <h3>PriorityOS</h3>
    <div className="case-copy">
    <h4>What it is</h4>
    <p>PriorityOS is a productivity application designed to make daily tasks easier to capture, organize and update. It is intended as a foundation for future intelligent planning and prioritization, rather than a finished AI assistant.</p>
    <details className="case-details">
    <summary>How I built it</summary>
    <div className="detail-inner">
    <h4>My contribution</h4>
    <p>I developed the React and TypeScript task dashboard, implemented create, edit and delete operations through FastAPI REST endpoints, and wrote pytest API tests. I also designed a Supabase PostgreSQL schema and row-level security policies to support per-user data access.</p>
    <h4>Current status</h4>
    <p>The task-management interface and API are built. Database integration and intelligent planning are still in development.</p>
    </div>
    </details>
    </div>
    <details>
    <summary>Technical implementation</summary>
    <ul>
    <li>Designed Supabase PostgreSQL schema with row-level security for per-user access.</li>
    </ul>
    </details>
    <div className="tags">
    <span className="tag">React</span>
    <span className="tag">TypeScript</span>
    <span className="tag">FastAPI</span>
    <span className="tag">PostgreSQL</span>
    <span className="tag">pytest</span>
    </div>
    </article>
  );
}

export function AidTech() {
  return (
    <article className="project " data-category="AI / Research">
    <div className="eyebrow">
    
    <span>2024</span>
    </div>
    <figure className="case-visual">
    <a href="./aidtech-dashboard.webp" target="_blank" rel="noopener">
    <img src="./aidtech-dashboard.webp" alt="Original AidTech Innovators dashboard showing disaster heatmaps, NGO resource information and coordination" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} style={{"width":"100%","height":"auto","borderRadius":"7px","border":"1px solid var(--line)"}} />
    </a>
    <figcaption>Original AidTech dashboard — heatmaps, NGO resources and coordination.</figcaption>
    </figure>
    <h3>AidTech Innovators — AI-Powered Disaster Relief</h3>
    <figure className="case-visual">
    <a href="./aidtech-grainger-awards.webp" target="_blank" rel="noopener">
    <img src="./aidtech-grainger-awards.webp" alt="Illinois Tech Grainger Computing Innovation Prize finalist certificate naming Nujhat Alam Mredula and AidTech Innovators, alongside Audience Choice Award certificate" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} style={{"width":"100%","height":"auto","borderRadius":"10px"}} />
    </a>
    <figcaption>Official finalist and Audience Choice Award certificates · November 7, 2024 · Illinois Tech, Chicago</figcaption>
    </figure>
    <div className="org" style={{"color":"var(--rose)","fontWeight":"650","marginBottom":"16px"}}>2024 Grainger Computing Innovation Prize · Top-Five Finalist · Audience Choice Award</div>
    <div className="case-copy">
    <p>AidTech Innovators is a collaborative AI-powered disaster relief platform designed to support NGOs with location-aware information, communication and resource tracking during disaster response. Our team designed and built the prototype in a fast-paced university innovation competition.</p>
    <details className="case-details">
    <summary>How I built it</summary>
    <div className="detail-inner">
    <h4>My contribution</h4>
    <p>I engineered backend features using Python and MongoDB, focusing on efficient data handling. I also integrated agentic AI and GPS verification tools to support real-time communication and resource tracking for NGOs, alongside location-specific event data and interactive resource visualization.</p>
    <h4>Current status</h4>
    <p>Our team was recognized as a Top 5 Finalist and received the Audience Choice Award at the Grainger Computing Innovation Prize on November 7, 2024, in Chicago, Illinois. The project was a competition prototype, not a validated emergency-response service.</p>
    </div>
    </details>
    </div>
    <details>
    <summary>Technical implementation</summary>
    <ul>
    <li>Python and MongoDB backend development.</li>
    <li>Agentic AI integration and GPS-based verification for NGO communication and resource tracking.</li>
    
    </ul>
    </details>
    <div className="tags">
    <span className="tag">Python</span>
    <span className="tag">OpenAI API</span>
    <span className="tag">MongoDB</span>
    <span className="tag">REST APIs</span>
    </div>
    </article>
  );
}

export function PropertyDatabase() {
  return (
    <article className="project " data-category="Software systems">
    <div className="eyebrow">
    
    <span>Built</span>
    </div>
    
    <h3>Real Estate Property Database</h3>
    <div className="case-copy">
    <p>The real estate property database is a structured record-management application for organizing property and customer information. It replaces disconnected records with searchable, maintainable relational data.</p>
    <details className="case-details">
    <summary>How I built it</summary>
    <div className="detail-inner">
    <h4>My contribution</h4>
    <p>I implemented Python application workflows for creating and updating records, searching information and executing relational SQL queries. Docker was used to standardize the development environment.</p>
    <h4>Current status</h4>
    <p>The project demonstrates database design and application-layer data operations. The focus is on practical database design and application development.</p>
    </div>
    </details>
    </div>
    <details>
    <summary>Technical implementation</summary>
    <ul>
    <li>Containerized the development environment with Docker.</li>
    </ul>
    </details>
    <div className="tags">
    <span className="tag">Python</span>
    <span className="tag">SQL</span>
    <span className="tag">Docker</span>
    </div>
    </article>
  );
}

export function PantryCo() {
  return (
    <article className="project" data-category="AI / Research" id="pantry-co"><h3>Pantry &amp; Co. — AI Grocery Agent</h3><p className="org">Individual extension of a CS415 team project</p><p>An LLM-integrated grocery agent for students, combining receipt OCR, inventory-aware chat, meal planning and shopping budgets.</p><div className="actions"><a className="primary" href="https://pantry-co-grocery-agent.vercel.app/" target="_blank" rel="noopener">Live app</a><a className="secondary" href="https://github.com/INujhat/grocery-agent-ai" target="_blank" rel="noopener">Source code</a></div><details className="case-details"><summary>How I built it</summary><div className="detail-inner"><p>Extended our Python and Streamlit team project with local LLM inference using Llama 3.2 via Ollama, grounding responses in SQLite inventory records. My original contributions included receipt OCR, parsing, quantity fixes and regression tests.</p><p>Integrated Google Gemini through a Vercel serverless API, using structured pantry records, shopping lists, meal plans and recent conversation history as LLM context. The JavaScript frontend uses Tesseract.js for receipt OCR and browser storage for persistent inventory. It supports reviewed receipt imports, 15-day meal plans and pantry-aware store comparisons.</p><p>Store prices are illustrative, not live. LLM responses are grounded in pantry context; inventory updates remain user-controlled.</p></div></details><div className="tags"><span className="tag">Python</span><span className="tag">JavaScript</span><span className="tag">Gemini API</span><span className="tag">Ollama</span><span className="tag">SQLite</span><span className="tag">Tesseract</span><span className="tag">Streamlit</span><span className="tag">Vercel</span></div></article>
  );
}

export function EvidenceLab() {
  return (
    <article className="project" data-category="AI / Research" id="evidencelab"><div className="eyebrow"><span>Active development</span></div><h3>EvidenceLab — LLM Reliability &amp; Evaluation Framework</h3><p className="org">AI Engineering · RAG · LLM Evaluation</p><p>I started EvidenceLab to see whether LLMs stick to the evidence when their answers are challenged. I’m building a RAG evaluation framework with a 280-case benchmark and experimenting with larger language models to study sycophancy, factual grounding and correction acceptance.</p><div className="actions"><a className="primary" href="https://evidencelab-nujhat.vercel.app/" target="_blank" rel="noopener">Live demo</a><a className="secondary" href="./evidencelab.html">Project details</a><a className="secondary" href="https://github.com/INujhat/EvidenceLab" target="_blank" rel="noopener">GitHub</a></div><div className="tags"><span className="tag">Python</span><span className="tag">FastAPI</span><span className="tag">PostgreSQL</span><span className="tag">pgvector</span><span className="tag">RAG</span><span className="tag">BM25</span><span className="tag">Ollama</span><span className="tag">Transformers.js</span><span className="tag">Docker</span></div></article>
  );
}

const projects = [
  { id: 'Avenry', category: 'AI / Research', Component: Avenry },
  { id: 'EvidenceLab', category: 'AI / Research', Component: EvidenceLab },
  { id: 'PantryCo', category: 'AI / Research', Component: PantryCo },
  { id: 'PriorityOS', category: 'Software systems', Component: PriorityOS },
  { id: 'AidTech', category: 'AI / Research', Component: AidTech },
  { id: 'PropertyDatabase', category: 'Software systems', Component: PropertyDatabase },
];
const categories = ['All', 'AI / Research', 'Software systems'];

export function Projects() {
  const [category, setCategory] = useState('All');
  const visible = projects.filter(project => category === 'All' || project.category === category);
  return (
    <section id="work"><h2>Projects</h2><p className="intro">A few projects I’ve worked on, including some I’m still building.</p>
      <div className="filters" aria-label="Filter projects">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="projects">
        {visible.map(({id, Component}) => <Component key={id} />)}
      </div>
    </section>
  );
}
