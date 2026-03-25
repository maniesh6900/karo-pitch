import './App.css'

const steps = [
  {
    icon: '📤',
    title: 'Apply with your pitch deck',
    text: 'Share a concise deck and key metrics so we can evaluate fit quickly.',
  },
  {
    icon: '✅',
    title: 'Get shortlisted',
    text: 'KaroStartup analysts score decks and invite the most promising founders.',
  },
  {
    icon: '🎤',
    title: 'Pitch live to investors',
    text: 'Deliver a 6-minute pitch followed by sharp investor Q&A.',
  },
  {
    icon: '🚀',
    title: 'Raise and scale',
    text: 'Close capital, unlock perks, and get featured across the KaroStartup network.',
  },
]

const categories = [
  'D2C brands',
  'Consumer startups',
  'MSMEs',
  'SaaS startups',
  'Manufacturing',
  'Bharat-first ideas',
]

const investors = [
  {
    name: 'Capital Collective',
    text: 'Early-stage fund focused on resilient consumer and SaaS plays.',
  },
  {
    name: 'Operator Angels',
    text: 'Founders backing founders with GTM and distribution know-how.',
  },
  {
    name: 'Coastal Ventures',
    text: 'Checks from ₹50L–₹3Cr for Bharat-focused products.',
  },
]

const startups = [
  {
    tag: 'D2C',
    name: 'EarthyBrew',
    text: 'Clean-label beverages tailored to tier-2 tastes with sustainable sourcing.',
  },
  {
    tag: 'SaaS',
    name: 'LedgerLoop',
    text: 'Accounts receivable automation for MSMEs with vernacular workflows.',
  },
  {
    tag: 'Manufacturing',
    name: 'FabNext',
    text: 'Smart factory retrofits that cut downtime by 22% using edge AI.',
  },
  {
    tag: 'Bharat',
    name: 'GramKart',
    text: 'Village commerce stack connecting kiranas with direct farm supply.',
  },
]

function App() {
  return (
    <div className="page">
      <header>
        <div className="wrapper">
          <nav>
            <div className="logo">
              <span />
              Karo Pitch
            </div>
            <div className="nav-actions">
              <a className="btn btn-ghost" href="#about">
                About
              </a>
              <a className="btn btn-primary" href="#apply">
                Apply Now
              </a>
            </div>
          </nav>

          <div className="hero">
            <div className="hero-copy">
              <div className="badge">Live pitch day · Pan-India founders</div>
              <h1>Pitch Your Startup to India&apos;s Top Investors.</h1>
              <p>
                Karo Pitch is where founders from across India present their bold ideas, connect with marquee investors,
                and unlock capital to scale faster.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#apply">
                  Apply to Pitch
                </a>
                <a className="btn" href="#startups">
                  Explore Startups
                </a>
              </div>
              <div className="hero-meta">
                <div className="pill-card">
                  <strong>3000+</strong>
                  <div>Applications from Tier 1-3 cities</div>
                </div>
                <div className="pill-card">
                  <strong>₹50 Cr+</strong>
                  <div>Investor interest pledged</div>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="glass">
                <h3 className="subhead">Upcoming Pitch Room</h3>
                <div className="stat-grid">
                  <div className="stat">
                    <strong>14</strong>
                    <span>Investors confirmed</span>
                  </div>
                  <div className="stat">
                    <strong>8</strong>
                    <span>Startups on stage</span>
                  </div>
                  <div className="stat">
                    <strong>27 Apr</strong>
                    <span>Next cohort</span>
                  </div>
                  <div className="stat">
                    <strong>Live</strong>
                    <span>Mumbai · Hybrid</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section" id="about">
          <div className="wrapper">
            <div className="section-header">
              <div>
                <h2>About Karo Pitch</h2>
                <p>
                  Karo Pitch was created to level the fundraising field for founders across Bharat. Thousands of builders
                  are creating enduring businesses but struggle to access investors. We curate pitch events, discovery,
                  and feedback loops that connect these founders with the right capital partners.
                </p>
              </div>
            </div>
            <div className="cards">
              <div className="card">
                <h3>What it is</h3>
                <p>A focused pitch platform bringing investors, mentors, and selected startups into one streamlined program.</p>
              </div>
              <div className="card">
                <h3>Why it exists</h3>
                <p>Too many strong founders are invisible to capital. Karo Pitch spotlights them with data-backed curation.</p>
              </div>
              <div className="card">
                <h3>Our mission</h3>
                <p>Champion founders across Bharat by giving them a stage, storytelling support, and investor access to raise and scale.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="how">
          <div className="wrapper">
            <div className="section-header">
              <div>
                <h2>How It Works</h2>
                <p>A simple four-step path from application to funding. We keep timelines crisp and feedback actionable.</p>
              </div>
            </div>
            <div className="steps">
              {steps.map((step) => (
                <div className="step" key={step.title}>
                  <div className="icon">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="who">
          <div className="wrapper">
            <div className="section-header">
              <div>
                <h2>Who Can Apply</h2>
                <p>We welcome ambitious teams from every corner of India building for consumers and businesses alike.</p>
              </div>
            </div>
            <div className="badges">
              {categories.map((cat) => (
                <div className="pill" key={cat}>
                  {cat}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="investors">
          <div className="wrapper">
            <div className="section-header">
              <div>
                <h2>Meet Investors Looking for the Next Big Startup</h2>
                <p>Leading angels, micro-VCs, and operator funds join each pitch room. Investor roster rotates every cohort.</p>
              </div>
            </div>
            <div className="investors">
              {investors.map((inv) => (
                <div className="investor-card" key={inv.name}>
                  <h3>{inv.name}</h3>
                  <p>{inv.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="startups">
          <div className="wrapper">
            <div className="section-header">
              <div>
                <h2>Featured Startups</h2>
                <p>Recent teams showcased on Karo Pitch. Dummy data for demo.</p>
              </div>
            </div>
            <div className="startups">
              {startups.map((startup) => (
                <div className="startup-card" key={startup.name}>
                  <div className="tag">{startup.tag}</div>
                  <h3>{startup.name}</h3>
                  <p>{startup.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="karostartup">
          <div className="wrapper">
            <div className="section-header">
              <div>
                <h2>About KaroStartup</h2>
                <p>
                  KaroStartup is a startup media and community platform publishing thousands of founder stories and resources. With a large, engaged founder network across India, KaroStartup spotlights emerging companies and helps them connect with capital, talent, and customers.
                </p>
              </div>
            </div>
            <div className="cards">
              <div className="card">
                <h3>Media Platform</h3>
                <p>Thousands of startup stories and playbooks reach founders daily.</p>
              </div>
              <div className="card">
                <h3>Founder Community</h3>
                <p>Events, peer groups, and mentoring spanning metros to tier-3 cities.</p>
              </div>
              <div className="card">
                <h3>Signal for Investors</h3>
                <p>Data-rich features help investors discover verified, upcoming teams.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="apply">
          <div className="wrapper">
            <div className="cta">
              <div className="cta-content">
                <h2>Ready to Pitch Your Startup?</h2>
                <p>Submit your deck, get curated feedback, and pitch live to investors who are actively deploying.</p>
                <div className="cta-actions">
                  <a className="btn btn-primary" href="#apply">
                    Apply Now
                  </a>
                  <a className="btn" href="#investors">
                    Partner With Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrapper">© 2026 Karo Pitch · Built for the founders of Bharat</div>
      </footer>
    </div>
  )
}

export default App
