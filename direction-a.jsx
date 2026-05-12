/* global React */
// direction-a.jsx — "Field Notes"
// Warm cream paper, cool navy ink, cobalt blue accent.
// Editorial grid, hand-numbered sections, serif display.

const { useEffect, useRef, useState } = React;

const A_PALETTES = {
  cream:    { paper: '#f4ede0', ink: '#10202f', muted: '#5a6470', rule: 'rgba(16,32,47,0.14)', accent: '#1f4ed8', wash: '#ebe1cc', warm: '#c9603a' },
  fog:      { paper: '#eef1f4', ink: '#0a1622', muted: '#52606d', rule: 'rgba(10,22,34,0.14)', accent: '#2563eb', wash: '#dde3ea', warm: '#b15a36' },
  bone:     { paper: '#efe7d6', ink: '#1a1a1a', muted: '#5b5853', rule: 'rgba(26,26,26,0.14)', accent: '#1e40af', wash: '#e2d8c0', warm: '#9b4a2a' },
  graphite: { paper: '#1a2230', ink: '#f0ead9', muted: '#9aa3b2', rule: 'rgba(240,234,217,0.16)', accent: '#7aa7ff', wash: '#222b3b', warm: '#e6a37a' },
};

const A_CARD_STYLES = ['editorial', 'manuscript', 'plate'];

function aCardClass(style) {
  return 'a-skill a-skill--' + style;
}

// Section header used throughout: small mono number + serif title + rule.
function ASectionHead({ num, kicker, title, lede }) {
  return (
    <header className="a-sec-head">
      <div className="a-sec-meta">
        <span className="a-sec-num">{num}</span>
        <span className="a-sec-kicker">{kicker}</span>
      </div>
      <h2 className="a-sec-title">{title}</h2>
      {lede ? <p className="a-sec-lede">{lede}</p> : null}
    </header>
  );
}

// Cursor "ink dot" that follows the pointer across the entire artboard.
// Adds the handcrafted, marginalia feeling without being a gimmick.
function ACursor({ rootRef }) {
  const dot = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    const el = dot.current;
    if (!root || !el) return;
    let raf = 0, x = 0, y = 0, tx = 0, ty = 0, visible = false;
    const onMove = (e) => {
      const r = root.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (!visible) { el.style.opacity = '1'; visible = true; }
    };
    const onLeave = () => { el.style.opacity = '0'; visible = false; };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    root.addEventListener('mousemove', onMove);
    root.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); root.removeEventListener('mousemove', onMove); root.removeEventListener('mouseleave', onLeave); };
  }, [rootRef]);
  return <div className="a-cursor" ref={dot} aria-hidden="true" />;
}

function AHero({ d }) {
  return (
    <section className="a-hero">
      <div className="a-hero-grid">
        <div className="a-hero-left">
          <div className="a-mono-row">
            <span>↳ portfolio · v.04</span>
            <span>{d.identity.coords}</span>
          </div>
          <h1 className="a-display">
            <span className="a-display-line">Jameson</span>
            <span className="a-display-line a-display-line--italic">Ford<span className="a-display-amp">.</span></span>
          </h1>
          <p className="a-hero-tag">{d.identity.tagline}</p>
          <div className="a-hero-meta">
            <span><em>Now</em>&nbsp;&nbsp;{d.identity.role}, {d.identity.company}</span>
            <span><em>Then</em>&nbsp;&nbsp;{d.identity.veteran}</span>
          </div>
        </div>
        <aside className="a-hero-right">
          <div className="a-stamp">
            <span className="a-stamp-r">RECEIVED</span>
            <span className="a-stamp-d">2026 · {d.identity.location}</span>
          </div>
          <ul className="a-hero-index">
            <li><span>01</span> About</li>
            <li><span>02</span> Case studies</li>
            <li><span>03</span> AI skills + builds</li>
            <li><span>04</span> Field notes</li>
            <li><span>05</span> Get in touch</li>
          </ul>
        </aside>
      </div>
      <div className="a-marquee" aria-hidden="true">
        <div className="a-marquee-track">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i}>HRSD · Managed Services · ServiceNow · Now Assist · Practice Building · AI in Delivery · Offshore Strategy · Executive Advisory · </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function AAbout({ d }) {
  return (
    <section className="a-about">
      <ASectionHead num="01" kicker="About the person, not the resume" title="A consulting director who actually came up through the queue." />
      <div className="a-about-body">
        <div className="a-about-prose">
          {d.about.long.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <ol className="a-pillars">
          {d.about.pillars.map((p) => (
            <li key={p.k} className="a-pillar">
              <span className="a-pillar-k">{p.k}</span>
              <h3>{p.label}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ACases({ d }) {
  return (
    <section className="a-cases">
      <ASectionHead num="02" kicker="Selected work · 2017—2026" title="Three practices, one operating philosophy." lede="Pick the case that matches your own situation. The shape of the work is more transferable than the logo on it." />
      <ol className="a-case-list">
        {d.cases.map((c, i) => (
          <li key={c.id} className="a-case">
            <div className="a-case-meta">
              <span className="a-case-year">{c.year}</span>
              <span className="a-case-org">{c.org}</span>
              <span className="a-case-role">{c.role}</span>
            </div>
            <div className="a-case-body">
              <span className="a-case-kicker">{c.kicker}</span>
              <h3 className="a-case-title">{c.title}</h3>
              <p className="a-case-summary">{c.summary}</p>
              <div className="a-case-stats">
                {c.stats.map((s, j) => (
                  <div className="a-case-stat" key={j}>
                    <span className="a-case-stat-v">{s.v}</span>
                    <span className="a-case-stat-l">{s.l}</span>
                  </div>
                ))}
              </div>
              <ul className="a-case-tags">
                {c.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <span className="a-case-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ASkillBlock({ s, style }) {
  // The "skill card style" tweak swaps how each skill is presented.
  // editorial = inline body with a left rule
  // manuscript = numbered with cap initials and serif quote
  // plate     = boxed plate with cobalt rule and stamped corner
  return (
    <article className={aCardClass(style)} data-skill={s.id}>
      <div className="a-skill-head">
        <div className="a-skill-mark" data-accent={s.accent}>
          <span>{s.codename[0]}</span>
        </div>
        <div className="a-skill-title">
          <div className="a-skill-codename">{s.codename}</div>
          <div className="a-skill-role">{s.role}</div>
        </div>
        {s.platform && <div className="a-skill-platform" data-kind={s.kind || 'skill'}>{s.platform}</div>}
      </div>
      <p className="a-skill-oneliner">“{s.one_liner}”</p>
      <p className="a-skill-problem">{s.problem}</p>
      {s.shots && (
        <div className="a-skill-shots">
          {s.shots.map((sh, i) => (
            <figure key={i} className="a-skill-shot">
              <img src={sh.src} alt={sh.caption} loading="lazy" />
              <figcaption>{sh.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="a-skill-grid">
        <div>
          <h5>What it does</h5>
          <ul>
            {s.capabilities.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
        <div className="a-skill-side">
          <div>
            <h5>Best for</h5>
            <p>{s.best_for}</p>
          </div>
          <div>
            <h5>Time saved</h5>
            <p className="a-skill-saves">{s.saves}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

// Tiny "Atlas" interactive demo — type a requirement, watch the story draft form.
function AAtlasDemo() {
  const samples = [
    'Users with HRSD admin access need a way to bulk-reassign cases when a coordinator goes on leave.',
    'The case form should auto-populate the requestor\'s manager and cost center on creation.',
    'Knowledge articles flagged for review more than 30 days should escalate to the KB owner.',
  ];
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState('idle');
  useEffect(() => {
    let t1, t2;
    if (phase === 'idle') {
      t1 = setTimeout(() => setPhase('drafting'), 1100);
    } else if (phase === 'drafting') {
      t2 = setTimeout(() => setPhase('done'), 1400);
    } else if (phase === 'done') {
      t1 = setTimeout(() => { setI((x) => (x + 1) % samples.length); setPhase('idle'); }, 4200);
    }
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [phase, i]);
  const req = samples[i];
  return (
    <div className="a-demo">
      <div className="a-demo-row">
        <div className="a-demo-col">
          <div className="a-demo-label">REQUIREMENT IN</div>
          <div className="a-demo-input">{req}</div>
        </div>
        <div className="a-demo-arrow" aria-hidden="true">
          <span className={phase === 'drafting' ? 'spin' : ''}>↻</span>
        </div>
        <div className="a-demo-col">
          <div className="a-demo-label">STORY OUT · Bilbo</div>
          <div className={'a-demo-output ' + (phase === 'done' ? 'is-done' : phase === 'drafting' ? 'is-drafting' : 'is-idle')}>
            {phase === 'idle' && <span className="a-demo-placeholder">Waiting for input…</span>}
            {phase === 'drafting' && <span className="a-demo-placeholder">Drafting story · Given/When/Then · tagging owner…</span>}
            {phase === 'done' && (
              <>
                <strong>As a</strong> HRSD coordinator, <strong>I want</strong> to bulk-reassign open cases <strong>so that</strong> coverage continues during planned leave.
                <div className="a-demo-ac">
                  <span>✓ Given an admin selects ≥2 open cases…</span>
                  <span>✓ When they choose a new owner from the active roster…</span>
                  <span>✓ Then case ownership, work notes, and SLA owner reassign atomically.</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ASkills({ d, cardStyle }) {
  return (
    <section className="a-skills">
      <ASectionHead num="03" kicker="Side projects · AI skills + builds" title="Three things I built — two skills, one app." lede="I build these for our own delivery practice and as proof-of-work for what the new wave of AI tooling can actually ship. Take any of them." />
      <div className="a-skills-list">
        {d.skills.map((s) => <ASkillBlock key={s.id} s={s} style={cardStyle} />)}
      </div>
      <div className="a-demo-wrap">
        <div className="a-demo-kicker">Try Bilbo · live (looping demo)</div>
        <AAtlasDemo />
      </div>
    </section>
  );
}

function AWriting({ d }) {
  return (
    <section className="a-writing">
      <ASectionHead num="04" kicker="Field notes" title="Writing for the people in the queue with me." />
      <ul className="a-writing-list">
        {d.writing.map((w) => (
          <li key={w.id} className="a-writing-item">
            <div className="a-writing-meta">
              <span>{w.date}</span>
              <span>{w.kind}</span>
              <span>{w.readtime}</span>
            </div>
            <h3 className="a-writing-title">{w.title}</h3>
            <p className="a-writing-dek">{w.dek}</p>
            <span className="a-writing-arrow" aria-hidden="true">→</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AContact({ d }) {
  return (
    <section className="a-contact">
      <ASectionHead num="05" kicker="If the work resonates" title="Email finds me fastest." />
      <div className="a-contact-grid">
        <div>
          <ul className="a-contact-links">
            {d.links.map((l) => (
              <li key={l.label}>
                <span className="a-contact-l">{l.label}</span>
                <a href={l.href} className="a-contact-h">{l.handle}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="a-contact-side">
          <div className="a-contact-cert">
            <h5>Certifications</h5>
            <ul>
              {d.certs.map((c) => (
                <li key={c.name}><strong>{c.name}</strong><span>{c.org}</span><em>{c.year}</em></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <footer className="a-foot">
        <span>© 2026 Jameson Ford</span>
        <span className="a-foot-mid">Set in Newsreader &amp; Public Sans · JetBrains Mono</span>
        <span>Built in evenings, like everything good.</span>
      </footer>
    </section>
  );
}

// eslint-disable-next-line no-unused-vars
function DirectionA({ palette, cardStyle }) {
  const rootRef = useRef(null);
  const d = window.PORTFOLIO_DATA;
  const pal = A_PALETTES[palette] || A_PALETTES.cream;
  const cs = A_CARD_STYLES.includes(cardStyle) ? cardStyle : 'editorial';
  const styleVars = {
    '--a-paper': pal.paper,
    '--a-ink':   pal.ink,
    '--a-muted': pal.muted,
    '--a-rule':  pal.rule,
    '--a-accent': pal.accent,
    '--a-wash':  pal.wash,
    '--a-warm':  pal.warm,
  };
  return (
    <div className="a-root" ref={rootRef} style={styleVars}>
      <ACursor rootRef={rootRef} />
      <div className="a-nav">
        <span className="a-nav-mark">{d.identity.initials}</span>
        <span className="a-nav-sep">·</span>
        <span className="a-nav-name">{d.identity.name}</span>
        <span className="a-nav-spacer" />
        <span className="a-nav-time">{d.identity.timezone}</span>
        <span className="a-nav-dot" aria-hidden="true" />
        <span className="a-nav-status">Open to advisory conversations</span>
      </div>
      <AHero d={d} />
      <AAbout d={d} />
      <ACases d={d} />
      <ASkills d={d} cardStyle={cs} />
      <AWriting d={d} />
      <AContact d={d} />
    </div>
  );
}

window.DirectionA = DirectionA;
