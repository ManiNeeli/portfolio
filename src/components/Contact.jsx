import { useRef, useState } from 'react';
import { Fx } from '../hooks.jsx';
import { FORM_ENDPOINT } from '../config.js';
import { profile } from '../data.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const topics = ['Job opportunity', 'Question about a project', 'Just saying hi'];
const links = [
  ['in', 'LinkedIn', 'in/manirajneeli', profile.linkedin, 'sky'],
  ['gh', 'GitHub', 'ManiNeeli', profile.github, 'lemon'],
  ['lc', 'LeetCode', 'u/mani2207', profile.leetcode, 'mint'],
];

export default function Contact() {
  const [copied, setCopied] = useState('');
  const [values, setValues] = useState({ name: '', email: '', topic: topics[0], message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | draft
  const [formError, setFormError] = useState('');
  const emailRef = useRef(null);
  const draftRef = useRef(null);
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) };

  const flash = (label) => { setCopied(label); setTimeout(() => setCopied(''), 1800); };
  const copy = async (text, node, label) => {
    try { await navigator.clipboard.writeText(text); flash(label); }
    catch {
      try { const r = document.createRange(); r.selectNodeContents(node); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } catch {}
      flash('Selected, press copy');
    }
  };

  const set = (k) => (e) => {
    setValues({ ...values, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: '' });
  };

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = 'Enter your name.';
    if (!values.email.trim()) e.email = 'Enter your email so I can reply.';
    else if (!EMAIL_RE.test(values.email.trim())) e.email = 'Check the email address. It should look like name@example.com.';
    if (values.message.trim().length < 10) e.message = 'Write at least a sentence so I know how to help.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    setFormError('');
    const e = validate();
    setErrors(e);
    const first = ['name', 'email', 'message'].find((k) => e[k]);
    if (first) { refs[first].current.focus(); return; }
    if (!FORM_ENDPOINT) { setStatus('draft'); return; }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), topic: values.topic, message: values.message.trim() }),
      });
      if (!res.ok) throw new Error('bad status');
      setStatus('sent');
    } catch {
      setFormError(`The message did not send. Check your connection and try again, or email ${profile.email} directly.`);
      setStatus('idle');
    }
  };

  const draft = `To: ${profile.email}\nSubject: ${values.topic}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
  const field = (k, label, props) => (
    <div className="cx-field">
      <label htmlFor={'f-' + k}>{label}</label>
      <input id={'f-' + k} ref={refs[k]} value={values[k]} onChange={set(k)} aria-invalid={errors[k] ? 'true' : undefined} aria-describedby={errors[k] ? k + '-err' : undefined} {...props} />
      {errors[k] && <p className="err" id={k + '-err'}>{errors[k]}</p>}
    </div>
  );

  return (
    <section className="section wrap" id="contact" aria-labelledby="contact-h">
      <Fx reveal className="cx">
        <div className="cx-left">
          <p className="kick mono">Contact</p>
          <h2 id="contact-h">Let's talk.</h2>
          <p className="cx-status"><i aria-hidden="true" /> Open to entry-level SDE and full-stack roles</p>
          <p className="cx-intro">Hiring, or curious about one of my projects? Send me an email or use the form. I'm a student graduating in May 2028.</p>

          <p className="cx-email" ref={emailRef}>{profile.email}</p>
          <div className="cx-actions">
            <a className="btn" href={'mailto:' + profile.email}>Email me <span aria-hidden="true">→</span></a>
            <button className="btn alt" type="button" onClick={() => copy(profile.email, emailRef.current, 'Copied')}>{copied === 'Copied' ? 'Copied' : 'Copy email'}</button>
          </div>

          <ul className="cx-links">
            {links.map(([ico, name, handle, href, tone]) => (
              <li key={name}>
                <a href={href} className={tone}>
                  <b aria-hidden="true">{ico}</b>
                  <span><strong>{name}</strong><em>{handle}</em></span>
                  <i aria-hidden="true">↗</i>
                </a>
              </li>
            ))}
          </ul>
          <p className="cx-where">{profile.location}</p>
          <p className="print-only mono">Phone: +91 9398348417</p>
        </div>

        <Fx tilt={2} className="cx-form">
          {status === 'sent' || status === 'draft' ? (
            <div className="sent" tabIndex={-1} ref={(el) => el && el.focus()}>
              <h3>{status === 'sent' ? 'Message sent' : 'Message ready to send'}</h3>
              <p>
                {status === 'sent'
                  ? `Thanks, ${values.name.trim()}. I will reply to ${values.email.trim()}.`
                  : `This page cannot send mail by itself. Copy the message below and email it to ${profile.email}.`}
              </p>
              {status === 'draft' && (
                <>
                  <pre ref={draftRef}>{draft}</pre>
                  <button className="copy" type="button" onClick={() => copy(draft, draftRef.current, 'Copied message')}>
                    {copied === 'Copied message' ? 'Copied' : 'Copy message'}
                  </button>
                </>
              )}
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h3 className="cx-title">Send a message</h3>
              {formError && <p className="err form-err" role="alert">{formError}</p>}
              <div className="cx-two">
                {field('name', 'Your name', { type: 'text', autoComplete: 'name' })}
                {field('email', 'Your email', { type: 'email', autoComplete: 'email' })}
              </div>
              <fieldset className="cx-topics">
                <legend>What is it about?</legend>
                <div>
                  {topics.map((t) => (
                    <label key={t} className={values.topic === t ? 'on' : ''}>
                      <input type="radio" name="topic" value={t} checked={values.topic === t} onChange={set('topic')} />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="cx-field">
                <label htmlFor="f-message">Message</label>
                <textarea id="f-message" ref={refs.message} rows={5} value={values.message} onChange={set('message')} aria-invalid={errors.message ? 'true' : undefined} aria-describedby={errors.message ? 'message-err' : undefined} />
                {errors.message && <p className="err" id="message-err">{errors.message}</p>}
              </div>
              <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'} <span aria-hidden="true">→</span></button>
            </form>
          )}
          <span className="sr-only" role="status">{copied}</span>
        </Fx>
      </Fx>
    </section>
  );
}
