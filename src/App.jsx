import Section from './components/Section'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About Nalini', href: '#about' },
  { label: 'Mission', href: '#mission' },
  { label: 'Programs', href: '#programs' },
  { label: 'Impact', href: '#impact' },
  { label: 'Join Us', href: '#join-us' },
]

const programs = [
  {
    title: 'Confidence & Leadership Circles',
    text: 'Safe, practical spaces where women build confidence, speak with clarity, support each other, and grow into visible leadership.',
  },
  {
    title: 'Career Restart & Growth Support',
    text: 'Guidance for women who are restarting, changing direction, returning after a break, or preparing for the next professional step.',
  },
  {
    title: 'Mentorship & Community Network',
    text: 'A women-helping-women support system built around mentorship, accountability, encouragement, and real community connection.',
  },
  {
    title: 'Technology & Innovation Readiness',
    text: 'Helping women become more confident with modern tools, digital skills, entrepreneurship, and innovation-led opportunities.',
  },
]

const impactStats = [
  { number: '1', label: 'Founder-led mission with a clear women empowerment focus' },
  { number: '3', label: 'Core values: courage, community, and action' },
  { number: '100+', label: 'Women to inspire, mentor, and support in the first phase' },
]

export default function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="#home" aria-label="SthreePower home">
            <img src="/logo.png" alt="SthreePower logo" className="brand-logo" />
            <div>
              <span className="brand-title">SthreePower</span>
              <span className="brand-tag">Women. Strength. Purpose. Action.</span>
            </div>
          </a>

          <nav className="nav">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Founder-led women empowerment platform</p>
              <h1>Building a bold community where women rise with confidence, clarity, and courage.</h1>
              <p className="hero-text">
                SthreePower is created to help women feel seen, supported, and strong enough to take
                action. It brings together mentorship, leadership, practical guidance, community support,
                and a deeply human belief: when one woman rises, she creates space for many more to rise.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#about">
                  Meet Nalini
                </a>
                <a className="btn btn-secondary" href="#programs">
                  Explore Programs
                </a>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-badge">SthreePower Promise</div>
              <h2>Warm in approach. Bold in purpose. Practical in action.</h2>
              <p>
                This is not only a website. It is the first public face of a movement built around
                resilience, leadership, service, and women helping women move forward.
              </p>
              <ul>
                <li>Supportive and community-first</li>
                <li>Action-oriented, not just inspirational</li>
                <li>Professional, credible, and founder-led</li>
                <li>Built for real women, real stories, and real growth</li>
              </ul>
            </div>
          </div>
        </section>

        <Section
          id="about"
          title="About Nalini Mosali"
          intro="Nalini Mosali represents the spirit behind SthreePower: resilient, warm, bold, service-minded, and committed to helping women become stronger in life, career, leadership, and community."
        >
          <div className="about-grid">
            <div className="profile-card">
              <div className="profile-mark">NM</div>
              <h3>Nalini Mosali</h3>
              <p className="role-text">Founder • Mentor • Women Empowerment Leader • IT & Innovation Professional</p>
              <p>
                Nalini’s leadership style brings together strength and compassion. Her work reflects a
                belief that women do not need only motivation — they need confidence, guidance, opportunity,
                visibility, and a trusted community around them.
              </p>
            </div>

            <div className="story-card">
              <h3>Founder Story</h3>
              <p>
                SthreePower is shaped around Nalini’s personality and purpose: extremely resilient,
                warm, supportive, bold, and action-oriented. Her vision is to create a platform where women
                can move from hesitation to confidence, from isolation to community, and from ideas to real
                execution.
              </p>
              <p>
                As a founder and mentor, Nalini brings the mindset of a builder. She values discipline,
                responsibility, learning, technology, innovation, and service. The platform is designed to
                reflect that same energy — professional enough to be trusted, warm enough to feel personal,
                and strong enough to inspire action.
              </p>
            </div>
          </div>

          <div className="values-grid">
            <article className="value-card">
              <span>01</span>
              <h4>Resilient Leadership</h4>
              <p>Leading with courage, consistency, and the ability to keep moving even when the path is difficult.</p>
            </article>
            <article className="value-card">
              <span>02</span>
              <h4>Women Helping Women</h4>
              <p>Creating a trusted circle where women support, mentor, refer, encourage, and uplift one another.</p>
            </article>
            <article className="value-card">
              <span>03</span>
              <h4>Action Over Talk</h4>
              <p>Turning empowerment into practical steps: programs, guidance, opportunities, visibility, and execution.</p>
            </article>
          </div>
        </Section>

        <Section
          id="mission"
          title="Our Mission"
          intro="SthreePower exists to build confidence, create opportunities, and help women take meaningful steps toward personal, professional, and community growth."
        >
          <div className="two-column">
            <div className="card feature-card">
              <h3>What We Stand For</h3>
              <p>
                We stand for women who are ready to restart, rise, lead, create, learn, and contribute.
                We believe empowerment should be practical, emotional, professional, and community-driven
                at the same time.
              </p>
            </div>
            <div className="card feature-card">
              <h3>What We Do Not Want</h3>
              <p>
                We do not want a generic, template-like platform. We do not want empty slogans, unclear
                messaging, or a website that looks disconnected from the founder’s heart. SthreePower
                should feel personal, strong, credible, and alive.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="programs"
          title="Programs & Focus Areas"
          intro="These areas make the platform feel real and expandable. Each program can later become its own detailed page, event, workshop, or community initiative."
        >
          <div className="card-grid">
            {programs.map((program) => (
              <article className="card program-card" key={program.title}>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="impact"
          title="Impact Goals"
          intro="The goal is to create a platform that starts simple, but grows into a strong ecosystem for women empowerment."
        >
          <div className="stats-grid">
            {impactStats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.number}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="join-us"
          title="Join the Movement"
          intro="This section gives your website a clear call to action so visitors know what to do next."
        >
          <div className="cta-panel">
            <div>
              <h3>Be part of SthreePower</h3>
              <p>
                Whether you want to mentor, learn, volunteer, collaborate, or support the mission,
                SthreePower is being built as a place where women can connect with purpose and move
                forward together.
              </p>
            </div>
            <a className="btn btn-primary" href="mailto:hello@sthreepower.org">
              Contact SthreePower
            </a>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>SthreePower</strong>
            <p>Women empowerment through courage, community, mentorship, and action.</p>
          </div>
          <p>© 2026 SthreePower. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}