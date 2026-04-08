import React from 'react';
import './Home.css';

const Home = ({ onNavigate }) => {
  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="home-nav">
        <div className="nav-brand">
          <div className="brand-logo">
            {/* Simple camera lens icon */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
              <circle cx="12" cy="13" r="4"></circle>
            </svg>
          </div>
          Photosnap
        </div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => onNavigate('magic')}>Magic Eraser</button>
          <button className="nav-link" onClick={() => onNavigate('passport')}>Passport Maker</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="glow glow-primary"></div>
          <div className="glow glow-secondary"></div>
        </div>
        
        <div className="hero-content">
          <span className="hero-badge">Deep-Learning AI Powered</span>
          <h1 className="hero-title">
            Professional <br />
            <span className="gradient-text">Passphotos in Seconds.</span>
          </h1>
          <p className="hero-subtitle">
            Instantly remove backgrounds, align faces, and generate print-ready passport layouts complying with international standards—all happening privately in your browser.
          </p>
          
          <div className="hero-actions">
            <button className="btn-get-started" onClick={() => onNavigate('magic')}>
              Get Started
              <svg className="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <p className="action-subtext">No signup required. 100% free and private.</p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <p className="trust-label">Trusted by professionals to share perfectly formatted photos on</p>
        <div className="trust-logos">
          {/* LinkedIn Logo */}
          <div className="logo-item">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.475-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </div>
          {/* Twitter / X Logo */}
          <div className="logo-item">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            Social
          </div>
          {/* General Corporate Logo (Briefcase) */}
          <div className="logo-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
            Corporate Apps
          </div>
          {/* ID/License Icon */}
          <div className="logo-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="4"></line>
              <line x1="8" y1="2" x2="8" y2="4"></line>
              <circle cx="9" cy="11" r="2"></circle>
              <rect x="13" y="9" width="4" height="2"></rect>
              <rect x="13" y="13" width="4" height="2"></rect>
            </svg>
            Gov ID Systems
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
