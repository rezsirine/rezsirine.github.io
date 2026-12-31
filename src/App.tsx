import { getLanguage, setLanguage, type Language } from "./i18n/language";
import { FormEvent, PointerEvent as ReactPointerEvent, ReactNode, useEffect, useState } from "react";
import { profile, projects, experienceProjects, skillGroups, education, languages, certifications, strengths, type Project } from "./data";
import { projectDetails } from "./projectDetails";
import { projectGalleries } from "./projectGalleries";
import ProjectImage from "./ProjectImage";
import ArchitecturePreview from "./ArchitecturePreview";
import { scribeCover } from "./scribeCover";
import LearningArchitecture, { ApplicationArchitecture } from "./LearningArchitecture";
import { applicationArchitectures } from "./applicationArchitectures";

type FormStatus = "idle" | "sending" | "success" | "error";

function readProjectSlug(hash: string) {
  return hash.match(/^#project\/([^/?#]+)/)?.[1] ?? null;
}

let portfolioViewRequest: Promise<number | null> | null = null;

function fetchPortfolioViewCount() {
  if (portfolioViewRequest) return portfolioViewRequest;
  const storageKey = "sirine-portfolio-visit-recorded-v2";
  let counted = true;
  try {
    counted = localStorage.getItem(storageKey) === "1";
  } catch {
    // Read the count without recording a repeat visit when storage is unavailable.
  }

  const action = counted ? "get" : "hit";
  const endpoint = `https://abacus.jasoncameron.dev/${action}/rezsirine.github.io/portfolio-visitors`;
  portfolioViewRequest = fetch(endpoint, { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error("Counter service unavailable");
      return response.json() as Promise<{ value?: number }>;
    })
    .then((result) => {
      if (typeof result.value !== "number") return null;
      if (!counted) {
        try { localStorage.setItem(storageKey, "1"); } catch { /* Storage may be unavailable. */ }
      }
      return result.value;
    })
    .catch(() => null);
  return portfolioViewRequest;
}

type IconName =
  | "arrow"
  | "brain"
  | "download"
  | "heart"
  | "phone"
  | "users"
  | "code"
  | "external"
  | "eye"
  | "github"
  | "linkedin"
  | "mail"
  | "map"
  | "menu"
  | "send"
  | "terminal"
  | "x";

const iconPaths: Record<IconName, ReactNode> = {
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  brain: <><circle cx="12" cy="12" r="3" /><circle cx="5" cy="6" r="1.8" /><circle cx="19" cy="6" r="1.8" /><circle cx="5" cy="18" r="1.8" /><circle cx="19" cy="18" r="1.8" /><path d="m6.5 7 3.5 3.5M17.5 7 14 10.5M6.5 17l3.5-3.5M17.5 17 14 13.5" /></>,
  download: <><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></>,
  heart: <><path d="M3 12h4l2-5 4 10 2-5h6" /></>,
  phone: <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></>,
  users: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0M16 5a3.2 3.2 0 0 1 0 6M18 20a5 5 0 0 0-3-4.6" /></>,
  code: <><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" /></>,
  external: <><path d="M15 4h5v5M20 4l-9 9" /><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
  github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 .1 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.3 3.5 6.5 6.8 6.9A4.8 4.8 0 0 0 8 18v4" /><path d="M8 19c-3 .9-3-1.5-4-2" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  map: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
  terminal: <><path d="m4 17 6-6-6-6M12 19h8" /></>,
  x: <><path d="M6 6l12 12M18 6 6 18" /></>,
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow"><span>//</span> {eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

function SkillLogo({ name, iconPath }: { name: string; iconPath?: string }) {
  return (
    <span className="skill-logo-wrap">
      {iconPath && <img
        className="skill-logo"
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${iconPath}`}
        alt=""
        loading="lazy"
        decoding="async"
        onLoad={(event) => { const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.hidden = true; }}
        onError={(event) => { event.currentTarget.hidden = true; const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.hidden = false; }}
      />}
      <span className="skill-logo-fallback" aria-hidden="true">{name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase()}</span>
    </span>
  );
}

function ContactForm({ status, onSubmit }: { status: FormStatus; onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void> }) {
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="form-honeypot" />
      <div className="field-row">
        <label>Your name<input required name="name" placeholder="Your name" /></label>
        <label>Your email<input required name="email" type="email" placeholder="you@company.com" /></label>
      </div>
      <label>Subject<input required name="subject" placeholder="Message subject" /></label>
      <label>Your message<textarea required name="message" rows={5} placeholder="Hi Sirine, ..." /></label>
      <button className="button primary submit-button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send private message"} <Icon name="send" />
      </button>
    </form>
  );
}

function ProjectDetail({ project, status, onSubmit, isExperience = false }: { project: Project; status: FormStatus; onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>; isExperience?: boolean }) {
  const [copied, setCopied] = useState(false);
  const details = projectDetails[project.slug];
  const gallery = projectGalleries[project.slug];
  const gallerySection = gallery && <section className={`case-gallery ${project.slug === "e-learning-app" ? "learning-gallery" : ""}`} aria-label={`${project.title} gallery`}>
    <span className="eyebrow"><span>//</span> Project gallery</span>
    <div className="case-gallery-grid">{gallery.map((image) => <figure key={image.file}>
      <ProjectImage file={image.file} alt={`${project.title} · ${image.caption}`} />
      <figcaption>{image.caption}{image.description && <p>{image.description}</p>}</figcaption>
    </figure>)}</div>
  </section>;

  async function copyProjectLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="project-detail section is-visible">
      <a className="case-back" href={isExperience ? "#experience" : "#projets"}><Icon name="arrow" size={16} /> {isExperience ? "Back to experience" : "Back to academic projects"}</a>
      <header className="case-heading">
        <div>
          <span className="eyebrow"><span>//</span> {project.category} · {project.org}</span>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <div className="case-meta"><span>{project.period}</span><i /> <span>{project.org}</span><button className="copy-link" type="button" onClick={copyProjectLink}>{copied ? "Link copied" : "Copy link"}</button></div>
        </div>
        {(project.views !== undefined || project.likes !== undefined) && (
          <div className="case-stats">
            {project.views !== undefined && <span><strong>{project.views}</strong><small>views</small></span>}
            {project.likes !== undefined && <span><strong>{project.likes}</strong><small>likes</small></span>}
          </div>
        )}
      </header>

      {(project.slug === "erp-rh" || project.slug === "dar-plus") && gallerySection}

          {project.slug === "scribe" && <div className="scribe-architecture">
            <div className="scribe-flow-header"><span className="eyebrow"><span>//</span> Interactive architecture</span><strong>Execution → Explanation → Evaluation</strong></div>
            <div className="scribe-flow-input"><small>INPUT</small><strong>Timestamped JSON trace</strong><span>Agent · Event · Data · Time</span></div>
            <div className="scribe-flow-nodes">{[
              ["C1", "White-box execution", "Seller · Buyer · Mediator", "Thought → Action → Message"],
              ["C2", "Counterfactual simulation", "Rollback to decision point", "Observed path ↔ Alternative path"],
              ["C3", "Causal knowledge graph", "Agents as nodes", "Weighted causal influence"],
              ["EV", "Evaluation", "CDSS · Negotiation", "Compare with text baselines"],
            ].map(([code, title, line, output], index) => <div className="scribe-node" key={code} style={{ animationDelay: `${index * .3}s` }}>
              <span>{code}</span><h3>{title}</h3><p>{line}</p><small>{output}</small>
            </div>)}</div>
            <figure className="scribe-graph"><ProjectImage file="scribe-3.webp" alt="SCRIBE dynamic causal influence graph connecting seller, buyer, mediator, expert and observer agents" /><figcaption>Multi-agent causal influence graph · SCRIBE research output</figcaption></figure>
          </div>}
      {project.slug === "e-learning-app" && <LearningArchitecture />}
      {applicationArchitectures[project.slug] && (
        <ApplicationArchitecture key={project.slug} architecture={applicationArchitectures[project.slug]} />
      )}
      {(project.github || project.demo) && <div className="case-resource-links">
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> Source code <Icon name="external" size={14} /></a>}
        {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer"><Icon name="external" /> Live demo</a>}
      </div>}

      {project.slug !== "erp-rh" && project.slug !== "dar-plus" && gallerySection}
      {!projectGalleries[project.slug] && project.visual && <figure className="case-project-figure">
        <img src={project.visual.src} alt={project.visual.alt} loading="lazy" decoding="async" />
        <figcaption>{project.visual.label} · from the public project repository</figcaption>
      </figure>}

      {details?.objective || details?.impact ? (
        <div className="case-summary-grid">
          {details.objective && <section className="case-summary-card"><span className="eyebrow"><span>01</span> Approach</span><p>{details.objective}</p></section>}
          {details.impact && <section className="case-summary-card"><span className="eyebrow"><span>02</span> Impact</span><p>{details.impact}</p></section>}
        </div>
      ) : (
        <section className="case-block"><span className="eyebrow"><span>//</span> Project overview</span><p>{project.description}</p></section>
      )}

      <section className="case-block case-stack-block">
        <div><span className="eyebrow"><span>//</span> Stack</span><h2>Technology behind the project.</h2></div>
        <div className="tags case-stack">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        {details?.tags && <div className="tags case-hashtags">{details.tags.map((tag) => <span key={tag}>#{tag}</span>)}</div>}
      </section>

      {details?.metrics && (
        <section className="case-block case-metrics-block">
          <span className="eyebrow"><span>//</span> By the numbers</span>
          <div className="case-metrics">
            {details.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span>{metric.note && <small>{metric.note}</small>}</div>)}
          </div>
          {details.codeStats && <div className="code-stats">{details.codeStats.map((item) => <span key={item.language}><b>{item.language}</b><i><em style={{ width: `${(Number(item.lines.replace(",", "")) / 74700) * 100}%` }} /></i><small>{item.lines} lines</small></span>)}</div>}
        </section>
      )}

      {details?.challenge && <section className="case-block case-challenge"><span className="eyebrow"><span>//</span> Problem</span><h2>What this project set out to solve.</h2><p>{details.challenge}</p></section>}

      {details?.architecture && !applicationArchitectures[project.slug] && project.slug !== "e-learning-app" && (
        <section className="case-block">
          <div className="architecture-heading">
            <span className="eyebrow"><span>//</span> Architecture</span>
            <p>Project structure, key components, and the technologies behind each layer.</p>
          </div>
          {details.architectureFlow && project.slug !== "scribe" && <ol className="architecture-flow" aria-label="Architecture processing flow">
            {details.architectureFlow.map((step) => <li key={step}>{step}</li>)}
          </ol>}
          <div className="architecture-grid">{details.architecture.map((layer, index) => <article key={layer.title}><span className="architecture-index">0{index + 1}</span><h3>{layer.title}</h3><ul>{layer.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
        </section>
      )}

      {details?.decisions && (
        <section className="case-block">
          <span className="eyebrow"><span>//</span> Engineering decisions</span>
          <div className="decision-list">{details.decisions.map((decision, index) => <article key={decision.title}><span>0{index + 1}</span><div><h3>{decision.title}</h3><p>{decision.description}</p></div></article>)}</div>
        </section>
      )}

      <section className="case-block case-features-block">
        <span className="eyebrow"><span>//</span> My contribution · project deliverables</span>
        <div className="case-features">{(details?.features ?? project.features).map((feature, index) => <article key={feature}><span>0{index + 1}</span><p>{feature}</p></article>)}</div>
      </section>

      <section id="project-contact" className="project-message">
        <div className="project-message-copy">
          <span className="eyebrow"><span>//</span> A note about this project</span>
          <h2>Have a question or an idea?</h2>
          <p>Your message is private and goes directly to my inbox. It will never be displayed on this website.</p>
          <a className="email-link" href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
        </div>
        <ContactForm status={status} onSubmit={onSubmit} />
      </section>
    </article>
  );
}

function ProjectCard({ project, experience = false }: { project: Project; experience?: boolean }) {
  const [erpView, setErpView] = useState(1);
  const erpGallery = project.slug === "erp-rh" ? projectGalleries["erp-rh"] : null;
  function moveCard(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 3}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 3}deg`);
  }

  function resetCard(event: ReactPointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <article className="project-card" onPointerMove={moveCard} onPointerLeave={resetCard}>
      <div className={`project-image project-visual ${project.slug === "scribe" ? "scribe-cover" : ""}`}>
        <div className="visual-grid" />
        {project.slug === "scribe" ? <>
          <img className="project-preview-image" src={scribeCover} alt="SCRIBE causal influence graph between agents" loading="eager" decoding="async" />
          <span className="project-preview-label">Causal influence graph</span>
        </> : projectGalleries[project.slug] ? <>
            <ProjectImage key={erpGallery ? erpView : undefined} className="project-preview-image" file={erpGallery ? erpGallery[erpView].file : project.slug === "sympnet-cdss" ? "sympnet-blog-cover.webp" : projectGalleries[project.slug][0].file} alt={`${project.title} · ${erpGallery ? erpGallery[erpView].caption : project.slug === "sympnet-cdss" ? "Web health resources" : projectGalleries[project.slug][0].caption}`} />
          <span className="project-preview-label">Project gallery</span>
        </> : project.visual ? <>
          <img className="project-preview-image" src={project.visual.src} alt={project.visual.alt} loading="lazy" decoding="async" />
          <span className="project-preview-label">{project.visual.label}</span>
        </> : applicationArchitectures[project.slug] ? (
          <ArchitecturePreview architecture={applicationArchitectures[project.slug]} />
        ) : <span className="visual-icon"><Icon name={project.icon} size={54} /></span>}
        <span className="project-number">{project.index}</span>
        <span className="project-period">{project.period}</span>
      </div>
      <div className="project-info">
        {erpGallery && <div className="erp-view-picker" role="group" aria-label="Project gallery">
          {erpGallery.map((image, index) => <button key={image.file} type="button" aria-pressed={erpView === index} onClick={() => setErpView(index)}>{image.caption}</button>)}
        </div>}
        <span className="project-category">{project.category} · {project.org}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-disciplines">{project.disciplines.map((discipline) => <span key={discipline}>{discipline}</span>)}</div>
        <ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        {project.outcome && <div className="project-outcome"><span>Measured result</span><strong>{project.outcome}</strong></div>}
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          <a className="case-study-link" href={`#project/${project.slug}`}>{experience ? "View experience" : "View case study"} <Icon name="arrow" /></a>
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> View on GitHub</a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer"><Icon name="external" /> Live demo</a>}
        </div>
      </div>
    </article>
  );
}

function ProjectShowcases() {
  return <div className="showcase-list">{[...projects, ...experienceProjects].map((project) => {
    const gallery = projectGalleries[project.slug];
    return <article className="showcase-item" key={project.slug}>
      <div className="showcase-copy">
        <span className="eyebrow"><span>//</span> {project.category}</span>
        <h3>{project.title}</h3><p>{project.description}</p>
        <div className="tags">{project.tags.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="text-link" href={`#project/${project.slug}`}>Explore project <Icon name="arrow" /></a>
      </div>
      {gallery ? <div className="showcase-images">{gallery.map((image) => <figure key={image.file}>
        <ProjectImage file={image.file} alt={`${project.title} · ${image.caption}`} />
        <figcaption>{image.caption}</figcaption>
      </figure>)}</div> : <div className="showcase-placeholder"><Icon name={project.icon} size={42} /><span>Project details</span></div>}
    </article>;
  })}</div>;
}

const projectFilters = ["Full-Stack", "AI", "Mobile", "Data"] as const;

function ProjectGrid({ items, experience = false }: { items: Project[]; experience?: boolean }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleItems = activeFilter === "All" ? items : items.filter((project) => project.disciplines.includes(activeFilter as Project["disciplines"][number]));
  const countFor = (filter: string) => filter === "All" ? items.length : items.filter((project) => project.disciplines.includes(filter as Project["disciplines"][number])).length;

  return (
    <>
      <div className="project-filter-bar" role="group" aria-label={`Filter ${experience ? "experience" : "academic"} projects by category`}>
        <span>Filter by</span>
        <div className="project-filter-options">
          <button type="button" className={activeFilter === "All" ? "active" : ""} aria-pressed={activeFilter === "All"} onClick={() => setActiveFilter("All")}>All <small>{countFor("All")}</small></button>
          {projectFilters.map((filter) => {
            const count = countFor(filter);
            return <button key={filter} type="button" className={activeFilter === filter ? "active" : ""} aria-pressed={activeFilter === filter} disabled={count === 0} title={count === 0 ? `No ${filter} project is listed in this portfolio yet` : undefined} onClick={() => setActiveFilter(filter)}>{filter}<small>{count}</small></button>;
          })}
        </div>
      </div>
      {visibleItems.length > 0
        ? <div className="projects-list">{visibleItems.map((project) => <ProjectCard key={project.slug} project={project} experience={experience} />)}</div>
        : <p className="project-empty-state">No projects are listed in this category yet.</p>}
    </>
  );
}

function ExperienceTimeline() {
  return (
    <section id="experience" className="section journey-section">
      <SectionTitle eyebrow="Professional Experience" title="Internships &amp; research." text="Choose an entry to open its detailed case study." />
      <div className="timeline">
        {experienceProjects.map((item) => (
          <article className="timeline-item" key={item.slug}>
            <div className="timeline-marker"><span>{item.index}</span></div>
            <div>
              <time>{item.period}</time>
              <h3>{item.title}</h3>
              <h4>{item.category} · {item.org}</h4>
              <p className="experience-summary">{item.description}</p>
              <a className="case-study-link" href={`#project/${item.slug}`}>View experience details <Icon name="arrow" /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceCards() {
  return (
    <section id="experience" className="section projects-section experience-cards-section">
      <SectionTitle eyebrow="Professional Experience" title="Internships &amp; research." text="Open a card to explore the work and technical decisions behind each experience." />
      <ProjectGrid items={experienceProjects} experience />
    </section>
  );
}

export default function App() {
  const [language, updateLanguage] = useState<Language>(getLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => (localStorage.getItem("sirine-theme") as "dark" | "light") || "dark");
  const [viewCount, setViewCount] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [activeSection, setActiveSection] = useState("accueil");
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(() => readProjectSlug(window.location.hash));
  const activeProject = [...projects, ...experienceProjects].find((project) => project.slug === activeProjectSlug);
  const activeProjectIsExperience = experienceProjects.some((project) => project.slug === activeProjectSlug);

  function moveHeroCard(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget.querySelector<HTMLElement>(".profile-card");
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 5}deg)`;
  }

  function resetHeroCard(event: ReactPointerEvent<HTMLDivElement>) {
    const card = event.currentTarget.querySelector<HTMLElement>(".profile-card");
    if (card) card.style.transform = "";
  }

  function trackCursor(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
  }

  useEffect(() => {
    const syncProjectRoute = () => {
      const slug = readProjectSlug(window.location.hash);
      setActiveProjectSlug(slug);
      setMenuOpen(false);
      if (slug) window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", syncProjectRoute);
    return () => window.removeEventListener("hashchange", syncProjectRoute);
  }, []);

  useEffect(() => {
    const anchorId = window.location.hash.slice(1);
    if (!activeProjectSlug && anchorId) {
      requestAnimationFrame(() => document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" }));
    }
  }, [activeProjectSlug]);

  useEffect(() => {
    setLanguage(language);
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sirine-theme", theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetchPortfolioViewCount().then((count) => {
      if (active && count !== null) setViewCount(count);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        document.documentElement.style.setProperty("--scroll-progress", String(progress / 100));
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (formStatus !== "success" && formStatus !== "error") return;
    const timeout = window.setTimeout(() => setFormStatus("idle"), 5500);
    return () => window.clearTimeout(timeout);
  }, [formStatus]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll(".section, .project-card, .timeline-item").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeProjectSlug]);

  useEffect(() => {
    const ids = ["apropos", "experience", "projets", "competences", "education", "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: "-20% 0px -68% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [activeProjectSlug]);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setFormStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          _replyto: form.get("email"),
          subject: form.get("subject"),
          _subject: `Portfolio enquiry — ${String(form.get("subject") ?? "New message")}`,
          _template: "table",
          message: form.get("message"),
          _honey: form.get("_honey"),
        }),
      });
      if (!response.ok) throw new Error("Form submission failed");
      const result = await response.json();
      if (result.success === false) throw new Error("Form submission failed");
      setFormStatus("success");
      formElement.reset();
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <div className="site-shell" onPointerMove={trackCursor}>
      <div className="cursor-aura" aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>
      {(formStatus === "success" || formStatus === "error") && (
        <div className={`form-toast ${formStatus}`} role={formStatus === "success" ? "status" : "alert"} aria-live={formStatus === "success" ? "polite" : "assertive"}>
          <span className="toast-mark" aria-hidden="true">{formStatus === "success" ? "✓" : "!"}</span>
          <div className="toast-copy">
            <strong>{formStatus === "success" ? "Message sent" : "Message not sent"}</strong>
            <p>{formStatus === "success" ? "Thank you for reaching out. I’ll get back to you soon." : "Please try again, or email me directly."}</p>
          </div>
          {formStatus === "error" && <a className="toast-email" href={`mailto:${profile.email}`}>Email</a>}
          <button className="toast-close" type="button" onClick={() => setFormStatus("idle")} aria-label="Dismiss notification"><Icon name="x" size={16} /></button>
        </div>
      )}
      <header className="topbar">
        <a className="brand" href={activeProject ? (activeProjectIsExperience ? "#experience" : "#projets") : "#accueil"} aria-label="Home">
          <span className="brand-mark">&lt;SR/&gt;</span>
          <span>Sirine<span className="muted">.dev</span></span>
        </a>
        <nav id="primary-navigation" className={`${menuOpen ? "nav-links open" : "nav-links"}${activeProject ? " project-nav" : ""}`} aria-label="Main navigation">
          {activeProject && <a className="project-nav-back" href={activeProjectIsExperience ? "#experience" : "#projets"} onClick={() => setMenuOpen(false)}><Icon name="arrow" size={14} /> {activeProjectIsExperience ? "Experience" : "Academic projects"}</a>}
          {[["About", "apropos"], ["Experience", "experience"], ["Projects", "projets"], ["Skills", "competences"]].map(([label, id], index) => (
            <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : undefined} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
              <span>0{index + 1}.</span>{label}
            </a>
          ))}
          <a className="nav-cta" href={activeProject ? "#project-contact" : "#contact"} onClick={() => setMenuOpen(false)}>{activeProject ? "Discuss this project" : "Contact me"} <Icon name="arrow" /></a>
        </nav>
        <div className="language-toggle" role="group" aria-label="Language">
          {(["fr", "en"] as const).map((option) => <button key={option} type="button" lang={option} aria-pressed={language === option} onClick={() => { setLanguage(option); updateLanguage(option); }}>{option.toUpperCase()}</button>)}
        </div>
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
          <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span><small>{theme === "dark" ? "Light" : "Dark"}</small>
        </button>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "x" : "menu"} size={22} />
        </button>
      </header>

      <main id="main-content" tabIndex={-1}>
        {activeProject ? <ProjectDetail project={activeProject} status={formStatus} onSubmit={submitForm} isExperience={activeProjectIsExperience} /> : <>
        <section id="accueil" className="hero">
          <div className="hero-copy">
            <div className="availability"><i /> Available for a PFE internship · 2027</div>
            <p className="intro-line">Hello, I’m</p>
            <h1>{profile.name}<span>.</span></h1>
            <h2>Full-Stack<br /><span>&amp; Applied AI</span></h2>
            <p className="hero-text">I build <strong>full-stack applications enhanced by AI</strong>, from data and backend services to thoughtful user interfaces.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projets">View my projects <Icon name="arrow" /></a>
              <a className="button secondary" href={profile.cvEn} download><Icon name="download" /> Download CV (PDF)</a>
            </div>
            <p className="cv-alt-link">CV also available <a href={profile.cvFr} download>in French <Icon name="download" size={14} /></a>.</p>
            <div className="hero-meta">
              <span><Icon name="map" size={16} /> {profile.location}</span>
              <span><i /> AR · FR · EN · DE</span>
              {viewCount !== null && <span className="visitor-count" aria-label={`${viewCount.toLocaleString()} portfolio views`}><Icon name="eye" size={14} /><strong>{viewCount.toLocaleString()}</strong><small>portfolio views</small></span>}
            </div>
          </div>

          <div className="hero-visual" aria-label="Sirine Rezgui profile" onPointerMove={moveHeroCard} onPointerLeave={resetHeroCard}>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-top">
                <span className="window-dots"><i /><i /><i /></span>
                <span>sirine.profile</span>
                <Icon name="code" size={16} />
              </div>
              <div className="avatar-frame">
                <div className="avatar-glow" />
                <div className="avatar">
                  <img className="avatar-photo" src={`${import.meta.env.BASE_URL}images/profile.webp`} alt="Portrait of Sirine Rezgui" width="433" height="577" decoding="async" fetchPriority="high" onLoad={(event) => { const fallback = event.currentTarget.nextElementSibling as HTMLElement | null; if (fallback) fallback.style.display = "none"; }} onError={(event) => { event.currentTarget.style.display = "none"; }} />
                  <span>{profile.initials}</span>
                </div>
                <div className="floating-tag tag-react">&lt;/&gt;</div>
                <div className="floating-tag tag-db">AI</div>
              </div>
              <div className="profile-code">
                <p><em>01</em> <b>const</b> sirine = {"{"}</p>
                <p><em>02</em> &nbsp;&nbsp;stack: <strong>"React · Node · Python"</strong>,</p>
                <p><em>03</em> &nbsp;&nbsp;focus: <strong>"Applied AI"</strong>,</p>
                <p><em>04</em> &nbsp;&nbsp;seeking: <strong>"Final-year internship"</strong></p>
                <p><em>05</em> {"}"}</p>
              </div>
            </div>
            <div className="experience-chip"><strong>2027</strong><span>Final-year<br />internship</span></div>
            <div className="stack-chip"><Icon name="terminal" /><span>Build with purpose.<br /><strong>Learn continuously.</strong></span></div>
          </div>
          <a className="scroll-cue" href="#apropos"><span>Discover</span><i><Icon name="arrow" size={15} /></i></a>
        </section>

        <div className="tech-marquee" aria-label="Technologies and areas of focus">
          <div className="tech-marquee-track">
            {[0, 1].map((copy) => (
              <div className="tech-marquee-group" key={copy} aria-hidden={copy === 1}>
                {["React", "TypeScript", "Python", "Django", "Spring Boot", "Machine Learning", "LLMs & RAG", "PostgreSQL", "Docker", "Agile / Scrum"].map((technology) => (
                  <span key={technology}><i />{technology}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="apropos" className="section about">
          <SectionTitle eyebrow="About" title="From full-stack development to intelligent systems." text="My studies bring software engineering and artificial intelligence together." />
          <div className="about-grid">
            <div className="about-statement">
              <span className="quote-mark">“</span>
              <p>Focused on <strong>intelligent systems</strong>, <strong>generative AI</strong>, and modern software engineering.</p>
            </div>
            <div className="about-copy">
              <p>{profile.summary}</p>
              <a className="text-link" href="#experience">Explore my experience <Icon name="arrow" /></a>
            </div>
            <div className="principles">
              <div><span>01</span><strong>Full-stack development</strong><small>React, Next.js, Node.js, Python.</small></div>
              <div><span>02</span><strong>Data science &amp; AI/ML</strong><small>Machine learning, LLMs, RAG, generative AI.</small></div>
              <div><span>03</span><strong>Agile practices</strong><small>Scrum, Jira, code reviews and merges.</small></div>
            </div>
          </div>
        </section>

        <ExperienceCards />

        <section id="competences" className="section skills-section">
          <SectionTitle eyebrow="Skills" title="My toolkit." text="Technologies I use across projects and team environments." />
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skills-grid">
                {group.items.map((skill, index) => (
                  <div className="skill-card" key={skill.name}>
                    <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
                    <SkillLogo name={skill.name} iconPath={skill.iconPath} />
                    <strong>{skill.name}</strong>
                    <span className={`skill-level level-${skill.level.toLowerCase()}`}>{skill.level}</span>
                    <span className="skill-line" />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="skill-level-note">Skill levels describe hands-on experience shown in my projects and CV.</p>
        </section>

        <section id="projets" className="section projects-section">
          <SectionTitle eyebrow="Projects" title="Selected projects." text="Explore my web, mobile and AI work through project walkthroughs." />
          <ProjectGrid items={projects} />
        </section>

        <section id="education" className="section journey-section education-section">
          <SectionTitle eyebrow="Education" title="Education &amp; credentials." />
          <div className="education-grid">
            <div className="education-panel">
              <h3 className="skill-group-title">Education</h3>
              <div className="education-list">{education.map((item) => <div key={item.degree}><time>{item.period}</time><strong>{item.school}</strong><small>{item.degree}</small></div>)}</div>
              <div className="cv-downloads">
                <a className="button secondary" href={profile.cvEn} download>CV · English <Icon name="download" /></a>
                <a className="button secondary" href={profile.cvFr} download>CV · Français <Icon name="download" /></a>
              </div>
            </div>
            <div className="education-panel">
              <h3 className="skill-group-title">Languages</h3>
              <div className="tags">{languages.map((item) => <span key={item}>{item}</span>)}</div>
              <h3 className="skill-group-title credential-title">Certifications</h3>
              <div className="credential-list">{certifications.map((item) => <span key={item}>{item}</span>)}</div>
              <h3 className="skill-group-title credential-title">Core strengths</h3>
              <div className="tags">{strengths.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-panel">
            <div className="contact-copy">
              <span className="eyebrow"><span>//</span> Contact</span>
              <h2>Looking for a <em>final-year internship.</em></h2>
              <p>Have an AI or web project in mind? I’d be happy to hear from you.</p>
              <a className="email-link" href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
              <a className="email-link" href={`tel:${profile.phoneHref}`}><Icon name="phone" /> {profile.phone}</a>
              <span className="email-link"><Icon name="map" /> {profile.location}</span>
              <div className="socials">
                {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>}
                {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" /></a>}
              </div>
            </div>
            <ContactForm status={formStatus} onSubmit={submitForm} />
          </div>
        </section>
        </>}
      </main>

      <footer>
        <a className="brand" href="#accueil"><span className="brand-mark">&lt;SR/&gt;</span><span>Sirine<span className="muted">.dev</span></span></a>
        <p>© 2026 {profile.name}.</p>
        <a className="back-top" href="#accueil">Back to top <span>↑</span></a>
      </footer>
    </div>
  );
}
