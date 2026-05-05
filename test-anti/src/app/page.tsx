import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <nav className="navbar" aria-label="Main Navigation">
        <div className="container flex justify-between items-center">
          <Link href="/" className="logo" aria-label="Omnicod Home">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#paint0_linear)"/>
              <path d="M2 17L12 22L22 17" stroke="url(#paint1_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="url(#paint2_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="paint0_linear" x1="12" y1="2" x2="12" y2="12" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1"/>
                  <stop offset="1" stopColor="#a855f7"/>
                </linearGradient>
                <linearGradient id="paint1_linear" x1="12" y1="17" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1"/>
                  <stop offset="1" stopColor="#a855f7"/>
                </linearGradient>
                <linearGradient id="paint2_linear" x1="12" y1="12" x2="12" y2="17" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6366f1"/>
                  <stop offset="1" stopColor="#a855f7"/>
                </linearGradient>
              </defs>
            </svg>
            Omnicod
          </Link>
          <ul className="nav-links">
            <li><Link href="#features">Features</Link></li>
            <li><Link href="#how-it-works">How it Works</Link></li>
            <li><Link href="#pricing">Pricing</Link></li>
            <li><Link href="#customers">Customers</Link></li>
          </ul>
          <div className="flex items-center gap-4">
            <Link href="/login" className="btn btn-outline">Log in</Link>
            <Link href="/signup" className="btn btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="section items-center justify-center flex-col text-center" style={{ paddingTop: '10rem', minHeight: '100vh', display: 'flex' }}>
          <div className="hero-bg">
            <div className="hero-glow"></div>
          </div>
          
          <div className="container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', zIndex: 10 }}>
            <div className="glass-panel" style={{ padding: '0.5rem 1rem', borderRadius: '100px', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ background: 'var(--primary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 'bold' }}>New</span>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Omnicod 2.0 is now available. Read the announcement &rarr;</span>
            </div>
            
            <h1 id="hero-heading" style={{ maxWidth: '800px' }}>
              Data analytics that feels like magic.
            </h1>
            
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.25rem' }}>
              Unleash the power of your data with beautiful, interactive dashboards and real-time insights. Build faster and scale effortlessly with Omnicod.
            </p>
            
            <div className="flex justify-center gap-4" style={{ marginTop: '1rem' }}>
              <Link href="/start" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
                Start for free
              </Link>
              <Link href="/demo" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
                Book a demo
              </Link>
            </div>

            <div className="glass-panel animate-float" style={{ marginTop: '4rem', padding: '1rem', width: '100%', maxWidth: '1000px', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, var(--background))', zIndex: 1, pointerEvents: 'none', top: '70%' }}></div>
              <Image 
                src="/hero-dashboard.png" 
                alt="Omnicod Dashboard Interface" 
                width={1200} 
                height={800} 
                style={{ width: '100%', height: 'auto', borderRadius: '16px' }}
                priority
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="section container">
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1rem' }}>Everything you need to grow</h2>
            <p>Our platform provides a comprehensive suite of tools designed to help you analyze, visualize, and act on your data instantly.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card glass-panel">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3>Real-time Analytics</h3>
              <p>Monitor your core metrics in real time. Our distributed infrastructure ensures that your data is always up to date and accessible.</p>
            </div>
            
            <div className="feature-card glass-panel">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <h3>Predictive Modeling</h3>
              <p>Leverage cutting-edge AI models to forecast trends and make data-driven decisions before the competition catches up.</p>
            </div>

            <div className="feature-card glass-panel">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
              </div>
              <h3>Custom Dashboards</h3>
              <p>Drag and drop widgets to build stunning, customized dashboards that tell the exact story you need them to.</p>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="section container">
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '1rem' }}>Simple, transparent pricing</h2>
            <p>Choose the plan that fits your needs. No hidden fees, no surprises. Upgrade or cancel anytime.</p>
          </div>

          <div className="pricing-grid">
            <div className="pricing-card glass-panel">
              <h3>Starter</h3>
              <p>Perfect for individuals and small projects.</p>
              <div className="price">$19<span>/mo</span></div>
              <ul className="pricing-features">
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Up to 5 projects</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Basic analytics</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> 24-hour support response time</li>
              </ul>
              <Link href="/signup" className="btn btn-outline" style={{ width: '100%' }}>Get Starter</Link>
            </div>

            <div className="pricing-card glass-panel popular">
              <div className="pricing-badge">Popular</div>
              <h3>Pro</h3>
              <p>Ideal for growing businesses and teams.</p>
              <div className="price">$49<span>/mo</span></div>
              <ul className="pricing-features">
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Unlimited projects</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Advanced analytics & AI models</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Custom dashboards</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> 1-hour support response time</li>
              </ul>
              <Link href="/signup" className="btn btn-primary" style={{ width: '100%' }}>Get Pro</Link>
            </div>

            <div className="pricing-card glass-panel">
              <h3>Enterprise</h3>
              <p>Advanced security and control for large organizations.</p>
              <div className="price">$199<span>/mo</span></div>
              <ul className="pricing-features">
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Everything in Pro</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Dedicated success manager</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Single Sign-On (SSO)</li>
                <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Custom SLA</li>
              </ul>
              <Link href="/contact" className="btn btn-outline" style={{ width: '100%' }}>Contact Sales</Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section container text-center">
          <div className="glass-panel" style={{ padding: '6rem 2rem', position: 'relative', overflow: 'hidden' }}>
            <div className="hero-glow" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '800px', height: '800px' }}></div>
            <div style={{ position: 'relative', zIndex: 10 }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Ready to transform your data?</h2>
              <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.25rem' }}>
                Join thousands of forward-thinking companies that rely on Omnicod to grow their business.
              </p>
              <Link href="/signup" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.25rem' }}>
                Start your free trial
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="logo" aria-label="Omnicod Home" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="url(#paint0_linear_footer)"/>
                <defs>
                  <linearGradient id="paint0_linear_footer" x1="12" y1="2" x2="12" y2="12" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1"/>
                    <stop offset="1" stopColor="#a855f7"/>
                  </linearGradient>
                </defs>
              </svg>
              Omnicod
            </Link>
            <p style={{ fontSize: '0.875rem' }}>
              Empowering teams to make data-driven decisions with beautiful, intuitive analytics.
            </p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <ul className="footer-links">
              <li><Link href="#">Features</Link></li>
              <li><Link href="#">Integrations</Link></li>
              <li><Link href="#">Pricing</Link></li>
              <li><Link href="#">Changelog</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><Link href="#">About Us</Link></li>
              <li><Link href="#">Careers</Link></li>
              <li><Link href="#">Blog</Link></li>
              <li><Link href="#">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms of Service</Link></li>
              <li><Link href="#">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Omnicod Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">Twitter</Link>
            <Link href="#" aria-label="GitHub">GitHub</Link>
            <Link href="#" aria-label="LinkedIn">LinkedIn</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
