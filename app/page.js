const email = "muhammadamjadsolutions@gmail.com";

const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M14 7l5 5-5 5" />
  </svg>
);

const projects = [
  {
    number: "01",
    category: "SaaS / Web Platform",
    title: "FlowOps",
    description:
      "An operations workspace that brings projects, team activity, and performance insights into one focused dashboard.",
    tags: ["Next.js", "React", "PostgreSQL"],
    metric: "12+",
    metricLabel: "dashboard modules",
    color: "blue",
    monogram: "FO",
    chart: [42, 68, 51, 82, 64, 91],
  },
  {
    number: "02",
    category: "Fintech / Mobile App",
    title: "Nexa Wallet",
    description:
      "A cross-platform personal finance experience for tracking spending, planning budgets, and managing everyday payments.",
    tags: ["React Native", "Node.js", "REST API"],
    metric: "2",
    metricLabel: "mobile platforms",
    color: "lime",
    monogram: "NW",
    chart: [58, 44, 73, 62, 88, 77],
  },
  {
    number: "03",
    category: "Commerce / Full Stack",
    title: "Cartly",
    description:
      "A responsive commerce platform with product discovery, secure checkout flows, order management, and an admin workspace.",
    tags: ["Next.js", "Stripe", "Supabase"],
    metric: "4-step",
    metricLabel: "checkout flow",
    color: "violet",
    monogram: "CA",
    chart: [35, 57, 49, 70, 83, 96],
  },
];

const services = [
  {
    number: "01",
    title: "Web Development",
    text: "Fast, responsive websites and full-stack web applications built for real users and business goals.",
  },
  {
    number: "02",
    title: "App Development",
    text: "Thoughtful mobile experiences for iOS and Android with clean flows and maintainable code.",
  },
  {
    number: "03",
    title: "Backend & APIs",
    text: "Reliable APIs, database design, authentication, and integrations that keep products running smoothly.",
  },
  {
    number: "04",
    title: "Product Support",
    text: "Feature development, performance improvements, bug fixes, and practical technical guidance.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <div className="brand-block">
            <a className="brand" href="#top" aria-label="Muhammad Amjad home">
              MUHAMMAD AMJAD<span>.</span>
            </a>
            <a className="brand-email" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </div>
          <a className="email-link" href={`mailto:${email}`}>
            Let&apos;s talk
            <ArrowUpRight />
          </a>
        </nav>
      </header>

      <section className="hero container" id="top">
        <div className="availability">
          <span />
          Available for remote projects
        </div>
        <h1>
          Software built
          <br />
          to <em>work.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            I&apos;m <strong>Muhammad Amjad</strong>, a software and app
            developer turning ideas into reliable, useful digital products.
          </p>
          <a className="round-link" href="#work" aria-label="View selected work">
            <ArrowRight />
          </a>
        </div>
        <div className="code-card card-one" aria-hidden="true">
          <span>01</span>
          <b>build</b>
        </div>
        <div className="code-card card-two" aria-hidden="true">
          <span>02</span>
          <b>ship</b>
        </div>
      </section>

      <section className="trust-bar" aria-label="Specialties">
        <div className="ticker">
          <span>Web Apps</span><i>+</i>
          <span>Mobile Apps</span><i>+</i>
          <span>APIs</span><i>+</i>
          <span>Product Design</span><i>+</i>
          <span>Web Apps</span><i>+</i>
          <span>Mobile Apps</span><i>+</i>
          <span>APIs</span><i>+</i>
          <span>Product Design</span><i>+</i>
        </div>
      </section>

      <section className="work-section container" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Products in practice</h2>
          </div>
          <p className="section-note">
            Portfolio projects showing how I approach web platforms, mobile
            products, and complete full-stack experiences.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className={`project-visual ${project.color}`}>
                <span className="project-number">{project.number}</span>
                <div className="browser">
                  <div className="browser-top">
                    <span /><span /><span />
                    <i>{project.title.toLowerCase().replace(" ", "")}.app</i>
                  </div>
                  <div className="app-shell">
                    <aside>
                      <b>{project.monogram}</b>
                      <span /><span /><span /><span />
                    </aside>
                    <div className="dashboard">
                      <div className="dash-head">
                        <span>Overview</span>
                        <i />
                      </div>
                      <div className="stat-row">
                        <span /><span /><span />
                      </div>
                      <div className="chart">
                        {project.chart.map((height, index) => (
                          <i key={index} style={{ height: `${height}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="metric-card">
                  <strong>{project.metric}</strong>
                  <span>{project.metricLabel}</span>
                </div>
              </div>
              <div className="project-copy">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="container">
          <div className="section-heading light">
            <div>
              <p className="eyebrow">What I do</p>
              <h2>From idea to launch</h2>
            </div>
            <p className="section-note">
              Practical development support for founders, businesses, and
              teams building useful digital products.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service" key={service.title}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section container" id="about">
        <div className="about-mark" aria-hidden="true">
          <span>MUHAMMAD<br />AMJAD</span>
          <i />
        </div>
        <div className="about-copy">
          <p className="eyebrow">A little about me</p>
          <h2>Clean code. Clear thinking. Useful products.</h2>
          <p>
            I&apos;m Muhammad Amjad, a software and app developer focused on
            building dependable products with strong foundations and simple,
            intuitive user experiences.
          </p>
          <p>
            I work across frontend, backend, and mobile development, bringing
            the pieces together from early product thinking through deployment.
          </p>
          <div className="about-details">
            <span><b>Based in</b> Pakistan</span>
            <span><b>Working with</b> Clients worldwide</span>
            <span><b>Email</b> <a href={`mailto:${email}`}>{email}</a></span>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-inner">
          <p className="eyebrow">Have a product in mind?</p>
          <h2>Let&apos;s build something<br />that delivers.</h2>
          <a className="contact-email" href={`mailto:${email}`}>
            {email}
            <ArrowUpRight />
          </a>
          <p className="response-note">
            Open to software, app, and full-stack development projects
          </p>
        </div>
      </section>

      <footer className="footer container">
        <a className="brand" href="#top">MUHAMMAD AMJAD<span>.</span></a>
        <p>Software &amp; App Developer · Available worldwide</p>
        <p>© {new Date().getFullYear()} Muhammad Amjad</p>
      </footer>
    </main>
  );
}
