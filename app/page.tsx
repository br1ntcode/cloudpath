const roadmap = [
  { step: "01", title: "Foundations", detail: "Linux, networking, Git & the command line", status: "In progress" },
  { step: "02", title: "Cloud Core", detail: "Compute, storage, IAM & virtual networks", status: "Up next" },
  { step: "03", title: "Infrastructure as Code", detail: "Terraform, repeatable builds & version control", status: "Planned" },
  { step: "04", title: "Containers & Delivery", detail: "Docker, Kubernetes & CI/CD pipelines", status: "Planned" },
];

const projects = [
  {
    number: "01",
    label: "LIVE BUILD",
    title: "CloudPath Portfolio",
    description: "A cloud-hosted career portfolio built to document every milestone, project and lesson along the way.",
    tags: ["Web", "Cloud Hosting", "Git"],
  },
  {
    number: "02",
    label: "NEXT PROJECT",
    title: "Secure Static Website",
    description: "Deploy a fast static site with a custom domain, HTTPS, least-privilege access and automated releases.",
    tags: ["DNS", "HTTPS", "CI/CD"],
  },
  {
    number: "03",
    label: "PLANNED",
    title: "Cloud Monitoring Lab",
    description: "Create dashboards and alerts that make the health, performance and cost of cloud resources visible.",
    tags: ["Monitoring", "Alerts", "FinOps"],
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="CloudPath home">
          <span className="brand-mark">C/</span> CLOUDPATH
        </a>
        <div className="nav-links">
          <a href="#roadmap">Roadmap</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-cta" href="#contact">LET&apos;S CONNECT <span>↗</span></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> CAREER LOG · EST. 2026</p>
          <h1>Building my future<br />in the <em>cloud.</em></h1>
          <p className="hero-intro">
            I&apos;m an aspiring cloud engineer learning in public—turning technical curiosity into reliable, secure and scalable systems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">EXPLORE MY PROJECTS <span>↓</span></a>
            <a className="text-link" href="#roadmap">VIEW THE ROADMAP <span>→</span></a>
          </div>
        </div>
        <div className="terminal-card" aria-label="Cloud journey status">
          <div className="terminal-top"><span /><span /><span /><small>journey.sh</small></div>
          <div className="terminal-body">
            <p><b>$</b> whoami</p>
            <p className="output">aspiring-cloud-engineer</p>
            <p><b>$</b> cat current-focus.txt</p>
            <p className="output cyan">→ Cloud fundamentals</p>
            <p className="output cyan">→ Linux & networking</p>
            <p className="output cyan">→ Building in public</p>
            <p><b>$</b> echo $MINDSET</p>
            <p className="output">learn · build · document · repeat</p>
            <p className="cursor-line"><b>$</b> <span className="cursor" /></p>
          </div>
          <div className="orbit one" /><div className="orbit two" />
        </div>
      </section>

      <section className="ticker" aria-label="Skills being learned">
        <span>LINUX</span><i>✦</i><span>NETWORKING</span><i>✦</i><span>CLOUD</span><i>✦</i><span>TERRAFORM</span><i>✦</i><span>DOCKER</span><i>✦</i><span>CI/CD</span>
      </section>

      <section className="section roadmap-section" id="roadmap">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> THE PLAN</p><h2>My cloud roadmap.</h2></div>
          <p>A practical path from core concepts to production-ready cloud engineering.</p>
        </div>
        <div className="roadmap-list">
          {roadmap.map((item, index) => (
            <article className={`roadmap-row ${index === 0 ? "active" : ""}`} key={item.step}>
              <span className="step">{item.step}</span>
              <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              <span className="status">{item.status}</span>
              <span className="row-icon">{index === 0 ? "↗" : "○"}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading light">
          <div><p className="eyebrow"><span /> BUILD LOG</p><h2>Projects that prove the work.</h2></div>
          <p>Every project is a chance to design, deploy, break, fix and explain a real cloud system.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${index === 0 ? "featured" : ""}`} key={project.number}>
              <div className="project-meta"><span>{project.number}</span><small>{project.label}</small></div>
              <div className="project-symbol">{index === 0 ? "☁" : index === 1 ? "⌁" : "◉"}</div>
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
          <h2>I like solving problems where <em>systems</em> meet <em>people.</em></h2>
          <div>
            <p>I&apos;m at the beginning of my cloud engineering journey. This site is my public notebook—a place to turn study into practical work and practical work into clear stories.</p>
            <p>My goal is simple: build dependable systems, understand why they work, and make the learning visible.</p>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div><p className="eyebrow"><span /> NEXT STEP</p><h2>Let&apos;s build what&apos;s next.</h2></div>
        <div className="footer-links" aria-label="Contact links">
          <a className="button primary" href="mailto:lachicabrentmatthew@gmail.com">EMAIL ME <span>↗</span></a>
          <a href="https://www.linkedin.com/in/brent-matthew-lachica-5a68b6417/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="https://github.com/br1ntcode" target="_blank" rel="noreferrer">GITHUB ↗</a>
        </div>
        <div className="footer-bottom"><span>© 2026 CLOUDPATH</span><span>LEARNING IN PUBLIC · PHILIPPINES</span></div>
      </footer>
    </main>
  );
}
