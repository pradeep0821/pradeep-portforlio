import React, { useEffect, useState } from "react";
import {
  GitHub,
  Mail,
  NorthEast,
  Menu,
  Close,
  Code,
  Terminal,
  Layers,
  AutoAwesome,
  ArrowDownward,
  Send
} from "@mui/icons-material";

const projects = [
  {
    num: "01",
    name: "JKC — Distributor Portal",
    type: "Full-stack platform",
    desc: "A distributor ordering experience integrating client APIs, persistent data, Redis caching and role-aware workflows.",
    tags: ["React", "Node.js", "MongoDB", "Redis", "REST APIs"],
    color: "violet",
    featured: true
  },
  {
    num: "02",
    name: "Learning Portal",
    type: "Learning & administration",
    desc: "A MERN learning platform with SSO, course assignment, quizzes, progress tracking and distinct admin/user experiences.",
    tags: ["MERN", "SSO", "MongoDB", "Dashboard"],
    color: "blue"
  },
  {
    num: "03",
    name: "GitLab Intelligence Hub",
    type: "Developer productivity",
    desc: "A dashboard experience bringing GitLab pipeline and developer insights into a clear, actionable interface.",
    tags: ["React", "Node.js", "GitLab APIs", "Analytics"],
    color: "green"
  },
  {
    num: "04",
    name: "IBM watsonx.ai Integration",
    type: "AI & connected systems",
    desc: "A web experience integrating AI prompt workflows and connected systems using React, Java and MQTT.",
    tags: ["React", "Java", "Spring Boot", "MQTT"],
    color: "orange"
  },
  {
    num: "05",
    name: "HR+ / Asset Management",
    type: "Enterprise tooling",
    desc: "Administrative interfaces for employee, asset and operational workflows with structured data and reusable UI.",
    tags: ["React", "MUI", "REST APIs", "Dashboards"],
    color: "pink"
  },
  {
    num: "06",
    name: "NetZero Analytics",
    type: "Data visualization",
    desc: "An analytics interface focused on translating operational and sustainability data into readable insights.",
    tags: ["React", "Charts", "Data UI", "Analytics"],
    color: "cyan"
  }
];

const skills = [
  "React.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Redis",
  "PostgreSQL",
  "REST APIs",
  "Next.js",
  "Redux",
  "Material UI",
  "Git / GitLab",
  "Postman",
  "CI/CD"
];

const nav = ["Work", "About", "Skills", "Journey", "Contact"];

function App() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", fn);

    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });

    setMenu(false);
  };

  return (
    <div className="app">
      <div className="noise" />

      <header className={scrolled ? "header scrolled" : "header"}>
        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("home");
          }}
        >
          <span className="brandmark">
            P<span>.</span>
          </span>

          <span>
            PRadeep
            <span className="brand-muted">/ DEV</span>
          </span>
        </a>

        <nav className={menu ? "nav open" : "nav"}>
          {nav.map((n) => (
            <button key={n} onClick={() => go(n.toLowerCase())}>
              {n}
            </button>
          ))}
        </nav>

        <a className="nav-cta" href="mailto:your.email@example.com">
          Let's talk <NorthEast />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <Close /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO SECTION */}

        <section id="home" className="hero section-wrap">
          <div className="hero-grid" />

          <div className="hero-content">
            <div className="availability">
              <span className="pulse" />
              OPEN TO OPPORTUNITIES
              <span className="avail-line" />
            </div>

            <p className="eyebrow">
              FULL STACK DEVELOPER · INDIA
            </p>

            <h1>
              Building digital
              <br />
              experiences that
              <br />
              <span className="gradient-text">
                make an impact.
              </span>
            </h1>

            <p className="hero-desc">
              I turn complex ideas into intuitive, scalable web applications.
              Focused on React, the MERN stack and engineering better
              experiences—one product at a time.
            </p>

            <div className="hero-actions">
              <button
                className="button-primary"
                onClick={() => go("work")}
              >
                Explore my work <NorthEast />
              </button>

              <button
                className="button-secondary"
                onClick={() => go("contact")}
              >
                Get in touch <Send />
              </button>
            </div>

            <div className="hero-meta">
              <span>
                <b>3.6+</b> years building
              </span>

              <span className="meta-dot" />

              <span>
                <b>MERN</b> & full-stack
              </span>

              <span className="meta-dot" />

              <span>
                <b>Product-minded</b>
              </span>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract code-inspired visual">
            <div className="orb orb1" />
            <div className="orb orb2" />
            <div className="orbit orbit1" />
            <div className="orbit orbit2" />

            <div className="glass-card code-card">
              <div className="window-bar">
                <i />
                <i />
                <i />
                <span>developer.ts</span>
              </div>

              <div className="code-lines">
                <p>
                  <span className="ln">01</span>{" "}
                  <span className="purple">const</span>{" "}
                  <span className="cyan">developer</span> = {"{"}
                </p>

                <p>
                  <span className="ln">02</span>
                  &nbsp; mindset: <span className="green">'build'</span>,
                </p>

                <p>
                  <span className="ln">03</span>
                  &nbsp; stack: [<span className="green">'React'</span>,
                </p>

                <p>
                  <span className="ln">04</span>
                  &nbsp; &nbsp; <span className="green">'Node'</span>,{" "}
                  <span className="green">'MongoDB'</span>],
                </p>

                <p>
                  <span className="ln">05</span>
                  &nbsp; curiosity: <span className="orange">Infinity</span>,
                </p>

                <p>
                  <span className="ln">06</span>
                  &nbsp; focus: <span className="green">'impact'</span>
                </p>

                <p>
                  <span className="ln">07</span> {"}"};
                </p>
              </div>

              <div className="code-status">
                <span>
                  <span className="pulse" />
                  Ready to build
                </span>

                <span>⌁ JavaScript</span>
              </div>
            </div>

            <div className="floating-chip chip-a">
              <Code /> <span>Clean code</span>
            </div>

            <div className="floating-chip chip-b">
              <Layers /> <span>Scalable UI</span>
            </div>

            <div className="floating-chip chip-c">
              <AutoAwesome /> <span>Curious by nature</span>
            </div>
          </div>

          <button
            className="scroll-hint"
            onClick={() => go("work")}
          >
            <ArrowDownward /> SCROLL TO EXPLORE
          </button>
        </section>

        {/* PROJECTS SECTION */}

        <section id="work" className="section-wrap section work-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED PROJECTS</p>

              <h2>
                Where ideas become
                <br />
                <span className="gradient-text">real products.</span>
              </h2>
            </div>

            <p className="section-note">
              A selection of projects, systems and interfaces I've helped
              bring to life.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((p) => (
              <article
                className={`project-card ${p.color} ${
                  p.featured ? "featured" : ""
                }`}
                key={p.num}
              >
                <div className="project-top">
                  <span className="project-number">{p.num} / 06</span>
                  <span className="project-type">{p.type}</span>
                </div>

                <div className="project-visual">
                  <div className="visual-grid" />

                  <div className="visual-icon">
                    {p.num === "01" ? (
                      <Layers />
                    ) : p.num === "02" ? (
                      <Terminal />
                    ) : p.num === "03" ? (
                      <Code />
                    ) : (
                      <AutoAwesome />
                    )}
                  </div>

                  <div className="visual-orbit" />
                </div>

                <div className="project-body">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>

                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className="project-bottom">
                  <span>CASE STUDY · EXPERIENCE</span>
                  <NorthEast />
                </div>
              </article>
            ))}
          </div>

          <p className="confidential-note">
            Some work is part of confidential client projects. Descriptions
            focus on functionality and technologies without exposing private
            details.
          </p>
        </section>

        {/* ABOUT SECTION */}

        <section id="about" className="section-wrap section about-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A LITTLE ABOUT ME</p>

              <h2>
                Engineer by craft.
                <br />
                <span className="gradient-text">Curious by nature.</span>
              </h2>
            </div>
          </div>

          <div className="about-layout">
            <div className="about-copy">
              <p className="about-lead">
                I’m a Full Stack Developer who enjoys turning complex
                requirements into useful, thoughtful digital experiences.
              </p>

              <p>
                My day-to-day work spans frontend architecture, API
                integration, backend logic, database interactions and
                collaborating to ship features that people can actually use.
              </p>

              <p>
                From responsive React interfaces to connected services, data
                flows and role-based applications, I enjoy the whole
                journey—from figuring out the problem to polishing the
                experience.
              </p>

              <p className="about-quote">
                “Good software isn't just functional. It's understandable,
                dependable and a pleasure to use.”
              </p>
            </div>

            <div className="about-stats">
              <div className="stat">
                <strong>3.6<span>+</span></strong>
                <span>Years of experience</span>
              </div>

              <div className="stat">
                <strong>6<span>+</span></strong>
                <span>Project snapshots</span>
              </div>

              <div className="stat">
                <strong>MERN</strong>
                <span>Core stack</span>
              </div>

              <div className="stat">
                <strong>∞</strong>
                <span>Things to learn</span>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}

        <section id="skills" className="section-wrap section skills-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MY TOOLKIT</p>

              <h2>
                Tools I use to
                <br />
                <span className="gradient-text">get things done.</span>
              </h2>
            </div>

            <p className="section-note">
              A practical toolkit across frontend, backend, data and delivery.
            </p>
          </div>

          <div className="skill-groups">
            <div className="skill-group">
              <h3>
                <span className="skill-icon">
                  <Code />
                </span>
                DEVELOPMENT
              </h3>

              <div className="skills-list">
                {skills.map((s) => (
                  <span key={s} className="skill-pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3>
                <span className="skill-icon">
                  <Terminal />
                </span>
                ENGINEERING PRACTICE
              </h3>

              <div className="skills-list">
                {[
                  "Responsive UI",
                  "API Integration",
                  "Role-based flows",
                  "State management",
                  "Debugging",
                  "Performance",
                  "Component architecture",
                  "Agile collaboration"
                ].map((s) => (
                  <span key={s} className="skill-pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}

        <section id="journey" className="section-wrap section journey-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE JOURNEY</p>

              <h2>
                Learning. Building.
                <br />
                <span className="gradient-text">Moving forward.</span>
              </h2>
            </div>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-marker" />

              <div className="timeline-date">2026 — PRESENT</div>

              <div className="timeline-content">
                <h3>Full Stack Developer</h3>
                <p className="timeline-company">Inheritx Solutions</p>

                <p>
                  Building web solutions and working across React, backend
                  services, integrations and product workflows.
                </p>

                <div className="tags">
                  <span>React</span>
                  <span>MERN</span>
                  <span>Full Stack</span>
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-marker" />

              <div className="timeline-date">2023 — 2026</div>

              <div className="timeline-content">
                <h3>Software Development</h3>
                <p className="timeline-company">
                  Previous professional experience
                </p>

                <p>
                  Developed web applications, interfaces and integrations
                  while growing as a full-stack engineer.
                </p>

                <div className="tags">
                  <span>JavaScript</span>
                  <span>React</span>
                  <span>Node.js</span>
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-marker" />

              <div className="timeline-date">2019 — 2023</div>

              <div className="timeline-content">
                <h3>B.Tech — Electronics & Communication</h3>
                <p className="timeline-company">MIT / engineering studies</p>

                <p>
                  Built the foundation for problem solving, engineering
                  thinking and a career in software development.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}

        <section id="contact" className="section-wrap contact-section">
          <div className="contact-glow" />

          <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>

          <h2>
            Let's build something
            <br />
            <span className="gradient-text">meaningful.</span>
          </h2>

          <p className="contact-desc">
            I'm always open to connecting about great teams, interesting
            challenges and opportunities to create impact.
          </p>

          <a
            className="button-primary contact-button"
            href="mailto: yadeepjoshi005@gmail.com"
          >
            Say hello <NorthEast />
          </a>

          <div className="socials">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <GitHub /> GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="linkedin-text">in</span> LinkedIn
            </a>

            <a href="mailto:yadeepjoshi005@gmail.com">
              <Mail /> Email
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Pradeep Joshi</span>

        <span>DESIGNED WITH INTENTION · BUILT WITH REACT</span>

        <button onClick={() => go("home")}>
          BACK TO TOP ↑
        </button>
      </footer>
    </div>
  );
}

export default App;
