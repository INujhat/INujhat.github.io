import React, { useState } from 'react';

export function Avenry() {
  return (
    <article className="project feature" data-category="AI / Research" id="avenry">
    <h3>Avenry — AI &amp; Geospatial Intelligence Platform</h3><p>Avenry maps surface water in Sentinel-1 radar imagery using a U-Net model trained in PyTorch. Analysts can search satellite records by location and date, compare predictions with hand-labeled maps, and measure water coverage in flood-affected areas.</p>
    
    <div className="actions">
    <a className="primary" href="https://avenry-earth-intelligence.vercel.app/" target="_blank" rel="noopener">Live platform </a>
    <a className="secondary" href="https://github.com/INujhat/Avenry-Earth-Intelligence" target="_blank" rel="noopener">Source code </a>
    </div>
    <div className="avenry-gallery">
    <figure>
    <a href="./avenry-overview.webp" target="_blank" rel="noopener">
    <img src="./avenry-overview.webp" alt="Avenry workspace showing Sentinel-1 search and map" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} />
    </a>
    
    </figure>
    <figure>
    <a href="./avenry-observations.webp" target="_blank" rel="noopener">
    <img src="./avenry-observations.webp" alt="Avenry satellite acquisition records" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} />
    </a>
    
    </figure>
    </div>
    <div className="case-copy">
    
    <details className="case-details">
    <summary>Explore technical implementation</summary>
    <div className="avenry-tech">
<div><h4>Satellite data</h4><p>A React and TypeScript interface queries NASA’s Alaska Satellite Facility archive and displays scene footprints and radar imagery in MapLibre.</p></div>
<div><h4>Model training and evaluation</h4><p>Trained a U-Net on dual-channel radar data (VV and VH). The eight-scene pilot used separate flood events for training, validation and testing. IoU, precision, recall and Dice scores measure how closely predictions match reference labels.</p></div>
<div><h4>Inference and export</h4><p>FastAPI handles local analysis jobs. ONNX Runtime runs the model in the browser on sample scenes. GeoTIFF exports preserve map coordinates for further analysis in GIS tools.</p></div>
</div></details></div>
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
    <h3>Full-stack task manager</h3><p>I built a React dashboard for adding, editing and deleting tasks, with a FastAPI backend and API tests in pytest.</p><details className="case-details"><summary>How I built it</summary><div className="detail-inner"><p>I designed a PostgreSQL schema with row-level security so each user can access their own tasks. I’m still connecting the database.</p></div></details><div className="tags">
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
    <h3>AidTech Innovators — AI-Powered Disaster Relief</h3><figure className="case-visual">
    <a href="./aidtech-dashboard.webp" target="_blank" rel="noopener">
    <img src="./aidtech-dashboard.webp" alt="Original AidTech Innovators dashboard showing disaster heatmaps, NGO resource information and coordination" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} style={{"width":"100%","height":"auto","borderRadius":"7px","border":"1px solid var(--line)"}} />
    </a>
    
    </figure>
    <figure className="case-visual">
    <a href="./aidtech-grainger-awards.webp" target="_blank" rel="noopener">
    <img src="./aidtech-grainger-awards.webp" alt="Illinois Tech Grainger Computing Innovation Prize finalist certificate naming Nujhat Alam Mredula and AidTech Innovators, alongside Audience Choice Award certificate" decoding="async" loading="lazy" onError={event => { event.currentTarget.closest("figure").hidden = true; }} style={{"width":"100%","height":"auto","borderRadius":"10px"}} />
    </a>
    
    </figure>
    
    <div className="case-copy">
    <p>Our team built a disaster relief dashboard to help NGOs coordinate resources and track requests by location. We placed in the top five and won the Audience Choice Award at the 2024 Grainger Computing Innovation Prize.</p>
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
    <article className="project" data-category="AI / Research" id="pantry-co"><h3>Grocery tracking and meal planning</h3><p>Built a Python and Streamlit app for an HCI course that extracts grocery items from receipts with OCR and stores them in SQLite. Integrated the Gemini API for LLM-based meal planning tailored to each user’s inventory.</p><div className="actions"><a className="primary" href="https://pantry-co-grocery-agent.vercel.app/" target="_blank" rel="noopener">Live app</a><a className="secondary" href="https://github.com/INujhat/grocery-agent-ai" target="_blank" rel="noopener">Source code</a></div><details className="case-details"><summary>How I built it</summary><div className="detail-inner"><p>Users review scanned items before saving them. The web app uses Tesseract.js for OCR and sends inventory data and recent messages to Gemini through a serverless API.</p></div></details><div className="tags"><span className="tag">Python</span><span className="tag">Streamlit</span><span className="tag">OCR</span><span className="tag">SQLite</span><span className="tag">Gemini API</span><span className="tag">JavaScript</span></div></article>
  );
}

export function EvidenceLab() {
  return (
    <article className="project" data-category="AI / Research" id="evidencelab"><h3>Testing LLM reliability</h3><p>280 test cases check whether language models stick to the evidence under pressure and accept valid corrections.</p><div className="actions"><a className="primary" href="https://evidencelab-nujhat.vercel.app/" target="_blank" rel="noopener">Try it here</a></div><div className="tags"><span className="tag">Python</span><span className="tag">RAG</span><span className="tag">BM25</span><span className="tag">LLM evaluation</span><span className="tag">Ollama</span><span className="tag">FastAPI</span></div></article>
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
    <section id="work"><h2>Projects</h2>
      <div className="filters" aria-label="Filter projects">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="projects">
        {visible.map(({id, Component}) => <Component key={id} />)}
      </div>
    </section>
  );
}
