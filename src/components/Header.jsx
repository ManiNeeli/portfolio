import { useEffect, useState } from 'react';
import { nav, profile } from '../data.js';

export default function Header({ active }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="top wrap">
      <a className="mark" href="#top"><b aria-hidden="true">{profile.display[0]}</b>{profile.display}</a>
      <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav" aria-label="Primary" className={open ? 'open' : ''} onClick={(e) => { if (e.target.tagName === 'A') setOpen(false); }}>
        <ul>
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={'#' + id} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
