import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import { Learning, Stack, Dsa, Education, About } from './components/Sections.jsx';
import Contact from './components/Contact.jsx';
import { useScrollSpy } from './hooks.jsx';
import { nav, profile } from './data.js';

export default function App() {
  const [tech, setTech] = useState(null); // shared by the Stack chips and the Projects filter
  const active = useScrollSpy(nav.map(([id]) => id));

  const pickTech = (name) => {
    setTech(name);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header active={active} />
      <main id="main">
        <Hero />
        <Projects tech={tech} setTech={setTech} />
        <Learning />
        <Stack onPick={pickTech} />
        <Dsa />
        <Education />
        <About />
        <Contact />
      </main>
      <footer className="foot wrap mono">
        <span>{profile.name} · Aspiring software developer</span>
        <a href={profile.resume} download="ManiRaj_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Download Résumé</a>
        <span>Hyderabad, India</span>
      </footer>
    </>
  );
}
