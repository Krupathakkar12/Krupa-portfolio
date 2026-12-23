import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  motion,
  MotionConfig,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Download,
  Mail,
  Phone,
  Linkedin,
  Github,
  Globe,
  Check,
  Copy,
  Menu,
  X,
  Send,
} from 'lucide-react';
import './styles.css';
import {
  PROFILE,
  HERO_STATS,
  PROJECTS,
  ACHIEVEMENTS,
} from './data/portfolioData.js';
import {
  ProjectVisual,
  InteractiveHeatmap,
  HeroMarqueeCard,
} from './components/ProjectMockups.jsx';
import { SkillsPhysics } from './components/SkillsPhysics.jsx';
import { JourneyDial } from './components/JourneyDial.jsx';
import { ProjectModal } from './components/ProjectModal.jsx';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

const HERO_MARQUEE_ITEMS = [
  {
    eyebrow: 'AI WARDROBE',
    badge: '#1 HACKATHON',
    title: 'CLOZZY',
    sub: 'Qdrant vector similarity styling',
    tone: 'light',
    img: './Asset/img/clozzy-project.png',
  },
  {
    eyebrow: 'INCIDENT RCA',
    badge: 'SSE LIVE',
    title: 'Orions AI',
    sub: 'Multi-service diagnosis & MCP',
    tone: 'dark',
    img: './Asset/img/orions-project.png',
  },
  {
    eyebrow: 'HARDWARE',
    badge: '2ND · TCS',
    title: 'Bhu-Drishti',
    sub: 'MPU6050 LoRa warning prototype',
    tone: 'photo',
    img: './Asset/img/bhu-drishti-prototype-clean.jpg',
  },
  {
    eyebrow: 'SIMULATION',
    badge: 'FASTAPI',
    title: 'Reality Engine',
    sub: 'Monte Carlo causal graphs',
    tone: 'blue',
    img: './Asset/img/reality-prediction-project.png',
  },
  {
    eyebrow: 'GAMIFIED AI',
    badge: 'GEMINI',
    title: 'EduQuest',
    sub: 'Adaptive learning quests',
    tone: 'dark',
    img: './Asset/img/eduquest-project.png',
  },
  {
    eyebrow: 'MULTI-AGENT',
    badge: 'CREWAI',
    title: 'Dual Orchestrator',
    sub: '6 agents · 1 master router',
    tone: 'light',
    img: './Asset/img/dual-orchestrator-project.png',
  },
  {
    eyebrow: 'DOCUMENT AI',
    badge: 'LANGCHAIN',
    title: 'RAG PDF Chatbot',
    sub: 'Semantic document Q&A',
    tone: 'blue',
    img: './Asset/img/rag-chatbot-project.png',
  },
  {
    eyebrow: 'AI AGENT',
    badge: 'CHROMADB',
    title: 'AI Text Agent',
    sub: 'Document summarization & Q&A',
    tone: 'dark',
    img: './Asset/img/ai-text-agent-project.png',
  },
  {
    eyebrow: 'OUTREACH AI',
    badge: 'GROQ LLM',
    title: 'GridGuard AI',
    sub: 'B2B outreach automation',
    tone: 'light',
    img: './Asset/img/gridguard-project.png',
  },
  {
    eyebrow: 'REALTIME APP',
    badge: 'WEBSOCKETS',
    title: 'LogicQuest',
    sub: 'Realtime multiplayer puzzles',
    tone: 'blue',
    img: './Asset/img/logicquest-project.png',
  },
  {
    eyebrow: 'MICROSERVICES',
    badge: 'SPRING BOOT',
    title: 'Enterprise LMS',
    sub: 'Learning platform',
    tone: 'dark',
    img: './Asset/img/lms-project.png',
  },
  {
    eyebrow: 'MARKETPLACE',
    badge: 'LIVE ON VERCEL',
    title: 'EduMarket',
    sub: 'Campus learning resources',
    tone: 'light',
    img: './Asset/img/edumarket-project.png',
  },
  {
    eyebrow: 'DSA & OOP',
    badge: 'PYTHON',
    title: 'Smart Parking',
    sub: 'Live slot allocation system',
    tone: 'blue',
    img: './Asset/img/parking-project.png',
  },
];

function AnimatedCount({ target = 8, suffix = '+' }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function SignatureSVG() {
  return (
    <svg
      className="who-signature"
      viewBox="0 0 210 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Krupa Thakkar signature"
    >
      <motion.path
        d="M22 44 C26 24, 30 12, 33 8 M48 16 C39 24, 31 28, 26 29 C34 31, 41 38, 49 42 C54 44, 58 32, 62 29 C65 27, 67 34, 70 34 C74 34, 77 28, 80 28 C82 28, 81 36, 85 37 C89 38, 94 30, 96 29 C96 35, 92 47, 94 49 C96 51, 102 36, 107 31 C111 27, 114 35, 118 35 C124 35, 130 27, 138 28 C145 29, 137 40, 146 39 C155 38, 173 31, 192 29"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.35 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [lightNav, setLightNav] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const lightSections = ['#about', '#skills', '#journey'];
      const mid = 48;
      let onLight = false;
      for (const sel of lightSections) {
        const el = document.querySelector(sel);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          onLight = true;
          break;
        }
      }
      setLightNav(onLight);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${
        lightNav ? 'is-light' : ''
      }`}
    >
      <div className="nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setMenuOpen(false)}>
          {PROFILE.brand}
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              download
              className="drawer-resume"
              onClick={() => setMenuOpen(false)}
            >
              <Download size={14} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function WhoIAmSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const cardScale = useTransform(scrollYProgress, [0, 0.7, 1], [1.28, 1.04, 1]);
  const cardRadius = useTransform(scrollYProgress, [0, 0.7, 1], [0, 26, 32]);
  const statOpacity = useTransform(scrollYProgress, [0.35, 0.85], [0, 1]);

  return (
    <section ref={sectionRef} className="who-section" aria-label="Introduction and metrics">
      <div className="container who-grid">
        {/* Left stats */}
        <motion.div className="who-stat-col left" style={{ opacity: statOpacity }}>
          {HERO_STATS.filter((s) => s.position.endsWith('left')).map((stat) => (
            <div key={stat.id} className="who-stat">
              <div className="who-stat-num">
                {stat.value}
                {stat.suffix && <sup>{stat.suffix}</sup>}
              </div>
              <div className="who-stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Center tall rounded sky-blue card (video 00:03–00:04) */}
        <motion.div
          className="who-center-card"
          style={{ scale: cardScale, borderRadius: cardRadius }}
        >
          <span className="who-eyebrow">• WHO I AM</span>
          <h2 className="who-heading">
            Code that
            <br />
            earns <em>real</em>
            <br />
            results
          </h2>
          <p className="who-body">
            Calm, scalable interfaces paired with practical AI pipelines — built
            from vector search and SQL schemas to the final pixel.
          </p>
          <SignatureSVG />
        </motion.div>

        {/* Right stats */}
        <motion.div className="who-stat-col right" style={{ opacity: statOpacity }}>
          {HERO_STATS.filter((s) => s.position.endsWith('right')).map((stat) => (
            <div key={stat.id} className="who-stat">
              <div className="who-stat-num">
                {stat.value}
                {stat.suffix && <sup>{stat.suffix}</sup>}
              </div>
              <div className="who-stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function AboutArchSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 22%'],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(8% 18% 0% 18% round 320px 320px 0px 0px)', 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)']
  );

  return (
    <section id="about" ref={ref} className="about-outer">
      <motion.div className="about-arch-window" style={{ clipPath }}>
        <div className="container about-grid">
          <div className="about-portrait-col">
            <div className="about-orb">
              <span className="about-orb-ring" aria-hidden="true" />
              <img
                src={PROFILE.portraitCutout}
                alt="Portrait of Krupa Thakkar"
                className="about-portrait-img"
              />
            </div>
          </div>

          <div className="about-copy-col">
            <span className="eyebrow dark">• ABOUT ME</span>
            <h2 className="about-statement">
              I&apos;m Krupa, an AI engineer turning ideas into{' '}
              <em>calm, useful</em> products, from the database to the last
              pixel.
            </h2>
            <p className="about-bio">
              BCA (AI &amp; ML) student at Sir Padampat Singhania University
              (9.0/10 CGPA) with over 2.5 years of remote industry experience at
              Tech Extensor. I build full-stack web apps with React, TypeScript,
              Node.js, PostgreSQL/Supabase, and practical AI pipelines using
              Qdrant vector search, LangChain, CrewAI, and FastAPI.
            </p>

            <div className="about-meta-grid">
              <div>
                <strong>9.0</strong>
                <span>CGPA · SPSU</span>
              </div>
              <div>
                <strong>2024 – 27</strong>
                <span>BCA AI &amp; ML</span>
              </div>
              <div>
                <strong>2.5+ yrs</strong>
                <span>Tech Extensor</span>
              </div>
              <div>
                <strong>Udaipur</strong>
                <span>India</span>
              </div>
            </div>

            <div className="about-actions">
              <a
                href={PROFILE.resumePath}
                download="Krupa_Thakkar_Resume.pdf"
                className="btn-about-primary"
              >
                <Download size={15} /> Download Resume
              </a>
              <a href="#work" className="btn-about-link">
                Explore selected work <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SelectedWorkCarousel({ onSelectProject }) {
  const featured = useMemo(() => PROJECTS.filter((p) => p.featured), []);
  const [active, setActive] = useState(0);
  const total = featured.length;
  const current = featured[active];
  const prevIdx = (active - 1 + total) % total;
  const nextIdx = (active + 1) % total;

  const go = (delta) => setActive((i) => (i + delta + total) % total);

  useEffect(() => {
    const onKey = (e) => {
      const el = document.getElementById('work');
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.4) {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="work" className="work-section">
      {/* Intro transition banner ("Things I've built" in video 00:08) */}
      <div className="work-intro-band">
        <motion.h2
          className="work-intro-title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Things I&apos;ve built
        </motion.h2>
      </div>

      {/* Dark 3D Perspective Stage (video 00:09–00:11) */}
      <div className="work-stage">
        <div className="container work-topbar">
          <span className="eyebrow">• SELECTED WORK</span>
          <span className="work-mid-label">A CURATED SELECTION</span>
          <div className="work-counter-wrap">
            <span className="work-counter">
              <strong>{String(active + 1).padStart(2, '0')}</strong> /{' '}
              {String(total).padStart(2, '0')}
            </span>
            <div className="work-progress">
              <i style={{ width: `${((active + 1) / total) * 100}%` }} />
            </div>
            <div className="work-arrows">
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={() => go(-1)}
                aria-label="Previous project"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={() => go(1)}
                aria-label="Next project"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="work-deck">
          {/* Left tilted side card */}
          <button
            type="button"
            className="deck-card deck-prev"
            onClick={() => go(-1)}
            aria-label={`Preview ${featured[prevIdx].title}`}
          >
            <ProjectVisual type={featured[prevIdx].mockupType} image={featured[prevIdx].image} alt={featured[prevIdx].title} compact />
          </button>

          {/* Center active card */}
          <div className="deck-card deck-active">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectProject(current)}
                className="deck-active-click"
              >
                <ProjectVisual type={current.mockupType} image={current.image} alt={current.title} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right tilted side card */}
          <button
            type="button"
            className="deck-card deck-next"
            onClick={() => go(1)}
            aria-label={`Preview ${featured[nextIdx].title}`}
          >
            <ProjectVisual type={featured[nextIdx].mockupType} image={featured[nextIdx].image} alt={featured[nextIdx].title} compact />
          </button>
        </div>

        {/* Bottom metadata bar */}
        <div className="container work-footer">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="work-footer-inner"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="work-footer-title">
                <span className="eyebrow">{current.badge}</span>
                <h3>
                  {current.title} <span>— {current.subtitle}</span>
                </h3>
              </div>
              <p className="work-footer-desc">{current.summary}</p>
              <button
                type="button"
                className="btn-watch-project"
                onClick={() => onSelectProject(current)}
              >
                OPEN CASE STUDY <ArrowUpRight size={15} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function CaseStudiesAndArchive({ onSelectProject }) {
  const [filter, setFilter] = useState('All');
  const orions = PROJECTS.find((p) => p.id === 'orions-ai');
  const reality = PROJECTS.find((p) => p.id === 'reality-prediction');

  const categories = ['All', 'AI & Agents', 'Full-Stack', 'Hardware & DSA'];
  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="cases-section">
      {/* Spotlight 01 (video 00:12 dark hero showcase) */}
      <div className="container case-spotlight-one">
        <motion.div
          className="case-one-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="eyebrow">01 · CASE STUDY · {orions.badge}</span>
          <h2 className="case-big-title">{orions.title}</h2>
          <p className="case-italic-sub">
            Find the root cause, streamed live before incidents escalate.
          </p>
          <div className="case-problem-block">
            <span className="case-mini-label">THE PROBLEM</span>
            <p>{orions.problem}</p>
          </div>
          <div className="case-tags-row">
            {orions.tags.slice(0, 5).map((t) => (
              <span key={t} className="pill-tag">
                {t}
              </span>
            ))}
          </div>
          <button
            type="button"
            className="btn-text-arrow"
            onClick={() => onSelectProject(orions)}
          >
            READ ARCHITECTURE <ArrowUpRight size={15} />
          </button>
        </motion.div>

        <motion.div
          className="case-one-visual"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          onClick={() => onSelectProject(orions)}
        >
          <ProjectVisual type="orions" image={orions.image} alt={orions.title} />
        </motion.div>
      </div>

      {/* Spotlight 02 (video 00:13 navy card with live interactive blue Heatmap) */}
      <div className="container">
        <motion.div
          className="case-heatmap-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="case-hm-left">
            <div className="case-hm-badges">
              <span className="eyebrow">02 · SIMULATION ENGINE</span>
              <span className="deployed-pill">DEPLOYED</span>
            </div>
            <h2 className="case-big-title">
              Reality Prediction
              <br />
              Engine
            </h2>
            <p className="case-hm-lead">
              A multi-agent Monte Carlo and Bayesian simulator over causal graphs
              that surfaces cascading risk before systems shift.
            </p>
            <div className="case-problem-block">
              <span className="case-mini-label">THE PROBLEM</span>
              <p>{reality.problem}</p>
            </div>
            <div className="case-tags-row">
              {reality.tags.slice(0, 5).map((t) => (
                <span key={t} className="pill-tag">
                  {t}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="btn-text-arrow"
              onClick={() => onSelectProject(reality)}
            >
              EXPLORE SIMULATION <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="case-hm-right">
            <InteractiveHeatmap />
          </div>
        </motion.div>
      </div>

      {/* Complete Filterable Archive of ALL 13 projects from bundle + resume */}
      <div className="container archive-wrap">
        <div className="archive-head">
          <div>
            <span className="eyebrow">• COMPLETE ARCHIVE</span>
            <h3 className="archive-title">
              All projects &amp; experiments <em>({filtered.length})</em>
            </h3>
          </div>
          <div className="filter-pills" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="archive-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => (
              <motion.article
                key={proj.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="archive-card"
                onClick={() => onSelectProject(proj)}
              >
                <div className="archive-card-top">
                  <span className="archive-idx">{proj.index}</span>
                  <span className="archive-badge">{proj.badge}</span>
                </div>
                <h4 className="archive-card-title">{proj.title}</h4>
                <div className="archive-card-sub">{proj.subtitle}</div>
                <p className="archive-card-desc">{proj.summary}</p>
                <div className="archive-card-tags">
                  {proj.tags.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="archive-card-foot">
                  <span>{proj.year}</span>
                  <span className="archive-open">
                    Details <ArrowUpRight size={14} />
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function AchievementsSection() {
  return (
    <section id="achievements" className="ach-section">
      <div className="container">
        <div className="ach-top-head">
          <span className="eyebrow">• RECOGNITION</span>
          <h2 className="editorial-heading light ach-heading">
            The numbers,
            <br />
            <em>on paper</em>
          </h2>
        </div>

        <div className="ach-grid">
          {/* Left dramatic counter (video 00:19) */}
          <div className="ach-counter-col">
            <div className="ach-big-num">
              <AnimatedCount target={8} suffix="+" />
            </div>
            <div className="ach-counter-title">awards &amp; certifications</div>
            <div className="ach-counter-sub">
              2× HACKATHON WINNER · MICROSOFT TOP 100
            </div>
          </div>

          {/* Right hairline-divided ledger */}
          <div className="ach-list">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.title}
                className="ach-row"
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <div className="ach-row-left">
                  <span className="ach-row-idx">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="ach-row-title">{item.title}</div>
                    <div className="ach-row-detail">{item.detail}</div>
                  </div>
                </div>
                <span className="ach-row-year">{item.year}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-left">
          <span className="eyebrow">• CONTACT</span>
          <h2 className="contact-heading">
            Let&apos;s build something <em>remarkable</em>
          </h2>
          <p className="contact-lead">
            Open to AI engineering internships, full-stack collaborations, and
            research-driven product builds.
          </p>

          <div className="contact-direct-list">
            <div className="contact-item">
              <Mail size={16} />
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <button
                type="button"
                className="btn-copy"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <a href={`tel:${PROFILE.phoneClean}`}>{PROFILE.phone}</a>
            </div>
          </div>

          <div className="contact-socials">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="social-pill">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="social-pill">
              <Github size={15} /> GitHub
            </a>
            <a href={PROFILE.website} target="_blank" rel="noreferrer" className="social-pill">
              <Globe size={15} /> krupa-s.vercel.app
            </a>
            <a
              href={PROFILE.resumePath}
              download="Krupa_Thakkar_Resume.pdf"
              className="social-pill accent"
            >
              <Download size={15} /> Resume PDF
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="form-eyebrow">SEND A NOTE</span>
          <label>
            <span>Your name</span>
            <input
              type="text"
              required
              placeholder="Alex Rivera"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            <span>Email address</span>
            <input
              type="email"
              required
              placeholder="alex@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label>
            <span>Message</span>
            <textarea
              required
              rows={4}
              placeholder="Tell me about your role, idea, or project..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <button type="submit" className="btn-submit-note">
            <Send size={15} /> Send via Email
          </button>
        </form>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 {PROFILE.fullName}</span>
        <span>Udaipur, India · AI Engineer &amp; Full-Stack Developer</span>
      </div>
    </footer>
  );
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="app-shell">
        <Navbar />

        <main>
          {/* Section 1: Full-Viewport Dark Hero with Marquee Filmstrip + Cutout Portrait (video 00:00–00:02) */}
          <section className="hero-section">
            <div className="hero-bg-glow" aria-hidden="true" />

            {/* Background scrolling filmstrip marquee */}
            <div className="hero-marquee-layer" aria-hidden="true">
              <div className="hero-marquee-track">
                {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, i) => (
                  <HeroMarqueeCard key={i} item={item} />
                ))}
              </div>
            </div>

            {/* Subtle dark vignette keeping portrait crisp and readable */}
            <div className="hero-vignette" aria-hidden="true" />

            {/* Centered portrait cutout */}
            <motion.div
              className="hero-portrait-wrap"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={PROFILE.portraitCutout}
                alt="Krupa Thakkar — AI Engineer and Full-Stack Developer"
                className="hero-portrait"
              />
            </motion.div>

            {/* Bottom editorial overlays */}
            <div className="container hero-overlay">
              <motion.div
                className="hero-left"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.15 }}
              >
                <span className="eyebrow">{PROFILE.eyebrow}</span>
                <h1 className="hero-title">
                  {PROFILE.roleLine1}
                  <br />
                  <span>{PROFILE.roleLine2}</span>
                </h1>
                <a href="#work" className="hero-cta-pill">
                  <span className="hero-cta-circle">
                    <ArrowRight size={14} />
                  </span>
                  <span>Explore Work</span>
                </a>
              </motion.div>

              <motion.p
                className="hero-right-caption"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25 }}
              >
                {PROFILE.heroCaption}
              </motion.p>
            </div>
          </section>

          {/* Section 2: Who I Am + 4 Corner Stats (video 00:03–00:04) */}
          <WhoIAmSection />

          {/* Section 3: About Arch Clip-Path Reveal (video 00:05–00:07) */}
          <AboutArchSection />

          {/* Section 4: Selected Work 3D Perspective Carousel (video 00:08–00:11) */}
          <SelectedWorkCarousel onSelectProject={setSelectedProject} />

          {/* Section 5: Deep-Dive Case Studies + Live Heatmap + Full Archive (video 00:12–00:13) */}
          <CaseStudiesAndArchive onSelectProject={setSelectedProject} />

          {/* Section 6: Interactive Physics Skills Bubbles + Sky-Blue Wave (video 00:14–00:17) */}
          <SkillsPhysics />

          {/* Section 7: Circular Radial Journey Dial (video 00:18) */}
          <JourneyDial />

          {/* Section 8: Achievements & Certifications Ledger (video 00:19) */}
          <AchievementsSection />
        </main>

        {/* Section 9: Editorial Contact Footer */}
        <ContactFooter />

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
