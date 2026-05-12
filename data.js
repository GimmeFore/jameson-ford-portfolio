// data.js — shared content for both portfolio directions
// Single source of truth so swapping copy stays consistent across A/B.

window.PORTFOLIO_DATA = {
  identity: {
    name: 'Jameson Ford',
    initials: 'JF',
    role: 'Director of Consulting, Managed Services',
    company: 'Stridepath Consulting',
    location: 'Aurora, IL',
    tagline: 'Twenty years in service delivery — every boom, every shift.',
    coords: '41.7606° N · 88.3201° W',
    timezone: 'CT · UTC−6',
    email: 'jameson_ford@comcast.net',
    phone: '+1 630.201.4271',
    linkedin: 'linkedin.com/in/jamesonford',
    veteran: 'USAF · 2003–2007 · Iraq',
  },

  // First-person voice, written like he's actually in the room.
  about: {
    short:
      'I run the PATH Forward managed-services practice at StridePath. Before that I built three other ServiceNow practices from the ground up. The throughline is the same: build something repeatable, keep the team healthy, give the customer a reason to renew.',
    long: [
      'I grew up in the support queue. Started as a customer support analyst answering tickets in 2011, made my way through senior consultant, director, and VP roles, and somewhere along the line learned that the boring parts of service delivery... the locked release cycles, the capacity math, the weekly one-on-ones - are where customer love is actually built.',
      'These days I lead a highly productive Advisory & Managed Services team. The work I get up for is the same work I have always loved: making customers\' lives easier and helping fellow service implementers win their hours back. Pricing, utilization, hiring, mentoring - the gears that keep delivery humming - plus a lot of time helping C-suites figure out what AI in in their business should actually mean for their roadmap.',
      'On nights and weekends I build small AI skills and tools across multiple verticals... aimed at making teams faster and customers happier. Two of them are below. They\'re not products. They\'re tools my team uses, that other consulting agencies are welcome to steal.',
    ],
    pillars: [
      { k: '01', label: 'Practice building', body: 'Built ServiceNow customer support from $0 to $5M ARR in three years at MajorKey. Currently scaling PATH Forward across three service tiers.' },
      { k: '02', label: 'Global delivery', body: 'Run cross-functional teams across the US, India, and Argentina. Comfortable across timezones, time-and-materials, and fixed-fee.' },
      { k: '03', label: 'AI in services', body: 'Driving Now Assist adoption, agentic workflows, and knowledge automation — pragmatically, not performatively.' },
      { k: '04', label: 'Executive advisory', body: 'Trusted with platform-strategy conversations across utilities, financial services, higher education, healthcare, logistics, federal cybersecurity, and humanitarian non-profits.' },
    ],
  },

  // Three case studies pulled from real wins. Numbers are his.
  cases: [
    {
      id: 'path-forward',
      year: '2024 — Present',
      org: 'Stridepath Consulting',
      role: 'Director, Managed Services',
      title: 'Locked the release cycle. Found the margin.',
      kicker: 'PATH Forward · Managed Services',
      summary:
        'Inherited a managed-services practice that was profitable but unpredictable. Reworked the operating cadence around a fixed monthly release window, formal case-unit capacity planning, and tier-aware pricing — then handed each delivery manager a number they could actually hit.',
      stats: [
        { v: '3', l: 'service tiers shipped' },
        { v: 'FY26', l: 'utilization & revenue targets locked' },
        { v: '8', l: 'enterprise accounts advised at the C-suite' },
      ],
      tags: ['HRSD', 'ITSM', 'Now Assist', 'P&L', 'Capacity planning'],
    },
    {
      id: 'integrations',
      year: '2022',
      org: 'MajorKey Technologies',
      role: 'VP Resourcing & Global Operations',
      title: 'Three acquisitions. One delivery org.',
      kicker: 'M&A integration · Margin record',
      summary:
        'Merged three acquired delivery orgs into one without dropping customer continuity. Rebuilt the resourcing model around a global capacity pool and a co-delivery pipeline with CDW and PwC. Department closed the year with the highest profit margin in company history.',
      stats: [
        { v: '3', l: 'integrations, zero churn' },
        { v: 'Record', l: 'department margin' },
        { v: '2', l: 'Big-4 / GSI co-delivery partnerships stood up' },
      ],
      tags: ['M&A', 'Resource strategy', 'CDW', 'PwC'],
    },
    {
      id: 'enterprise-support',
      year: '2017 — 2021',
      org: 'MajorKey Technologies',
      role: 'Director of Global Managed Services',
      title: 'Zero to five million in three years.',
      kicker: 'ServiceNow Enterprise Support · From scratch',
      summary:
        'Pioneered the company\'s ServiceNow customer support practice from a blank page. Wrote the go-to-market, hired across the US, India, and Argentina, established the standards, and grew the ServiceNow line to $5M ARR in 36 months while landing the company\'s highest CSAT on record.',
      stats: [
        { v: '$5M', l: 'ARR in 36 months' },
        { v: '#1', l: 'CSAT in company history' },
        { v: '3 geos', l: 'US · India · Argentina' },
      ],
      tags: ['Practice build', 'Offshore', 'Customer success', 'GTM'],
    },
  ],

  // The skills, copy-edited so a consulting-agency owner immediately knows
  // what they do and what they save.
  skills: [
    {
      id: 'rose',
      codename: 'Gandalf',
      role: 'Project Management Assistant',
      one_liner: 'Builds and restructures delivery timelines from spreadsheets and Google Sheets.',
      problem:
        'PMs spend hours rebuilding the same timeline every time scope shifts, holidays land mid-sprint, or a resource changes. Gandalf reads the sheet, understands the dependencies, and gives back a cleaned, re-baselined plan.',
      capabilities: [
        'Reads existing sheet structure — milestones, owners, dependencies, holidays.',
        'Re-baselines around new constraints (a slipped task, a swapped resource, a fixed go-live).',
        'Outputs back into the original sheet format, with a change-log explaining what moved and why.',
        'Flags critical-path risk and unrealistic loading before the PM does.',
      ],
      best_for: 'Agencies with 10+ active fixed-fee engagements.',
      saves: '~4 hrs per PM, per week',
      stage: 'In use at StridePath',
      accent: 'rose',
      platform: 'Claude skill',
      kind: 'skill',
    },
    {
      id: 'atlas',
      codename: 'Bilbo',
      role: 'Story Writing Assistant',
      one_liner: 'Turns raw requirements into well-formed user stories ready for grooming.',
      problem:
        'BA teams burn cycles translating SOW language and stakeholder transcripts into the team\'s story format. Bilbo drafts the story, the acceptance criteria, and the test-case scaffold from whatever input you have.',
      capabilities: [
        'Accepts SOW excerpts, meeting notes, or bullet-point requirements.',
        'Drafts user stories in your team\'s preferred format (Connextra, job-story, custom).',
        'Generates acceptance criteria using Given/When/Then.',
        'Tags each story with suggested complexity, dependencies, and likely owner.',
      ],
      best_for: 'BA leads who own backlog hygiene across multiple workstreams.',
      saves: '~30 min per story, ~60% of the drafting time',
      stage: 'In use at StridePath',
      accent: 'sky',
      platform: 'Claude skill',
      kind: 'skill',
    },
    {
      id: 'kydos',
      codename: 'Kydos',
      role: 'Employee Recognition App · ServiceNow',
      one_liner: 'A wallet-and-feed kudos system, built end-to-end with ServiceNow\'s Build Agent.',
      problem:
        'I wanted to push ServiceNow\'s Build Agent against something real — an app that touches HR, third-party APIs, and a transactional points economy — to see where the agent shines and where it still needs a human hand. Kydos is the result: an employee recognition app where teammates spend points, claim kudos, and react with Giphy, while sensitive HR data stays untouched.',
      capabilities: [
        'HR-Profile-gated wallets — only active employees with an HR profile get a wallet; terminated profiles freeze automatically.',
        'Points-to-give and points-to-spend split, so recognition can\'t be hoarded and rewards have a separate budget.',
        'Giphy integration on the give-kudos flow, with a feed that supports reactions and threaded recognition.',
        'Admin dashboard — active / frozen / closed wallets, points allocated, redeemed, remaining, and top givers/receivers leaderboards.',
        'Built without pulling sensitive HR fields across the boundary — a deliberate constraint to test the agent\'s data-handling discipline.',
      ],
      best_for: 'ServiceNow teams curious where Build Agent is production-ready vs. where it still needs supervision.',
      saves: 'Real proof of what the Build Agent can ship end-to-end',
      stage: 'Live in personal dev instance',
      accent: 'amber',
      platform: 'ServiceNow · Build Agent',
      kind: 'app',
      shots: [
        { src: 'uploads/pasted-1778464926495-0.png', caption: 'KYDOS Admin Dashboard · wallet states, points flow, top givers/receivers.' },
        { src: 'uploads/pasted-1778464939156-0.png', caption: 'KYDOS Feed · give / claim flow with Giphy reactions and split wallets.' },
      ],
    },
  ],

  // Two short posts so the section reads like a real blog, not a stub.
  writing: [
    {
      id: 'ai-needs-hi',
      date: 'Jan 2026',
      kind: 'Stridepath blog',
      readtime: '3 min',
      title: 'AI Needs HI (Especially on ServiceNow).',
      dek: 'Somewhere in the rush to adopt AI on the Now Platform, we risk losing the thing that actually makes these experiences work: HI — Human Intelligence and Human Interaction. A case for AI that augments, not replaces.',
      href: 'https://stridepath.com/ai-needs-hi/',
    },
    {
      id: 'ams-age-of-ai',
      date: 'Sep 2025',
      kind: 'Stridepath blog',
      readtime: '3 min',
      title: 'Managed Services in the Age of AI: why the future belongs to AI practitioners.',
      dek: 'From babysitting servers to training digital coworkers. Why AMS is evolving from platform-driven to AI-practitioner-driven — and the roles that will define the next era.',
      href: 'https://stridepath.com/managed-services-in-the-age-of-ai/',
    },
    {
      id: 'va-genai-share',
      date: 'Apr 2025',
      kind: 'LinkedIn share',
      readtime: '2 min',
      title: 'Field share · ServiceNow Virtual Agent + Gen AI.',
      dek: 'A short take from the LinkedIn feed on where Virtual Agent and Gen AI are landing in real customer environments — and where they are not yet.',
      href: 'https://www.linkedin.com/posts/jamesonford_servicenow-virtualagent-genai-share-7404575962514010114-iS4o',
    },
  ],

  // AI is the throughline. POV + receipts, not slides.
  ai: {
    thesis: "The point of AI in a services org isn't a smarter chatbot. It's a healthier delivery team, a happier customer, and a roadmap the C-suite can actually act on.",
    pov: [
      'AI for services is never one-size-fits-all. There are core best practices every service org should follow — clean knowledge, defined intents, a closed loop on adoption — but every business runs its own spin on those practices, shaped by its customers, its product mix, and its tolerance for risk. My job is to find that spin and advise and design around it, not bolt a reference architecture on top of it.',
      'I build what I would want my own delivery org to use. Then I get on a call with another agency owner, walk through how it works under the hood, and we tweak it to fit how their team actually runs. If we can shave four hours off a PM\'s week together, that beats anything I could put in a webinar.',
    ],
    principles: [
      { k: '01', title: 'Knowledge before agents.', body: 'Now Assist is downstream of a healthy KB. Most "AI readiness" engagements should start with knowledge hygiene, not prompt design.' },
      { k: '02', title: 'Tools not toys.', body: 'A skill that saves 30 minutes and gets used daily beats a model that saves 4 hours and never gets opened. Adoption is the metric.' },
      { k: '03', title: 'Receipts, not slides.', body: 'Every thesis on this site has a working artifact attached. If I can\'t ship the thing, I don\'t talk about it.' },
      { k: '04', title: 'Boring on purpose.', body: 'The interesting AI work in consulting is in capacity planning, story drafting, KB triage, release notes. Glamour later.' },
    ],
    lanes: [
      {
        id: 'strategy',
        title: 'Strategy · where I take leaders',
        status: 'advising',
        items: [
          { label: 'AI readiness frameworks', meta: 'KB-first, telemetry-led, adoption-gated', state: 'live' },
          { label: 'C-suite roadmap sessions', meta: 'translating model capability into operating change', state: 'live' },
          { label: 'Org-design for AI-native delivery', meta: 'capacity, roles, and incentives reworked around the tools', state: 'live' },
          { label: 'Vendor + platform diligence', meta: 'Now Assist, Claude, agent stacks — what to actually buy', state: 'live' },
        ],
      },
      {
        id: 'focus',
        title: 'Current focus · Knowledge 26 + the human side',
        status: 'studying',
        items: [
          { label: 'Post Knowledge 26 ', meta: 'what the new ServiceNow releases means for service orgs and partners', state: 'live' },
          { label: 'Keeping the human in the loop', meta: 'where AI augments judgment vs. replaces it — drawing the line', state: 'live' },
          { label: 'Partner efficiency plays', meta: 'how SN partners and customers can win hours back without losing trust', state: 'live' },
        ],
      },
      {
        id: 'building',
        title: 'Building · proof of work',
        status: 'shipping',
        items: [
          { label: 'Gandalf · timeline rebaseliner', meta: 'shipped Claude skill · in use by my PM team', state: 'live' },
          { label: 'Bilbo · requirement → user story', meta: 'shipped Claude skill · in use by my BA team', state: 'live' },
        ],
      },
      {
        id: 'growing',
        title: 'Growing into · what comes next',
        status: 'open',
        items: [
          { label: 'Director / Head of AI Strategy', meta: 'the role I am building toward · 2026—2027', state: 'wip' },
          { label: 'Writing the playbook', meta: 'long-form field notes · service-org AI adoption', state: 'beta' },
          { label: 'Speaking + advising', meta: 'consulting-agency owners · service-leader peer circles', state: 'live' },
          { label: 'Open to talk', meta: 'about strategy roles, advisory seats, co-conspirators', state: 'live' },
        ],
      },
    ],
    arc: {
      kicker: 'TRACK RECORD · TWO DECADES IN SERVICE DELIVERY',
      note: 'Every tool in the stack on the right got picked up in the field, on real engagements. AI is the latest layer — not the first.',
      chapters: [
        {
          k: '01',
          range: '2003 — 2007',
          title: 'United States Air Force',
          tag: 'Foundation',
          stack: ['Comms', 'Ops cadence', 'Pressure under load'],
          body: 'Four years in uniform, including a deployment to Iraq. Where I learned that the operating cadence is the thing that holds when the plan does not.',
        },
        {
          k: '02',
          range: '2011 — 2014',
          title: 'Customer support analyst',
          tag: 'In the queue',
          stack: ['Ticketing', 'ITIL fundamentals', 'Knowledge bases', 'SLA mechanics'],
          body: 'Started in the support queue answering tickets. Lived inside the tooling, learned how SLAs actually behave under load, and got the bug for fixing the system that makes the work.',
        },
        {
          k: '03',
          range: '2015 — 2018',
          title: 'Senior consultant',
          tag: 'Implementer',
          stack: ['ServiceNow ITSM', 'CSM', 'Process design', 'Discovery'],
          body: 'Moved from running tickets to designing the systems that run them. Cut my teeth on ServiceNow implementations across ITSM and CSM, and started writing the playbooks I would later inherit as a manager.',
        },
        {
          k: '04',
          range: '2019 — 2022',
          title: 'Practice builder · MajorKey',
          tag: 'Zero → $5M',
          stack: ['ServiceNow CSM', 'Pricing models', 'Capacity math', 'Hiring + mentoring', 'ITIL4 Foundations'],
          body: 'Built a ServiceNow Managed Services practice from $0 to $5M ARR in three years. Hiring, pricing, utilization, fixed-fee vs. T&M — the gears behind a healthy delivery org. Certified ITIL4 Foundations in 2022.',
        },
        {
          k: '05',
          range: '2023 — 2024',
          title: 'Curiosity → practice',
          tag: 'AI, personally',
          stack: ['Personal AI exploration', 'Now Assist evals', 'KB-first thesis', 'ITIL4 CDS', 'ServiceNow CSA'],
          body: 'Started where most people did: nights-and-weekends curiosity about what these models could actually do. Brought it into the day job by running AI Readiness evaluations on live engagements — learned fast that the knowledge base is the bottleneck, not the model. Re-grounded in service-design fundamentals (ITIL4 CDS, CSA) and joined Stridepath in Q3 2024 to run the Advisory and Managed Services practice.',
        },
        {
          k: '06',
          range: '2025 — Now',
          title: 'Teammates, then the C-suite',
          tag: 'Current',
          stack: ['Internal AI coaching', 'Claude skills in production', 'C-suite AI advisory', 'AI readiness framework', 'CIS-HR', 'Knowledge 26 read'],
          body: "The work is twofold now. Inside the practice, I share my experiences with the org on the AI use cases I'm building and how that actually can save them hours — and demo the tools to back it up (Gandalf and Bilbo, my first two Claude skills). Outside, I advise across eight enterprise accounts translating model capability into operating change, using the AI readiness framework I now lean on in every roadmap session.",
        },
      ],
    },
  },

  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jamesonford/', handle: '/in/jamesonford' },
    { label: 'Email', href: 'mailto:jameson_ford@comcast.net', handle: 'jameson_ford@comcast.net' },
    { label: 'Phone', href: 'tel:+16302014271', handle: '+1 630.201.4271' },
  ],

  certs: [
    { name: 'CIS-HR', org: 'ServiceNow', year: '2026' },
    { name: 'CSA', org: 'ServiceNow', year: '2024' },
    { name: 'ITIL4 CDS', org: 'AXELOS', year: '2024' },
    { name: 'ITIL4 Foundations', org: 'AXELOS', year: '2022' },
  ],

  // ServiceNow ecosystem dossier — pulled straight from his Now Learning profile.
  servicenow: {
    eyebrow: 'ServiceNow ecosystem · Now Learning profile',
    summary:
      'Going deep on the AI side of the platform — AI Control Tower, AI Risk Management, Now Assist, AI Agents, and the Workflow Data Fabric Suite Certification. Anchored by the CIS-HR mainline and a stack of delivery accreditations across HRSD, ITSM, CSM, Process Mining, Stream Connect, Automation Center, Legal SD, and AI Agents.',
    skills: [
      'AI Control Tower',
      'AI Risk Management',
      'Artificial Intelligence',
      'IT Service Management',
      'Configuration Management Database (CMDB)',
      'ServiceNow AI Platform',
      'Now Assist',
      'AI Agents',
      'Workflow Data Fabric',
      'Agile Development',
    ],
    credentials: [
      { tier: 'Mainline',  name: 'Certified Implementation Specialist — Human Resources (CIS-HR)', date: '2026-04-15' },
      { tier: 'Suite',     name: 'Suite Certification — Workflow Data Fabric',                     date: '2026-04-14' },
      { tier: 'Micro',     name: 'Micro-Certification — Configure the CMDB',                        date: '2026-04-17' },
      { tier: 'Mainline',  name: 'ServiceNow Certified System Administrator (CSA)',                date: '2026-01-27' },
      { tier: 'Framework', name: 'ITIL4 Create, Deliver & Support (CDS)',                          date: '2024-01-01' },
      { tier: 'Framework', name: 'ITIL4 Foundations',                                              date: '2022-07-01' },
    ],
    accreditations: [
      { name: 'Now Assist for HR Service Delivery — Implementation Delivery (HRSD)', date: '2026-04-21' },
      { name: 'Delivery Accreditation — Process Mining Fundamentals',                date: '2026-04-14' },
      { name: 'Delivery Accreditation — Stream Connect for Apache Kafka',            date: '2026-04-14' },
      { name: 'Delivery Accreditation — Automation Center',                          date: '2026-04-14' },
      { name: 'Delivery Accreditation — Legal Service Delivery',                     date: '2026-03-04' },
      { name: 'Delivery Accreditation — AI Agents',                                  date: '2025-09-22' },
      { name: 'RiseUp with ServiceNow Bootcamp Accreditation',                       date: '2024-03-12' },
    ],
    badges: [
      { name: 'AI Control Tower (AICT) Basics',           date: '2026-05-07' },
      { name: 'Moveworks Accelerate — Partner',           date: '2026-05-01' },
      { name: 'CSDM Badge',                                date: '2026-04-29' },
      { name: 'CMDB Health Simulator',                     date: '2026-04-28' },
      { name: 'Agent Intelligence',                        date: '2026-04-22' },
      { name: 'AI Agents — Build an Intelligent AI Agent', date: '2026-04-22' },
      { name: 'AI Agents — Configure AI Agents',           date: '2026-04-22' },
      { name: 'Virtual Agent Simulator',                   date: '2026-04-22' },
      { name: 'HR Service Delivery Professional Plus',     date: '2026-04-22' },
      { name: 'Suite Certification Badge',                 date: '2026-04-22' },
      { name: 'Natural Language Understanding',            date: '2026-04-21' },
      { name: 'Virtual Agent Implementer',                 date: '2026-04-21' },
      { name: 'Virtual Agent Fundamentals',                date: '2026-04-21' },
      { name: 'Now Assist for HR Service Delivery',        date: '2026-04-21' },
      { name: 'Now Assist Essentials',                     date: '2026-04-21' },
      { name: 'Predictive Intelligence Fundamentals',      date: '2026-04-21' },
      { name: 'Flow Designer Micro-Certification',         date: '2024-06-01' },
      { name: 'Performance Analytics Micro-Certification', date: '2024-06-01' },
      { name: 'Associate Technical Project Manager',       date: '2024-05-01' },
    ],
    counts: {
      skills: 10,
      credentials: 6,
      accreditations: 7,
      badges: '60+',
    },
  },
};
