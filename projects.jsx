import React, { useState } from 'react';

export function Avenry() {
  return (
    <article className="project feature" data-category="AI / Research" id="avenry">
    <div className="eyebrow">
    <span>01 / AI &amp; GEOSPATIAL</span>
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
    <img src="./avenry-overview.webp" alt="Avenry workspace showing Sentinel-1 search and map" decoding="async" onError={event => { event.currentTarget.closest("figure").hidden = true; }} />
    </a>
    <figcaption>Search Sentinel-1 scenes by region and date, then explore the map.</figcaption>
    </figure>
    <figure>
    <a href="./avenry-observations.webp" target="_blank" rel="noopener">
    <img src="./avenry-observations.webp" alt="Avenry satellite acquisition records" decoding="async" onError={event => { event.currentTarget.closest("figure").hidden = true; }} />
    </a>
    <figcaption>NASA acquisition records, with filtering and JSON export.</figcaption>
    </figure>
    </div>
    <div className="case-copy">
    <p>Avenry is an independent Earth intelligence platform I am developing at the intersection of artificial intelligence, satellite remote sensing and geospatial computing. It explores how satellite observations and machine learning can support environmental monitoring, surface-water detection and geographic risk investigations.</p>
    <details className="case-details">
    <summary>Explore technical implementation</summary>
    <div className="avenry-tech">
    <div>
    <h4>Software architecture</h4>
    <p>Modular React and TypeScript single-page application with state-driven navigation, reusable components, lazy loading and asynchronous data retrieval.</p>
    </div>
    <div>
    <h4>Satellite data integration</h4>
    <p>NASA ASF API integration for spatial and temporal queries of Sentinel-1 SAR acquisition metadata.</p>
    </div>
    <div>
    <h4>Machine learning</h4>
    <p>PyTorch U-Net semantic segmentation of surface water using dual-channel radar inputs, preprocessing, normalization and model training workflows.</p>
    </div>
    <div>
    <h4>AI evaluation</h4>
    <p>Pixel-level IoU, Dice/F1, precision, recall, specificity and confusion matrices; interactive threshold testing and event-disjoint evaluation methods.</p>
    </div>
    <div>
    <h4>Geospatial engineering</h4>
    <p>MapLibre GL geographic visualization and Python workflows exploring spatial change detection, infrastructure exposure and water-area calculations.</p>
    </div>
    <div>
    <h4>Backend engineering</h4>
    <p>FastAPI and REST API workflows for analysis requests, model metadata and structured results.</p>
    </div>
    <div>
    <h4>Browser-based computing</h4>
    <p>Client-side mask evaluation, ONNX inference infrastructure, IndexedDB persistence and downloadable research reports.</p>
    </div>
    <div>
    <h4>Deployment</h4>
    <p>Vercel-hosted application with GitHub version control and automated deployment workflows.</p>
    </div>
    </div>
    </details>
    <h4>Ongoing engineering and research</h4>
    <p>I am expanding Avenry toward cloud-native infrastructure, automated satellite imagery processing, scalable ML inference and reproducible environmental intelligence workflows.</p>
    <p>The research interface and interactive evaluation features are available online. I’m still working on production satellite inference and broader model validation. Satellite acquisition records are not flood detections, and the platform is not an emergency warning service.</p>
    </div>
    <div className="tags">
    <span className="tag">Python</span>
    <span className="tag">TypeScript</span>
    <span className="tag">React</span>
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
    <span>02 / Software systems</span>
    <span>In development</span>
    </div>
    <figure className="case-visual">
    <svg viewBox="0 0 640 290" role="img" aria-label="Personal productivity platform, illustrative diagram" xmlns="http://www.w3.org/2000/svg">
    <rect width="640" height="290" rx="12" fill="#15111e"/>
    <g fontFamily="ui-monospace,monospace" fontSize="12" fill="#e0d4f5">
    <rect x="35" y="32" width="570" height="226" rx="12" fill="#171425" stroke="#65547c"/>
    <rect x="45" y="42" width="122" height="206" rx="7" fill="#252037"/>
    <text x="60" y="65" fontSize="15" fill="#f3b5ce">PriorityOS</text>
    <rect x="55" y="83" width="102" height="29" rx="4" fill="#312840"/>
    <text x="67" y="102">Overview</text>
    <rect x="55" y="121" width="102" height="29" rx="4" fill="#59405e"/>
    <text x="67" y="140">My tasks</text>
    <rect x="55" y="159" width="102" height="29" rx="4" fill="#312840"/>
    <text x="67" y="178">Planning</text>
    <text x="186" y="66" fontSize="15">TASK WORKSPACE</text>
    <rect x="185" y="82" width="400" height="35" rx="6" fill="#282137" stroke="#493855"/>
    <rect x="198" y="92" width="14" height="14" rx="3" stroke="#f3b5ce" fill="none"/>
    <text x="224" y="105">Review API tests</text>
    <circle cx="566" cy="99" r="4" fill="#b9a6f4"/>
    <rect x="185" y="129" width="400" height="35" rx="6" fill="#282137" stroke="#493855"/>
    <rect x="198" y="139" width="14" height="14" rx="3" stroke="#f3b5ce" fill="none"/>
    <text x="224" y="152">Organize project tasks</text>
    <circle cx="566" cy="146" r="4" fill="#b9a6f4"/>
    <rect x="185" y="176" width="400" height="35" rx="6" fill="#282137" stroke="#493855"/>
    <rect x="198" y="186" width="14" height="14" rx="3" stroke="#f3b5ce" fill="none"/>
    <text x="224" y="199">Prepare next milestone</text>
    <circle cx="566" cy="193" r="4" fill="#b9a6f4"/>
    <text x="186" y="240">REACT UI    FASTAPI    POSTGRESQL SCHEMA</text>
    </g>
    </svg>
    <figcaption>FULL STACK / TASK MANAGEMENT · Concept illustration, not an application screenshot</figcaption>
    </figure>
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
    <p>The task-management interface and API are built. Database integration and additional intelligent planning features should be treated as ongoing development unless separately demonstrated.</p>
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
    <span>03 / AI / Research</span>
    <span>2024 · Top-Five Finalist · Audience Choice Award</span>
    </div>
    <figure className="case-visual" hidden>
    <a href="./aidtech-dashboard.webp" target="_blank" rel="noopener">
    <img src="./aidtech-dashboard.webp" alt="Original AidTech Innovators dashboard showing disaster heatmaps, NGO resource information and coordination" decoding="async" onLoad={event => { event.currentTarget.closest("figure").hidden = false; }} style={{"width":"100%","height":"auto","borderRadius":"7px","border":"1px solid var(--line)"}} />
    </a>
    <figcaption>Original AidTech dashboard — heatmaps, NGO resources and coordination.</figcaption>
    </figure>
    <h3>AidTech Innovators — AI-Powered Disaster Relief</h3>
    <figure className="case-visual" hidden>
    <a href="./aidtech-grainger-awards.webp" target="_blank" rel="noopener">
    <img src="./aidtech-grainger-awards.webp" alt="Illinois Tech Grainger Computing Innovation Prize finalist certificate naming Nujhat Alam Mredula and AidTech Innovators, alongside Audience Choice Award certificate" decoding="async" onLoad={event => { event.currentTarget.closest("figure").hidden = false; }} style={{"width":"100%","height":"auto","borderRadius":"10px"}} />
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
    <li>Grainger Computing Innovation Prize 2024 — Top 5 Finalist and Audience Choice Award.</li>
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
    <span>04 / Software systems</span>
    <span>Built</span>
    </div>
    <figure className="case-visual">
    <svg viewBox="0 0 640 290" role="img" aria-label="Relational property records, illustrative diagram" xmlns="http://www.w3.org/2000/svg">
    <rect width="640" height="290" rx="12" fill="#15111e"/>
    <g fontFamily="ui-monospace,monospace" fontSize="12" fill="#e0d4f5">
    <rect x="50" y="65" width="230" height="150" rx="10" fill="#211b30" stroke="#786493"/>
    <rect x="50" y="65" width="230" height="35" rx="10" fill="#59405e"/>
    <text x="65" y="87">PROPERTIES</text>
    <text x="65" y="125">property_id</text>
    <path d="M62 133h206" stroke="#453752"/>
    <text x="65" y="154">property details</text>
    <path d="M62 162h206" stroke="#453752"/>
    <text x="65" y="183">search / update</text>
    <path d="M62 191h206" stroke="#453752"/>
    <rect x="360" y="65" width="230" height="150" rx="10" fill="#211b30" stroke="#786493"/>
    <rect x="360" y="65" width="230" height="35" rx="10" fill="#59405e"/>
    <text x="375" y="87">CUSTOMERS</text>
    <text x="375" y="125">customer_id</text>
    <path d="M372 133h206" stroke="#453752"/>
    <text x="375" y="154">customer details</text>
    <path d="M372 162h206" stroke="#453752"/>
    <text x="375" y="183">create / update</text>
    <path d="M372 191h206" stroke="#453752"/>
    <path d="M280 138H360" stroke="#f3b5ce" strokeWidth="2" strokeDasharray="4 5"/>
    <text x="320" y="125" textAnchor="middle" fontSize="10">SQL</text>
    <text x="320" y="246" textAnchor="middle">PYTHON APPLICATION / RELATIONAL DATA</text>
    </g>
    </svg>
    <figcaption>DATABASE SYSTEMS / CRUD · Concept illustration, not an application screenshot</figcaption>
    </figure>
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

const projects = [
  { id: 'Avenry', category: 'AI / Research', Component: Avenry },
  { id: 'PriorityOS', category: 'Software systems', Component: PriorityOS },
  { id: 'AidTech', category: 'AI / Research', Component: AidTech },
  { id: 'PropertyDatabase', category: 'Software systems', Component: PropertyDatabase },
];
const categories = ['All', 'AI / Research', 'Software systems'];

export function Projects() {
  const [category, setCategory] = useState('All');
  const visible = projects.filter(project => category === 'All' || project.category === category);
  return (
    <section id="work"><h2>Projects</h2><p className="intro">A few projects I’ve worked on, including some I’m still building.</p><div className="award"><div><div className="eyebrow">2024</div><h3>Grainger Computing Innovation Prize</h3><p>Top-five finalist · Audience Choice Award</p></div></div>
      <div className="filters" aria-label="Filter projects">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <div className="projects">
        {visible.map(({id, Component}) => <Component key={id} />)}
      </div>
    </section>
  );
}
