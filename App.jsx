import React from 'react';
import { Header, Hero, About, Skills, Experience, Education, Contact, Footer } from './sections.jsx';
import { Projects } from './projects.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
