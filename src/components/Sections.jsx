import { Fx } from '../hooks.jsx';
import { learning, stackGroups, stackAlias, projects, dsaTopics, education, certs, facts, profile } from '../data.js';

const inProjects = new Set(projects.flatMap((p) => p.stack));

function Head({ kick, id, title, note }) {
  return (
    <Fx reveal className="s-head">
      <p className="kick mono">{kick}</p>
      <h2 id={id}>{title}</h2>
      {note && <p className="s-note">{note}</p>}
    </Fx>
  );
}

export function Learning() {
  return (
    <section className="section wrap" id="learning" aria-labelledby="learning-h">
      <Head kick="Learning" id="learning-h" title="What I've practised so far" note="I'm a student, so this is a plain list of what I've done in my projects and courses." />
      <Fx as="dl" reveal className="strengths">
        {learning.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </Fx>
    </section>
  );
}

export function Stack({ onPick }) {
  return (
    <section className="section wrap" id="stack" aria-labelledby="stack-h">
      <Head kick="Stack" id="stack-h" title="Tools I work with" note="Tap a tool with an arrow to see which of my projects use it." />
      <Fx as="dl" reveal className="stack-grid">
        {stackGroups.map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              <ul className="chips">
                {items.map((name) => {
                  const key = stackAlias[name] || name;
                  return inProjects.has(key) ? (
                    <li key={name} className="link">
                      <button type="button" onClick={() => onPick(key)} aria-label={`Show projects that use ${name}`}>{name} <span aria-hidden="true">↗</span></button>
                    </li>
                  ) : (
                    <li key={name}>{name}</li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </Fx>
    </section>
  );
}

export function Dsa() {
  return (
    <section className="section wrap" id="dsa" aria-labelledby="dsa-h">
      <Head kick="Problem solving" id="dsa-h" title="Data structures & algorithms" />
      <Fx reveal className="dsa">
        <div>
          <p>I'm practising data structures and algorithms in Java, mostly on LeetCode. I focus on searching, sorting and making solutions run faster. I'm still learning and working up to harder problems.</p>
          <a className="btn" href={profile.leetcode}>LeetCode profile <span aria-hidden="true">↗</span></a>
        </div>
        <ul className="tiles" aria-label="Topics covered">
          {dsaTopics.map((t) => <TileItem key={t}>{t}</TileItem>)}
        </ul>
      </Fx>
    </section>
  );
}

function TileItem({ children }) {
  // Small 3D tilt on each tile, set directly on the element (no re-render).
  const onMove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 16).toFixed(1) + 'deg');
    el.style.setProperty('--rx', ((0.5 - (e.clientY - r.top) / r.height) * 16).toFixed(1) + 'deg');
  };
  const onLeave = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  return <li onPointerMove={onMove} onPointerLeave={onLeave}>{children}</li>;
}

export function Education() {
  return (
    <section className="section wrap" id="education" aria-labelledby="edu-h">
      <Head kick="Education" id="edu-h" title="Education & certifications" />
      <Fx reveal className="edu">
        <div className="panel">
          <h3>Education</h3>
          {education.map((e) => (
            <div className="row" key={e.title}>
              <div className="r1"><strong>{e.title}</strong></div>
              <time>{e.when}</time>
              <p>{e.note}</p>
            </div>
          ))}
        </div>
        <div className="panel">
          <h3>Certifications</h3>
          {certs.map((c) => (
            <div className="row" key={c.title}>
              <div className="r1"><strong>{c.title}</strong></div>
              <time>{c.when}</time>
              <p>{c.note}</p>
            </div>
          ))}
        </div>
      </Fx>
    </section>
  );
}

export function About() {
  return (
    <section className="section wrap" id="about" aria-labelledby="about-h">
      <Head kick="About" id="about-h" title="About me" />
      <Fx reveal className="about">
        <div className="about-text">
          <p>
            I'm a B.Tech Information Technology student in Hyderabad, and I want to start my career as an <mark>SDE or full-stack developer</mark>.
            So far I've built three projects with React, Node.js, MongoDB and the Gemini AI API, and I learn something new each time I build one.
            I also practise data structures in Java on LeetCode. I'm still early in my journey, and I'm looking for a job where I can <mark>learn from a team</mark> and keep growing.
          </p>
        </div>
        <Fx as="dl" tilt={5} className="facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </Fx>
      </Fx>
    </section>
  );
}
