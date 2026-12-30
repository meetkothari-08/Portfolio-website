import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiCheck, FiCommand, FiCopy, FiFileText, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import DataTerrain from "./components/DataTerrain";
import ScrambleText from "./components/ScrambleText";
import ProjectGlyph from "./components/ProjectGlyph";
import ProjectDrawer from "./components/ProjectDrawer";
import CommandPalette from "./components/CommandPalette";
import {
  categories,
  certifications,
  education,
  experiences,
  leadership,
  profile,
  projects,
  publications,
  skillGroups,
} from "./data";

const HERO_WORDS = ["clear decisions", "intelligent products", "reliable systems", "measurable impact"];
const NAV = [
  ["experience", "Experience"],
  ["work", "Projects"],
  ["publications", "Research"],
  ["education", "Education"],
  ["leadership", "Leadership"],
  ["contact", "Contact"],
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

function SectionTitle({ index, kicker, title, copy }) {
  return (
    <motion.div className="section-heading" {...reveal}>
      <span className="kicker">
        <b>{index}</b> {kicker}
      </span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

// Card with a glow that follows the cursor and a slight 3D tilt.
function SpotlightCard({ className = "", children, onClick, tilt = true, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt && window.matchMedia("(hover: hover)").matches) {
      const rx = ((y / rect.height) - 0.5) * -5;
      const ry = ((x / rect.width) - 0.5) * 5;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div ref={ref} className={`spotlight ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} onClick={onClick} {...rest}>
      {children}
    </div>
  );
}

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const NAV_IDS = NAV.map(([id]) => id);

function App() {
  const [filter, setFilter] = useState("All");
  const [openProject, setOpenProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState("");
  const active = useActiveSection(NAV_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const timelineRef = useRef(null);
  const { scrollYProgress: timelineProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });

  // The browser tries to jump to a #section link before React has rendered the page,
  // so on first load scroll to it ourselves once it exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, []);

  // Page-wide soft glow that trails the cursor.
  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty("--cx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }, []);

  const copyEmail = useCallback(() => {
    const done = () => showToast("Email copied to clipboard");
    if (navigator.clipboard) navigator.clipboard.writeText(profile.email).then(done, () => (window.location.href = `mailto:${profile.email}`));
    else window.location.href = `mailto:${profile.email}`;
  }, [showToast]);

  const closeProject = useCallback(() => setOpenProject(null), []);
  const visible = projects.filter((p) => filter === "All" || p.categories.includes(filter));
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <div className="site-shell">
      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}>
          <span className="brand-mark">MK</span>
          <span className="brand-copy">{profile.name}</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="kbd-button" onClick={() => setPaletteOpen(true)} aria-label="Open command menu">
            <FiCommand />
            <span className="kbd-label">{isMac ? "⌘K" : "Ctrl K"}</span>
            <span className="menu-label">Menu</span>
          </button>
          <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé <FiArrowUpRight />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <DataTerrain />
          <div className="hero-fade" />
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <p className="hero-kicker">
              <span className="pulse-dot" /> MS-MIS @ Texas A&M · Data + AI + Business Systems
            </p>
            <h1>
              I turn complex data into <ScrambleText words={HERO_WORDS} />
            </h1>
            <p className="hero-lede">
              I’m Meet Kothari, a Management Information Systems graduate student at Texas A&M. I build data platforms,
              machine-learning models and analytics that hold up to scrutiny, and I care just as much about how they fit
              into real workflows, decisions and organizations.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <FiArrowRight />
              </a>
              <a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer">
                <FiFileText /> View résumé
              </a>
            </div>
            <div className="hero-social">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <FiGithub /> GitHub
              </a>
              <a href={`mailto:${profile.email}`}>
                <FiMail /> {profile.email}
              </a>
              <span>
                <FiMapPin /> {profile.location}
              </span>
            </div>
          </motion.div>
          <div className="hero-hint" aria-hidden="true">
            move your cursor · click to send a ripple
          </div>
        </section>

        <section className="marquee" aria-label="Focus areas">
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <div key={k} aria-hidden={k === 1}>
                {["Machine Learning", "Data Engineering", "RAG & LLMs", "Analytics & BI", "Information Systems", "Recommender Systems", "Research", "Business Process Analysis"].map((s) => (
                  <span key={s}>
                    {s}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionTitle
            index="01"
            kicker="Experience"
            title="Working across data, AI and enterprise systems."
            copy="University data operations, applied machine learning in insurance, and client-facing ERP consulting."
          />
          <div className="timeline" ref={timelineRef}>
            <motion.div className="timeline-fill" style={{ scaleY: timelineProgress }} />
            {experiences.map((exp) => (
              <motion.article className="timeline-item" key={exp.role} {...reveal}>
                <div className="timeline-dot" />
                <div className="timeline-meta">
                  <span>{exp.period}</span>
                  <span>{exp.place}</span>
                </div>
                <div className="timeline-content">
                  <h3>{exp.role}</h3>
                  <p className="company">{exp.company}</p>
                  <ul>
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {exp.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <SectionTitle
            index="02"
            kicker="Selected work"
            title="Projects with measurable outcomes."
            copy="From data platforms to recommender systems: each one ties the technical work to a clear problem, method and result. Open any card for the full story."
          />
          <motion.div className="filters" role="tablist" aria-label="Filter projects" {...reveal}>
            {categories.map((c) => {
              const count = c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length;
              return (
                <button key={c} role="tab" aria-selected={filter === c} className={filter === c ? "is-active" : ""} onClick={() => setFilter(c)}>
                  {filter === c && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <span className="filter-text">
                    {c} <small>{count}</small>
                  </span>
                </button>
              );
            })}
          </motion.div>

          <motion.div layout className="project-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => (
                <motion.div
                  layout
                  key={p.id}
                  className="project-cell"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                >
                  <SpotlightCard
                    className="project-card"
                    role="button"
                    tabIndex={0}
                    aria-label={`Open details for ${p.title}`}
                    onClick={() => setOpenProject(p)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpenProject(p))}
                  >
                    <div className="card-visual">
                      <span className="card-index">{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
                      <ProjectGlyph type={p.glyph} seed={p.id} />
                    </div>
                    <div className="card-body">
                      <div className="card-topline">
                        <span>{p.categories[0]}</span>
                        {p.badge ? <em className="badge">{p.badge}</em> : <span>{p.year}</span>}
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.tagline}</p>
                      <div className="card-stack">
                        {p.stack.slice(0, 3).map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                        {p.stack.length > 3 && <span>+{p.stack.length - 3}</span>}
                      </div>
                      <div className="card-footer">
                        <div className="card-metric">
                          <strong>{p.metric.value}</strong>
                          <span>{p.metric.label}</span>
                        </div>
                        <span className="card-open" aria-hidden="true">
                          <FiArrowUpRight />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
              {visible.length % 2 === 1 && (
              <motion.div layout key="github-more" className="project-cell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <SpotlightCard className="project-card more-card" tilt={false}>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="more-link">
                    <FiGithub className="more-icon" />
                    <div>
                      <h3>More on GitHub</h3>
                      <p>Code, READMEs and experiments behind these projects and others in progress.</p>
                    </div>
                    <span className="card-open" aria-hidden="true">
                      <FiArrowUpRight />
                    </span>
                  </a>
                </SpotlightCard>
              </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="publications" className="section">
          <SectionTitle index="03" kicker="Research" title="Published work." copy="Two peer-reviewed papers from my undergraduate research in applied machine learning." />
          <div className="pubs">
            {publications.map((pub, i) => {
              const project = projects.find((p) => p.id === pub.project);
              return (
                <motion.div key={pub.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                  <SpotlightCard className="pub-card" tilt={false}>
                    <span className="pub-venue">{pub.venue}</span>
                    <h3>{pub.title}</h3>
                    <p>{pub.note}</p>
                    <div className="pub-links">
                      {pub.link && (
                        <a className="text-link" href={pub.link} target="_blank" rel="noreferrer">
                          Read on IEEE Xplore <FiArrowUpRight />
                        </a>
                      )}
                      {project && (
                        <button className="text-link text-link-muted" onClick={() => setOpenProject(project)}>
                          See the project <FiArrowRight />
                        </button>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="education" className="section">
          <SectionTitle
            index="04"
            kicker="Education"
            title="Engineering roots, business lens."
            copy="A computer science degree taught me to build models and systems; an MIS degree is teaching me how they create value inside organizations."
          />
          <div className="edu-grid">
            {education.map((e, i) => (
              <motion.div key={e.school} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                <SpotlightCard className="edu-card" tilt={false}>
                  <span className="mono">{e.period}</span>
                  <h3>{e.school}</h3>
                  <p>{e.degree}</p>
                  {e.coursework && <p className="edu-course">{e.coursework}</p>}
                  <strong>{e.detail}</strong>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="leadership" className="section">
          <SectionTitle
            index="05"
            kicker="Leadership"
            title="Leading beyond the classroom."
            copy="Teamwork, ownership and communication: turning ambitious ideas into outcomes with real teams and real budgets."
          />
          <div className="lead-grid">
            {leadership.map((l, i) => (
              <motion.div key={l.role} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
                <SpotlightCard className="lead-card" tilt={false}>
                  <span className="mono">{l.period}</span>
                  <h3>{l.role}</h3>
                  <p className="lead-org">{l.org}</p>
                  <p>{l.text}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <SectionTitle index="06" kicker="Toolkit" title="The tools I use to move from question to outcome." />
          <div className="skills-grid">
            {skillGroups.map((g, i) => (
              <motion.div key={g.label} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.06 }}>
                <SpotlightCard className="skill-group" tilt={false}>
                  <h3>
                    <span className="mono">{String(i + 1).padStart(2, "0")}</span> {g.label}
                  </h3>
                  <div className="chips">
                    {g.items.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
          <div className="certifications">
            <span className="mono">Certifications</span>
            {certifications.map((c) =>
              c.url ? (
                <a key={c.name} className="cert cert-link" href={c.url} target="_blank" rel="noreferrer">
                  <FiCheck /> {c.name} <FiArrowUpRight />
                </a>
              ) : (
                <span key={c.name} className="cert">
                  <FiCheck /> {c.name}
                </span>
              )
            )}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <motion.div {...reveal}>
            <span className="kicker">
              <b>07</b> Contact
            </span>
            <h2>
              Have a data, AI or systems problem <em>worth solving?</em>
            </h2>
            <p className="contact-copy">I’m always happy to talk about internships, research and data roles. The fastest way to reach me is email.</p>
          </motion.div>
          <motion.div className="contact-actions" {...reveal}>
            <button className="email-big" onClick={copyEmail} aria-label={`Copy ${profile.email}`}>
              <span>{profile.email}</span>
              <FiCopy />
            </button>
            <div className="contact-links">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                Send an email <FiArrowRight />
              </a>
              <a className="button button-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <FiLinkedin /> LinkedIn
              </a>
              <a className="button button-ghost" href={profile.github} target="_blank" rel="noreferrer">
                <FiGithub /> GitHub
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          Press <kbd>{isMac ? "⌘" : "Ctrl"}</kbd> <kbd>K</kbd> to navigate
        </span>
        <span>Built with React &amp; a lot of data points.</span>
      </footer>

      <ProjectDrawer project={openProject} onClose={closeProject} />
      <CommandPalette
        open={paletteOpen}
        setOpen={setPaletteOpen}
        projects={projects}
        profile={profile}
        onOpenProject={setOpenProject}
        onCopyEmail={copyEmail}
      />
      <AnimatePresence>
        {toast && (
          <motion.div className="toast" role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            <FiCheck /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
