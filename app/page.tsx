const roadmap = [
  { step: "01", title: "Systems Foundations", detail: "Linux, networking, Git & the command line", status: "In progress" },
  { step: "02", title: "Cloud Core", detail: "Compute, storage, IAM & virtual networks", status: "Up next" },
  { step: "03", title: "Infrastructure as Code", detail: "Terraform, repeatable builds & version control", status: "Planned" },
  { step: "04", title: "Containers & Delivery", detail: "Docker, Kubernetes & CI/CD pipelines", status: "Planned" },
];

const projects = [
  {
    number: "01",
    label: "LIVE BUILD",
    title: "Cloud Vault",
    description: "A cloud-hosted portfolio and field journal documenting milestones, projects and lessons.",
    tags: ["Web", "Cloud Hosting", "Git"],
  },
  {
    number: "02",
    label: "NEXT PROJECT",
    title: "Secure Static Site",
    description: "Deploy a fast static site with a custom domain, HTTPS, least-privilege access and automated releases.",
    tags: ["DNS", "HTTPS", "CI/CD"],
  },
  {
    number: "03",
    label: "PLANNED",
    title: "Cloud Observability Lab",
    description: "Create dashboards and alerts that make the health, performance and cost of cloud resources visible.",
    tags: ["Monitoring", "Alerts", "FinOps"],
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Cloud Vault home">
          <span className="brand-mark" aria-hidden="true">CV</span>
          <span>CLOUD VAULT</span>
        </a>
        <div className="nav-links">
          <a href="#roadmap">Roadmap</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="#contact">LET&apos;S CONNECT <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero" id="main-content">
        <div className="hero-copy" id="top">
          <p className="eyebrow"><span /> CLOUD ENGINEERING JOURNAL · EST. 2026</p>
          <h1>A vault for<br /><em>cloud work.</em></h1>
          <p className="hero-intro">
            I&apos;m building practical cloud skills in public—documenting what works, what breaks and what it takes to run reliable systems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">EXPLORE PROJECTS <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="#roadmap">VIEW THE ROADMAP <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div className="terminal-card" aria-label="Cloud Vault status">
          <div className="terminal-top"><span /><span /><span /><small>vault.status</small></div>
          <div className="terminal-body">
            <p><b>$</b> status --now</p>
            <p className="output cyan">→ Systems foundations</p>
            <p className="output cyan">→ Cloud architecture</p>
            <p className="output cyan">→ Building in public</p>
            <p><b>$</b> vault.get mindset</p>
            <p className="output">learn · build · document · repeat</p>
            <p className="cursor-line"><b>$</b> <span className="cursor" /></p>
          </div>
          <div className="orbit one" /><div className="orbit two" />
        </div>
      </section>

      <section className="ticker" aria-label="Cloud skills being learned">
        <span>LINUX</span><i>✦</i><span>NETWORKING</span><i>✦</i><span>CLOUD</span><i>✦</i><span>TERRAFORM</span><i>✦</i><span>DOCKER</span><i>✦</i><span>CI/CD</span>
      </section>

      <section className="section roadmap-section" id="roadmap">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> THE PLAN</p><h2>My cloud roadmap.</h2></div>
          <p>A practical path from core concepts to secure, observable and production-ready systems.</p>
        </div>
        <div className="roadmap-list">
          {roadmap.map((item, index) => (
            <article className={`roadmap-row ${index === 0 ? "active" : ""}`} key={item.step}>
              <span className="step">{item.step}</span>
              <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              <span className="status">{item.status}</span>
              <span className="row-icon" aria-hidden="true">{index === 0 ? "↗" : "○"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading light">
          <div><p className="eyebrow"><span /> BUILD LOG</p><h2>Projects that prove the work.</h2></div>
          <p>Every entry is a chance to design, deploy, troubleshoot and explain a real cloud system.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${index === 0 ? "featured" : ""}`} key={project.number}>
              <div className="project-meta"><span>{project.number}</span><small>{project.label}</small></div>
              <div className="project-symbol" aria-hidden="true">{index === 0 ? "☁" : index === 1 ? "⌁" : "◉"}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="about section" id="about">
        <p className="eyebrow"><span /> WHY CLOUD?</p>
        <div className="about-grid">
          <h2>I&apos;m interested in the point where <em>systems</em> meet <em>people.</em></h2>
          <div>
            <p>Cloud Vault is my public field journal—a place to turn study into practical work and practical work into clear stories.</p>
            <p>My goal is simple: build dependable systems, understand why they work and make the learning visible.</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div><p className="eyebrow"><span /> NEXT ENTRY</p><h2>Let&apos;s build what&apos;s next.</h2></div>
        <div className="footer-links" aria-label="Contact links">
          <a className="button primary" href="mailto:lachicabrentmatthew@gmail.com">EMAIL ME <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/brent-matthew-lachica-5a68b6417/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="https://github.com/br1ntcode" target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
        <div className="footer-bottom"><span>© 2026 CLOUD VAULT</span><span>LEARN · BUILD · DOCUMENT</span></div>
      </footer>
    </main>
  );
}
