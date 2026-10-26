import { useEffect, useRef } from 'react';
import { Fx, prefersReducedMotion } from '../hooks.jsx';
import { layers, stats, profile } from '../data.js';
import { CountUp } from '../hooks.jsx';

export default function Hero() {
  const heroRef = useRef(null);
  const nameRef = useRef(null);

  // The orange 3D shadow behind the name leans toward the pointer or finger.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const hero = heroRef.current, h1 = nameRef.current;
    const lean = (e) => {
      const r = hero.getBoundingClientRect();
      h1.style.setProperty('--sx', (-((e.clientX - r.left) / r.width - 0.5) * 7).toFixed(1));
      h1.style.setProperty('--sy', (-((e.clientY - r.top) / r.height - 0.5) * 7).toFixed(1));
    };
    const leave = () => { h1.style.removeProperty('--sx'); h1.style.removeProperty('--sy'); };
    hero.addEventListener('pointermove', lean);
    hero.addEventListener('pointerleave', leave);
    return () => { hero.removeEventListener('pointermove', lean); hero.removeEventListener('pointerleave', leave); };
  }, []);

  return (
    <>
      <section className="hero wrap" id="top" aria-labelledby="name" ref={heroRef}>
        <div>
          <p className="role mono">Undergraduate · Aspiring SDE</p>
          <h1 id="name" ref={nameRef}><span className="h1-pre">{profile.first}</span><span className="h1-main">{profile.display}</span></h1>
          <p className="lead">I'm a student learning to build full-stack web apps with React, Node.js and MongoDB.</p>
          <p className="intro">I'm a B.Tech Information Technology student at Vardhaman College of Engineering, graduating May 2028. I want a job as an SDE or full-stack developer, where I can learn from a team and keep growing.</p>
          <div className="actions">
            <a className="btn" href="#projects">View projects <span aria-hidden="true">↓</span></a>
            <a className="btn alt" href="#contact">Get in touch</a>
            <a className="btn alt" href={profile.resume} download="ManiRaj_Resume.pdf" target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↓</span></a>
          </div>
          <div className="quick">
            <a className="u" href={profile.github}>GitHub</a>
            <a className="u" href={profile.leetcode}>LeetCode</a>
            <a className="u" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>

        <Fx as="figure" tilt={9} className="layers" aria-label="The parts of a web app I have worked with">
          <header className="mono"><span>What I've worked with</span><span>From my projects</span></header>
          {layers.map(([name, chips]) => (
            <div className="layer" key={name}>
              <h3>{name}</h3>
              <ul className="chips">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          ))}
        </Fx>
      </section>

      <section className="wrap" aria-label="Numbers from my projects">
        <dl className="stats">
          {stats.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd><CountUp value={value} /></dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}
