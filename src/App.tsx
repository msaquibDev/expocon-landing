import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';

function App() {
  return (
    <main className="site-shell">
      <nav className="nav container">
        <a className="brand" href="#top" aria-label="ExpoCon home">
          <img src="/expocon.png" alt="ExpoCon" />
        </a>
        <a className="nav-link" href="#about">
          About ExpoCon <ArrowUpRight size={16} strokeWidth={2.5} />
        </a>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <p className="eyebrow">An exhibition of what&apos;s next</p>
          <h1>See the future<br /><span>take shape.</span></h1>
          <p className="hero-text">
            ExpoCon brings bold ideas, ambitious makers, and curious people together under one roof.
          </p>
          <a className="primary-button" href="mailto:hello@expocon.com?subject=ExpoCon%20updates">
            Get event updates <ArrowUpRight size={18} strokeWidth={2.5} />
          </a>
        </div>

        <div className="hero-art" aria-label="ExpoCon colorful geometric mark">
          <div className="art-glow" />
          <img src="/expocon.png" alt="" />
          <span className="art-label">Ideas in motion</span>
        </div>
      </section>

      <section className="details container" id="about">
        <div className="detail-intro">
          <p className="eyebrow">Save the feeling</p>
          <h2>One place.<br />Many possibilities.</h2>
        </div>
        <div className="detail-content">
          <p>
            Discover new work, meet the people behind it, and leave with a fresh perspective. ExpoCon is a focused space for the next big thing.
          </p>
          <div className="detail-list">
            <div className="detail-item">
              <CalendarDays size={20} />
              <div><span>When</span><strong>Coming soon</strong></div>
            </div>
            <div className="detail-item">
              <MapPin size={20} />
              <div><span>Where</span><strong>Coming soon</strong></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer container">
        <span>© ExpoCon</span>
        <span>Make room for what&apos;s next.</span>
      </footer>
    </main>
  );
}

export default App;
