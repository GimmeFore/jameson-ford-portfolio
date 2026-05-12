/* global React */
// direction-b.jsx — "Service Console"
// Cool deep ink "operator console". Mono-forward. Electric blue accent.

const { useEffect, useRef, useState } = React;

const B_PALETTES = {
  ink: { bg: '#0c1320', surface: '#131c2c', line: 'rgba(255,255,255,0.08)', text: '#dde4ee', mute: '#7b8699', accent: '#5b8dff', warm: '#e3a26b', ok: '#5fd1a6' },
  slate: { bg: '#0e1620', surface: '#172230', line: 'rgba(255,255,255,0.08)', text: '#e4eaf2', mute: '#7e8a9a', accent: '#3b82f6', warm: '#f0b070', ok: '#4ad296' },
  midnight: { bg: '#080d18', surface: '#101723', line: 'rgba(255,255,255,0.07)', text: '#d6deeb', mute: '#6e7a8c', accent: '#7aa7ff', warm: '#dca070', ok: '#5fd1a6' },
  daylight: { bg: '#eef1f6', surface: '#ffffff', line: 'rgba(10,22,40,0.10)', text: '#10202f', mute: '#5a6470', accent: '#1f4ed8', warm: '#c9603a', ok: '#1f8a5b' }
};

const B_CARD_STYLES = ['terminal', 'panel', 'card'];

// Status indicator dot used throughout the console.
function BDot({ kind = 'ok' }) {
  return <span className={'b-dot b-dot--' + kind} aria-hidden="true" />;
}

// Soft trailing cursor — a square reticle, fitting the operator aesthetic.
function BCursor({ rootRef }) {
  const dot = useRef(null);
  useEffect(() => {
    const root = rootRef.current;const el = dot.current;
    if (!root || !el) return;
    let raf = 0,x = 0,y = 0,tx = 0,ty = 0,vis = false;
    const onMove = (e) => {
      const r = root.getBoundingClientRect();
      tx = e.clientX - r.left;ty = e.clientY - r.top;
      if (!vis) {el.style.opacity = '1';vis = true;}
    };
    const onLeave = () => {el.style.opacity = '0';vis = false;};
    const tick = () => {
      x += (tx - x) * 0.22;y += (ty - y) * 0.22;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    root.addEventListener('mousemove', onMove);
    root.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);
    return () => {cancelAnimationFrame(raf);root.removeEventListener('mousemove', onMove);root.removeEventListener('mouseleave', onLeave);};
  }, [rootRef]);
  return <div className="b-cursor" ref={dot} aria-hidden="true" />;
}

// Console-style nav bar across the top.
function BTopbar({ d }) {
  const [hhmm, setHHMM] = useState(() =>
  new Date().toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour12: false, hour: '2-digit', minute: '2-digit' })
  );
  useEffect(() => {
    const i = setInterval(() => {
      setHHMM(new Date().toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour12: false, hour: '2-digit', minute: '2-digit' }));
    }, 30000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="b-topbar">
      <div className="b-topbar-l">
        <span className="b-glyph">◆</span>
        <span className="b-topbar-name">{d.identity.name}</span>
        <span className="b-topbar-sep">/</span>
        <span className="b-topbar-role">{d.identity.role}</span>
      </div>
      <div className="b-topbar-r">
        <span><BDot kind="ok" /> on-shift</span>
        <span>{hhmm} {d.identity.timezone}</span>
        <span>v.04 · 2026.05</span>
      </div>
    </div>);

}

function BHero({ d }) {
  return (
    <section className="b-hero" style={{ fontSize: "13px" }}>
      <div className="b-hero-grid">
        <div className="b-hero-main">
          <div className="b-eyebrow">
            <span className="b-eyebrow-tag">PORTFOLIO</span>
            <span className="b-eyebrow-sep">·</span>
            <span>Operator console · authenticated · read-only</span>
          </div>
          <h1 className="b-h1">
            <span>Twenty years</span>
            <span>in service delivery —</span>
            <span>every boom, <em>every shift.</em></span>
          </h1>
          <p className="b-lede">From the offshoring wave to ITIL adoption, SaaS platforms, mobile self-service, conversational AI, and now agentic delivery... I have led teams through each one. Today I run advisory & managed services while building AI skills and tools that help teams keep up with the next shift.

          </p>
          <div className="b-hero-cta">
            <a href="#contact" className="b-btn b-btn--solid">Get in touch <span>↗</span></a>
            <a href="#skills" className="b-btn b-btn--ghost">See the skills</a>
          </div>
        </div>

        <aside className="b-hero-side">
          <div className="b-panel">
            <div className="b-panel-head"><span>STATUS · CURRENT</span><BDot kind="ok" /></div>
            <dl className="b-kv">
              <div><dt>Role</dt><dd>{d.identity.role}</dd></div>
              <div><dt>Org</dt><dd>{d.identity.company}</dd></div>
              <div><dt>Sector</dt><dd>ServiceNow / HRSD / ITSM</dd></div>
              <div><dt>Base</dt><dd>{d.identity.location}</dd></div>
              <div><dt>Veteran</dt><dd>{d.identity.veteran}</dd></div>
            </dl>
          </div>
          <div className="b-panel b-panel--compact">
            <div className="b-panel-head"><span>UPTIME</span><span className="b-mono-sm">20 yrs · CS &amp; Service Delivery</span></div>
            <div className="b-uptime">
              {Array.from({ length: 20 }).map((_, i) =>
              <span key={i} className="b-uptime-tick" data-on={i < 20 ? 1 : 0}>{i + 2006}</span>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>);

}

function BAbout({ d }) {
  return (
    <section className="b-about" id="about">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 01</span>
        <h2>About</h2>
        <span className="b-sec-meta">read · 90 sec</span>
      </div>
      <div className="b-about-grid">
        <div className="b-about-prose">
          {d.about.long.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="b-pillars">
          {d.about.pillars.map((p) =>
          <article key={p.k} className="b-pillar">
              <header><span className="b-pillar-k">{p.k}</span><h3>{p.label}</h3></header>
              <p>{p.body}</p>
            </article>
          )}
        </div>
      </div>
    </section>);

}

function BCases({ d }) {
  const [active, setActive] = useState(d.cases[0].id);
  const cur = d.cases.find((c) => c.id === active);
  return (
    <section className="b-cases" id="work">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 05</span>
        <h2>Selected work</h2>
        <span className="b-sec-meta">2017 — 2026</span>
      </div>
      <div className="b-cases-grid">
        <nav className="b-case-nav">
          {d.cases.map((c, i) =>
          <button
            key={c.id}
            className={'b-case-tab' + (c.id === active ? ' is-active' : '')}
            onClick={() => setActive(c.id)}>
            
              <span className="b-case-tab-i">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <span className="b-case-tab-org">{c.org}</span>
                <span className="b-case-tab-role">{c.role}</span>
              </div>
              <span className="b-case-tab-year">{c.year.split(' ')[0]}</span>
            </button>
          )}
        </nav>
        <article className="b-case-detail">
          <div className="b-case-kicker">{cur.kicker}</div>
          <h3 className="b-case-title">{cur.title}</h3>
          <p className="b-case-summary">{cur.summary}</p>
          <div className="b-case-stats">
            {cur.stats.map((s, j) =>
            <div className="b-case-stat" key={j}>
                <span className="b-case-stat-v">{s.v}</span>
                <span className="b-case-stat-l">{s.l}</span>
              </div>
            )}
          </div>
          <ul className="b-case-tags">
            {cur.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </article>
      </div>
    </section>);

}

function BAi({ d }) {
  const ai = d.ai;
  const [lane, setLane] = useState(ai.lanes[0].id);
  const cur = ai.lanes.find((l) => l.id === lane);
  return (
    <section className="b-ai" id="ai">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 02</span>
        <h2>AI is the work.</h2>
        <span className="b-sec-meta">receipts · not slides</span>
      </div>
      <p className="b-ai-thesis">{ai.thesis}</p>
      <div className="b-ai-pov">
        {ai.pov.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      <div className="b-ai-principles">
        {ai.principles.map((p) =>
        <article key={p.k} className="b-ai-principle">
            <header><span>{p.k}</span><h3>{p.title}</h3></header>
            <p>{p.body}</p>
          </article>
        )}
      </div>

      <div className="b-ai-lanes">
        <div className="b-ai-lanes-head">
          <span className="b-mono-sm">WHERE THE WORK LIVES</span>
          <div className="b-ai-lanes-tabs">
            {ai.lanes.map((l) =>
            <button
              key={l.id}
              onClick={() => setLane(l.id)}
              className={'b-ai-lanes-tab' + (l.id === lane ? ' is-active' : '')}>
              
                {l.title}
                <em>· {l.status}</em>
              </button>
            )}
          </div>
        </div>
        <ul className="b-ai-lane-items">
          {cur.items.map((it, i) =>
          <li key={i}>
              <span className={'b-ai-state b-ai-state--' + it.state}>{it.state}</span>
              <div>
                <div className="b-ai-item-label">{it.label}</div>
                <div className="b-ai-item-meta">{it.meta}</div>
              </div>
            </li>
          )}
        </ul>
      </div>

      <div className="b-ai-arc">
        <div className="b-ai-arc-head">
          <span className="b-mono-sm">{ai.arc.kicker}</span>
          <span className="b-mono-sm b-ai-arc-marker">CHAPTERS · 06 / 06 →</span>
        </div>
        <p className="b-ai-arc-note">{ai.arc.note}</p>
        <ol className="b-ai-arc-list">
          {ai.arc.chapters.map((c, i) =>
          <li key={c.k} className={'b-ai-arc-chapter' + (i === ai.arc.chapters.length - 1 ? ' is-now' : '')}>
              <div className="b-ai-arc-rail">
                <span className="b-ai-arc-k">{c.k}</span>
                <span className="b-ai-arc-range">{c.range}</span>
                <span className="b-ai-arc-tag">{c.tag}</span>
                <span className="b-ai-arc-dot" />
              </div>
              <div className="b-ai-arc-body">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <ul className="b-ai-arc-stack">
                  {c.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </li>
          )}
        </ol>
      </div>
    </section>);

}

// Atlas demo — ported from Direction A, dressed in Direction B's operator skin.
// Looping: input requirement → drafting → formatted story out.
function BAtlasDemo() {
  const samples = [
  'Users with HRSD admin access need a way to bulk-reassign cases when a coordinator goes on leave.',
  'The case form should auto-populate the requestor\'s manager and cost center on creation.',
  'Knowledge articles flagged for review more than 30 days should escalate to the KB owner.'];

  const stories = [
  {
    role: 'HRSD coordinator',
    want: 'to bulk-reassign open cases',
    so: 'coverage continues during planned leave',
    ac: [
    'Given an admin selects ≥2 open cases',
    'When they choose a new owner from the active roster',
    'Then case ownership, work notes, and SLA owner reassign atomically']

  },
  {
    role: 'case requestor',
    want: 'to skip entering manager and cost-center fields',
    so: 'I can submit cases without HR-data lookups',
    ac: [
    'Given a user with a populated HR profile creates a case',
    'When the case form initialises',
    'Then manager and cost center auto-fill from the latest HR record']

  },
  {
    role: 'KB owner',
    want: 'to be alerted on stale review flags',
    so: 'knowledge does not drift past 30 days',
    ac: [
    'Given an article is flagged "Needs review"',
    'When the flag age exceeds 30 days',
    'Then the KB owner is notified and an escalation task is opened']

  }];

  const [i, setI] = useState(0);
  const [phase, setPhase] = useState('idle');
  useEffect(() => {
    let t1, t2;
    if (phase === 'idle') t1 = setTimeout(() => setPhase('drafting'), 1100);else
    if (phase === 'drafting') t2 = setTimeout(() => setPhase('done'), 1400);else
    if (phase === 'done') t1 = setTimeout(() => {setI((x) => (x + 1) % samples.length);setPhase('idle');}, 4400);
    return () => {clearTimeout(t1);clearTimeout(t2);};
  }, [phase, i]);
  const story = stories[i];
  return (
    <div className="b-atlas">
      <div className="b-atlas-row">
        <div className="b-atlas-col">
          <div className="b-atlas-label"><BDot kind="warn" /> REQUIREMENT IN</div>
          <div className="b-atlas-input">{samples[i]}</div>
        </div>
        <div className="b-atlas-arrow" aria-hidden="true">
          <span className={phase === 'drafting' ? 'b-spin' : ''}>↻</span>
          <em>{phase === 'idle' ? 'queued' : phase === 'drafting' ? 'drafting…' : 'ready'}</em>
        </div>
        <div className="b-atlas-col">
          <div className="b-atlas-label"><BDot kind="ok" /> STORY OUT · Bilbo</div>
          <div className={'b-atlas-out is-' + phase}>
            {phase !== 'done' ?
            <span className="b-atlas-placeholder">{phase === 'drafting' ? 'Drafting story · tagging owner · generating AC…' : 'Waiting for input…'}</span> :

            <>
                <div className="b-atlas-story">
                  <span className="b-atlas-kw">As a</span> {story.role},{' '}
                  <span className="b-atlas-kw">I want</span> {story.want}{' '}
                  <span className="b-atlas-kw">so that</span> {story.so}.
                </div>
                <ul className="b-atlas-ac">
                  {story.ac.map((line, k) =>
                <li key={k}><span>✓</span>{line}</li>
                )}
                </ul>
              </>
            }
          </div>
        </div>
      </div>
    </div>);

}

// Rose's interactive "before/after" timeline demo (kept for reference).
function BRoseDemo() {
  const [stage, setStage] = useState(0); // 0=before, 1=rebaselining, 2=after
  useEffect(() => {
    const i = setInterval(() => setStage((s) => (s + 1) % 3), 2800);
    return () => clearInterval(i);
  }, []);
  const tasks = [
  { name: 'Discovery', d1: [0, 2], d2: [0, 2] },
  { name: 'Design', d1: [2, 5], d2: [2, 5] },
  { name: 'Build · Cases', d1: [5, 9], d2: [5, 10] },
  { name: 'Build · KB', d1: [6, 10], d2: [7, 11] },
  { name: 'UAT', d1: [10, 12], d2: [11, 13] },
  { name: 'Go-live', d1: [12, 13], d2: [13, 14] }];

  const total = 14;
  return (
    <div className="b-rose">
      <div className="b-rose-head">
        <span>BEFORE</span>
        <span className={'b-rose-arrow' + (stage === 1 ? ' is-active' : '')}>──→  Gandalf re-baselines  ──→</span>
        <span>AFTER</span>
      </div>
      <div className="b-rose-grid">
        <ul className="b-rose-tasks">
          {tasks.map((t, i) => {
            const span = stage === 0 ? t.d1 : t.d2;
            const left = span[0] / total * 100;
            const width = (span[1] - span[0]) / total * 100;
            const moved = stage === 2 && (t.d2[0] !== t.d1[0] || t.d2[1] !== t.d1[1]);
            return (
              <li key={i} className={'b-rose-task' + (moved ? ' is-moved' : '')}>
                <span className="b-rose-task-l">{t.name}</span>
                <div className="b-rose-track">
                  <div className="b-rose-bar" style={{ left: left + '%', width: width + '%' }} />
                </div>
              </li>);

          })}
        </ul>
        <div className="b-rose-axis">
          {Array.from({ length: total + 1 }).map((_, i) =>
          <span key={i}>W{String(i).padStart(2, '0')}</span>
          )}
        </div>
      </div>
      <div className="b-rose-changelog">
        <div className="b-rose-changelog-h">CHANGE LOG · Gandalf</div>
        {stage === 0 && <p className="b-rose-changelog-p">— Holiday week W11 introduced. Awaiting plan refresh.</p>}
        {stage === 1 && <p className="b-rose-changelog-p">⟳ Re-baselining 6 tasks. Holding go-live as latest constraint…</p>}
        {stage === 2 &&
        <p className="b-rose-changelog-p">
            <span>✓ Build · KB pushed +1w to cover holiday</span>
            <span>✓ UAT compressed by 1w · loading verified</span>
            <span>✓ Go-live held at W14 · critical path intact</span>
          </p>
        }
      </div>
    </div>);

}

function BSkillCard({ s, style }) {
  return (
    <article className={'b-skill b-skill--' + style} data-skill={s.id}>
      <header className="b-skill-head">
        <div className="b-skill-id">
          <span className="b-skill-id-mark">{s.codename[0]}</span>
          <div>
            <div className="b-skill-name">{s.codename}</div>
            <div className="b-skill-role">{s.role}</div>
          </div>
        </div>
        {s.platform && <div className="b-skill-platform" data-kind={s.kind || 'skill'}>{s.platform}</div>}
      </header>
      <p className="b-skill-line">{s.one_liner}</p>
      <p className="b-skill-problem">{s.problem}</p>
      {s.shots &&
      <div className="b-skill-shots">
          {s.shots.map((sh, i) =>
        <figure key={i} className="b-skill-shot">
              <img src={sh.src} alt={sh.caption} loading="lazy" />
              <figcaption>{sh.caption}</figcaption>
            </figure>
        )}
        </div>
      }
      <div className="b-skill-grid">
        <div>
          <div className="b-skill-h5">CAPABILITIES</div>
          <ul>
            {s.capabilities.map((c, i) => <li key={i}><span>›</span>{c}</li>)}
          </ul>
        </div>
        <div className="b-skill-side">
          <div className="b-skill-meta">
            <div className="b-skill-h5">BEST FOR</div>
            <p>{s.best_for}</p>
          </div>
          <div className="b-skill-meta">
            <div className="b-skill-h5">TIME SAVED</div>
            <p className="b-skill-saves">{s.saves}</p>
          </div>
        </div>
      </div>
    </article>);

}

function BSkills({ d, cardStyle }) {
  return (
    <section className="b-skills" id="skills">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 03</span>
        <h2>AI skills + builds · receipts attached</h2>
        <span className="b-sec-meta">3 shipped · open to share</span>
      </div>
      <p className="b-skills-lede">These are after-hours builds — shaped by the delivery pain points my team kept running into, and by curiosity about what the new wave of AI tooling can actually ship. Gandalf and Bilbo run inside Claude; Kydos was built end-to-end with ServiceNow’s Build Agent.

      </p>
      <div className="b-skills-list">
        {d.skills.map((s) => <BSkillCard key={s.id} s={s} style={cardStyle} />)}
      </div>
      <div className="b-rose-wrap">
        <div className="b-rose-kicker"><BDot kind="warn" /> Live demo · Bilbo requirement → user story (loops)</div>
        <BAtlasDemo />
      </div>
    </section>);

}

function BServiceNow({ d }) {
  const sn = d.servicenow;
  const [tab, setTab] = useState('credentials');
  const fmt = (iso) => {
    const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return iso;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[parseInt(m[2], 10) - 1]} ${parseInt(m[3], 10)}, ${m[1]}`;
  };
  const list =
  tab === 'credentials' ? sn.credentials :
  tab === 'accreditations' ? sn.accreditations :
  sn.badges;
  return (
    <section className="b-sn" id="servicenow">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 04</span>
        <h2>ServiceNow dossier</h2>
        <span className="b-sec-meta">platform · pulled from Now Learning</span>
      </div>
      <p className="b-sn-summary">{sn.summary}</p>

      <div className="b-sn-counts">
        <div><span className="b-sn-count-v">{sn.counts.skills}</span><span className="b-sn-count-l">top skills</span></div>
        <div><span className="b-sn-count-v">{sn.counts.credentials}</span><span className="b-sn-count-l">credentials</span></div>
        <div><span className="b-sn-count-v">{sn.counts.accreditations}</span><span className="b-sn-count-l">accreditations</span></div>
        <div><span className="b-sn-count-v">{sn.counts.badges}</span><span className="b-sn-count-l">badges earned</span></div>
      </div>

      <div className="b-sn-skills-block">
        <div className="b-mono-sm b-sn-block-head">HIGHLIGHTED SKILLS · top 10</div>
        <ul className="b-sn-skills">
          {sn.skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </div>

      <div className="b-sn-tabs">
        {[
        { id: 'credentials', label: 'Credentials', n: sn.credentials.length },
        { id: 'accreditations', label: 'Accreditations', n: sn.accreditations.length },
        { id: 'badges', label: 'Badges', n: `${sn.badges.length}+` }].
        map((t) =>
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className={'b-sn-tab' + (tab === t.id ? ' is-active' : '')}>
          
            {t.label} <em>{t.n}</em>
          </button>
        )}
      </div>

      <ul className={'b-sn-list b-sn-list--' + tab}>
        {list.map((item, i) =>
        <li key={i} className="b-sn-row">
            <span className="b-sn-mark" aria-hidden="true">
              <span />
            </span>
            <div className="b-sn-mid">
              {item.tier && <span className="b-sn-tier">{item.tier}</span>}
              <span className="b-sn-name">{item.name}</span>
            </div>
            <span className="b-sn-date">{fmt(item.date)}</span>
          </li>
        )}
      </ul>
    </section>);

}

function BWriting({ d }) {
  return (
    <section className="b-writing" id="notes">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 06</span>
        <h2>Field notes</h2>
        <span className="b-sec-meta">writing · agencies + AI</span>
      </div>
      <ul className="b-writing-list">
        {d.writing.map((w, i) =>
        <li key={w.id} className="b-writing-row">
            <a className="b-writing-link" href={w.href} target="_blank" rel="noopener noreferrer">
              <span className="b-writing-i">{String(i + 1).padStart(2, '0')}</span>
              <div className="b-writing-mid">
                <div className="b-writing-meta">
                  <span>{w.date}</span>
                  <span className="b-writing-kind">{w.kind}</span>
                  <span>{w.readtime}</span>
                </div>
                <h3>{w.title}</h3>
                <p>{w.dek}</p>
              </div>
              <span className="b-writing-arrow">↗</span>
            </a>
          </li>
        )}
      </ul>
    </section>);

}

function BContact({ d }) {
  return (
    <section className="b-contact" id="contact">
      <div className="b-sec-head">
        <span className="b-sec-rail">§ 07</span>
        <h2>Get in touch</h2>
        <span className="b-sec-meta">advisory · co-delivery · skills</span>
      </div>
      <div className="b-contact-grid">
        <div className="b-contact-main">
          <p className="b-contact-line">If you run a high functioning team and want to compare notes on managed services, AI strategy, or how to scale offshore without losing your identity — I am always available to talk.

          </p>
          <ul className="b-contact-links">
            {d.links.map((l) =>
            <li key={l.label}>
                <span>{l.label}</span>
                <a href={l.href}>{l.handle}<em>↗</em></a>
              </li>
            )}
          </ul>
        </div>
        <aside className="b-contact-side">
          <div className="b-panel">
            <div className="b-panel-head"><span>CERTIFICATIONS</span><span className="b-mono-sm">verified</span></div>
            <ul className="b-cert">
              {d.certs.map((c) =>
              <li key={c.name}>
                  <span className="b-cert-n">{c.name}</span>
                  <span className="b-cert-o">{c.org}</span>
                  <span className="b-cert-y">{c.year}</span>
                </li>
              )}
            </ul>
          </div>
        </aside>
      </div>
      <footer className="b-foot">
        <span>// end of feed</span>
        <span>© 2026 J. Ford · operator console v.04</span>
        <span>{d.identity.coords}</span>
      </footer>
    </section>);

}

// eslint-disable-next-line no-unused-vars
function DirectionB({ palette, cardStyle }) {
  const rootRef = useRef(null);
  const d = window.PORTFOLIO_DATA;
  const pal = B_PALETTES[palette] || B_PALETTES.ink;
  const cs = B_CARD_STYLES.includes(cardStyle) ? cardStyle : 'terminal';
  const styleVars = {
    '--b-bg': pal.bg,
    '--b-surface': pal.surface,
    '--b-line': pal.line,
    '--b-text': pal.text,
    '--b-mute': pal.mute,
    '--b-accent': pal.accent,
    '--b-warm': pal.warm,
    '--b-ok': pal.ok
  };
  return (
    <div className="b-root" ref={rootRef} style={styleVars}>
      <BCursor rootRef={rootRef} />
      <BTopbar d={d} />
      <BHero d={d} />
      <BAbout d={d} />
      <BAi d={d} />
      <BSkills d={d} cardStyle={cs} />
      <BServiceNow d={d} />
      <BCases d={d} />
      <BWriting d={d} />
      <BContact d={d} />
    </div>);

}

window.DirectionB = DirectionB;