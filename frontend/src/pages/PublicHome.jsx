import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const sections = [
  { id: 'hero', title: 'A complete warehouse & billing platform for your team' },
  { id: 'features', title: 'Built for warehouse teams & finance teams' },
  { id: 'cta', title: 'Ready to take control?' }
];

function PublicHome({ auth }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (auth) {
      navigate('/dashboard');
    }
  }, [auth, navigate]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">StockFlow</div>
        <nav className="topnav">
          <button onClick={() => scrollToSection('hero')}>Home</button>
          <button onClick={() => scrollToSection('features')}>Features</button>
          <button onClick={() => scrollToSection('cta')}>Book a demo</button>
        </nav>
        <div className="top-actions">
          <button className="button button-secondary" onClick={() => navigate('/login')}>
            Sign in
          </button>
          <button className="button button-primary" onClick={() => navigate('/login')}>
            Book now
          </button>
        </div>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <div className="hero-copy">
            <div className="hero-chip">Trusted by 120+ warehouses in Southeast Asia</div>
            <h1>The complete warehouse & billing platform for your team</h1>
            <p>Real-time inventory, purchase tracking, expiry alerts, and multi-role accounting — all in one place.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => navigate('/login')}>
                Book now
              </button>
              <button className="button button-outlined" onClick={() => navigate('/login')}>
                Sign in to dashboard
              </button>
            </div>
          </div>
        </section>

        <section id="features" className="feature-section">
          <div className="section-header">
            <span className="eyebrow">Platform features</span>
            <h2>Built for warehouse teams & finance teams</h2>
            <p>Two modules, one platform. Warehouse managers get stock control; accounts get billing — each scoped to their role.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <h3>Inventory in / out</h3>
              <p>Log every receipt and dispatch with batch-level history.</p>
            </article>
            <article className="feature-card">
              <h3>Purchase tracking</h3>
              <p>Raise and monitor purchase orders from issue to delivery.</p>
            </article>
            <article className="feature-card">
              <h3>Goods expiry</h3>
              <p>Automated expiry alerts and watch lists.</p>
            </article>
            <article className="feature-card">
              <h3>Low stock alerts</h3>
              <p>Threshold-based alerts for every SKU.</p>
            </article>
            <article className="feature-card feature-card-blue">
              <h3>Supplier billing</h3>
              <p>Match invoices to purchase orders automatically.</p>
            </article>
            <article className="feature-card feature-card-blue">
              <h3>Stock-out billing</h3>
              <p>Generate client invoices the moment goods leave the warehouse.</p>
            </article>
            <article className="feature-card feature-card-blue">
              <h3>Internal billing</h3>
              <p>Allocate cost to internal departments securely.</p>
            </article>
            <article className="feature-card">
              <h3>Role-based access</h3>
              <p>Each team member sees exactly the features they need.</p>
            </article>
          </div>
        </section>

        <section id="cta" className="cta-section">
          <div className="cta-panel">
            <h2>Ready to take control?</h2>
            <p>Book a free 30-minute demo. We'll show your team the full platform live.</p>
            <button className="button button-primary" onClick={() => navigate('/login')}>
              Book now
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default PublicHome;
