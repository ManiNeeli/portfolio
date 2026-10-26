import { useEffect, useRef, useState } from 'react';
import { Fx, prefersReducedMotion } from '../hooks.jsx';
import { projects, extractDemo } from '../data.js';

const allTech = [...new Set(projects.flatMap((p) => p.stack))];

/**
 * Boxes and arrows that light up one by one. They start when the project card
 * scrolls into view, and start again each time you come back to it.
 * The Replay button restarts them by hand.
 */
function Flow({ flows }) {
  const ref = useRef(null);
  const total = flows.reduce((n, f) => n + f.nodes.length, 0);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // bump to (re)play

  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) { setStep(total); return; }
    const card = ref.current.closest('article') || ref.current;
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) setRun((r) => r + 1);
      else { setRun(0); setStep(0); }
    }, { threshold: 0.3 });
    io.observe(card);
    return () => io.disconnect();
  }, [total]);

  useEffect(() => {
    if (!run) return;
    setStep(0);
    const id = setInterval(() => setStep((s) => { if (s >= total) { clearInterval(id); return s; } return s + 1; }), 650);
    return () => clearInterval(id);
  }, [run, total]);

  let idx = 0;
  return (
    <div className="diagram" ref={ref}>
      <div className="diagram-head">
        <h4>Architecture</h4>
        <button type="button" className="mini" onClick={() => setRun((r) => r + 1)}>Replay</button>
      </div>
      {flows.map((f) => (
        <div key={f.label}>
          <span className="flow-label">{f.label}</span>
          <ol className="flow">
            {f.nodes.map(([t, sub]) => {
              const on = idx++ < step;
              return <li key={t} className={on ? 'on' : ''}><strong>{t}</strong><span>{sub}</span></li>;
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

/** Pick a language and see the same booking fields come out. Illustrative, not live AI. */
function ExtractDemo() {
  const [lang, setLang] = useState('en');
  return (
    <div className="demo">
      <div className="demo-head mono"><span>Try it: voice to booking</span><span>Illustrative</span></div>
      <div className="demo-tabs" role="group" aria-label="Spoken language">
        {['en', 'hi', 'te'].map((l) => (
          <button type="button" key={l} className="tab" aria-pressed={lang === l} onClick={() => setLang(l)}>
            {extractDemo[l].label}
          </button>
        ))}
      </div>
      <p className="demo-said" lang={lang}>{extractDemo[lang].said}</p>
      <p className="demo-arrow mono"><span aria-hidden="true">↓</span> Gemini reads it, JSON format</p>
      <dl className="demo-fields" key={lang}>
        {extractDemo.fields.map(([k, v], i) => (
          <div key={k} style={{ '--i': i }}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}

function Case({ p, dim, i }) {
  return (
    <Fx as="article" reveal tilt={3} delay={(i % 3) * 70} className={'case' + (dim ? ' dim' : '')}>
      <header className="case-head">
        <div>
          <p className="mono">{p.kicker}</p>
          <h3>{p.name}</h3>
          <p className="sub">{p.sub}</p>
        </div>
        <a className="repo" href={p.repo}>GitHub code <span aria-hidden="true">↗</span></a>
      </header>
      <div className="case-body">
        <div className="case-text">
          <h4>The idea</h4>
          <p className="problem">{p.idea}</p>
          <h4>What I made</h4>
          <ul className="points">{p.made.map((m) => <li key={m}>{m}</li>)}</ul>
          <div className="decision">
            <h4>What I learned</h4>
            <p>{p.learned}</p>
          </div>
        </div>
        <div className="case-side">
          <Flow flows={p.flows} />
          <dl className="specs">
            {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {p.demo && <ExtractDemo />}
        </div>
      </div>
      <footer className="case-foot">
        <span className="mono">Stack</span>
        <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      </footer>
    </Fx>
  );
}

export default function Projects({ tech, setTech }) {
  const matches = tech ? projects.filter((p) => p.stack.includes(tech)).length : projects.length;
  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-h">
      <Fx reveal className="s-head">
        <p className="kick mono">Projects</p>
        <h2 id="projects-h">Projects I've built</h2>
        <p className="s-note">Three projects I made while learning. Each one explains the idea in simple words, what I made, how the parts connect, and what I learned.</p>
      </Fx>

      <div className="filter" role="group" aria-label="Filter projects by technology">
        <span className="mono">Filter by tech</span>
        <button type="button" className="fchip" aria-pressed={!tech} onClick={() => setTech(null)}>All</button>
        {allTech.map((t) => (
          <button type="button" key={t} className="fchip" aria-pressed={tech === t} onClick={() => setTech(tech === t ? null : t)}>{t}</button>
        ))}
        <span className="filter-count mono" role="status">
          {tech ? `${matches} of ${projects.length} projects use ${tech}` : `Showing all ${projects.length}`}
        </span>
      </div>

      <div className="cases">
        {projects.map((p, i) => (
          <Case key={p.id} p={p} i={i} dim={tech && !p.stack.includes(tech)} />
        ))}
      </div>
    </section>
  );
}
