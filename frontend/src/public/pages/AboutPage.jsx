import React from 'react';

export function AboutPage({ settings, onNavigate }) {
  return (
    <section className="pub-section">
      <div className="pub-container pub-about-grid">
        <div className="reveal">
          <span className="pub-section-eyebrow">About {settings.businessName}</span>
          <h1 className="pub-section-title">
            A Modern Multibrand Dealership Built Around Clarity.
          </h1>
          <p className="pub-section-sub" style={{ marginTop: 14 }}>
            Located in {settings.address}, {settings.businessName} brings together electric
            scooters, fuel-efficient commuters, and performance motorcycles under one roof.
          </p>
          <p className="pub-section-sub" style={{ marginTop: 12 }}>
            We focus on straightforward vehicle comparisons, transparent on-road pricing,
            guided test rides, and dependable after-sales support.
          </p>
          <div className="pub-hero-ctas" style={{ marginTop: 24 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('Vehicles')}
            >
              Explore Catalogue
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onNavigate('Contact')}
            >
              Visit Showroom
            </button>
          </div>
        </div>
        <div className="reveal">
          <img
            src="/images/about-showroom.jpg"
            alt="DMS AUTOS Showroom"
            className="pub-about-photo"
          />
        </div>
      </div>
    </section>
  );
}
