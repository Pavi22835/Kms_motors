import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bike,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  LayoutDashboard,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react';

const toTelHref = (phone) => {
  const digits = String(phone || '').replace(/\D/g, '');
  return `tel:${digits.length === 10 ? `+91${digits}` : `+${digits}`}`;
};

const FULL_BANNERS = [
  {
    id: 'showroom',
    filterKey: 'All',
    kicker: 'DMS AUTOS · Multibrand Showroom',
    heading: 'Your Journey. Your Ride.',
    ctaLabel: 'Explore Vehicles',
    image: '/images/banner-showroom.jpg',
    mobileImage: '/images/petrol-sport.jpg',
    alt: 'DMS AUTOS multi-brand two-wheeler showroom collection',
  },
  {
    id: 'electric',
    filterKey: 'Electric',
    kicker: 'DMS AUTOS · Electric Lineup',
    heading: 'Ride Electric. Ride Smarter.',
    ctaLabel: 'Explore Electric',
    image: '/images/banner-electric.jpg',
    mobileImage: '/images/ev-compact.jpg',
    alt: 'Electric scooters lineup in studio',
  },
  {
    id: 'petrol',
    filterKey: 'Petrol',
    kicker: 'DMS AUTOS · Petrol Motorcycles & Scooters',
    heading: 'Power Every Journey.',
    ctaLabel: 'Explore Petrol',
    image: '/images/banner-petrol.jpg',
    mobileImage: '/images/banner-petrol.jpg',
    alt: 'Petrol motorcycles and scooters lineup',
  },
  {
    id: 'commercial',
    filterKey: 'Commercial',
    kicker: 'DMS AUTOS · Commercial & Load',
    heading: 'Built for Your Business.',
    ctaLabel: 'Explore Commercial',
    image: '/images/hero-showroom-scooters.jpg',
    mobileImage: '/images/cargo-ev.jpg',
    alt: 'Commercial electric load vehicle',
  },
];

const NAV_ITEMS = ['Home', 'About', 'Vehicles', 'Contact'];

export function PublicSite({
  page,
  setPage,
  onOpenAdmin,
  vehicles,
  settings,
  filter,
  setFilter,
  query,
  setQuery,
  compare,
  setCompare,
  onOpenPublicModal,
  onQuickEnquiry,
}) {
  const [sortBy, setSortBy] = useState('default');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentSlide = FULL_BANNERS[activeSlide];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.address
  )}`;

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % FULL_BANNERS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page, filter, query]);

  const visibleVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = vehicles.filter((v) => {
      const catOk = filter === 'All' || v.type === filter;
      const textOk =
        !q ||
        v.name.toLowerCase().includes(q) ||
        (v.brand || '').toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q);
      return catOk && textOk;
    });

    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }
    return filtered;
  }, [vehicles, filter, query, sortBy]);

  const comparedVehicles = useMemo(
    () => vehicles.filter((v) => compare.includes(v.name)),
    [vehicles, compare]
  );

  const toggleCompare = (name, checked) => {
    setCompare((prev) =>
      checked ? (prev.includes(name) ? prev : [...prev, name]) : prev.filter((n) => n !== name)
    );
  };

  const navigate = (nextPage) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
  };

  function handleBannerAction(action) {
    if (action === 'vehicles') {
      navigate('Vehicles');
      return;
    }
    if (action === 'testdrive') {
      onOpenPublicModal('Test Drive');
      return;
    }
    onOpenPublicModal('Enquiry');
  }

  function handleContactSubmit(e) {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target));
    onQuickEnquiry({
      kind: formData.enquiryType || 'Leads',
      name: formData.name,
      phone: formData.phone,
      model: formData.model,
      notes: formData.notes,
    });
    e.target.reset();
    setContactSubmitted(true);
  }

  return (
    <div className="pub-shell">
      {/* Header / Navbar */}
      <header className="pub-header">
        <div className="pub-container pub-header-inner">
          <button
            type="button"
            className="pub-brand"
            onClick={() => navigate('Home')}
            aria-label={settings.businessName}
          >
            <img
              src="/images/dms-autos-emblem.png"
              alt="DMS AUTOS"
              className="pub-brand-logo"
            />
            <div className="pub-brand-text">
              <span className="pub-brand-name">{settings.businessName}</span>
              <span className="pub-brand-sub">Multi-brand Showroom</span>
            </div>
          </button>

          <nav className="pub-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                type="button"
                className={`pub-nav-link ${page === item ? 'active' : ''}`}
                onClick={() => navigate(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="pub-header-actions">
            <a
              href={toTelHref(settings.phone)}
              className="btn btn-ghost btn-sm pub-call-btn"
            >
              <Phone size={14} />
              {settings.phone}
            </a>
            <button
              type="button"
              className="btn btn-primary btn-sm pub-desktop-action"
              onClick={() => onOpenPublicModal('Test Drive')}
            >
              Book Test Ride
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm pub-desktop-action"
              onClick={onOpenAdmin}
              title="Open Dealer Management System"
            >
              <LayoutDashboard size={14} />
              DMS
            </button>
            <button
              type="button"
              className="pub-mobile-toggle"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="pub-mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                type="button"
                className={`pub-nav-link ${page === item ? 'active' : ''}`}
                style={{ textAlign: 'left', width: '100%' }}
                onClick={() => navigate(item)}
              >
                {item}
              </button>
            ))}
            <div className="pub-mobile-drawer-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPublicModal('Test Drive');
                }}
              >
                Book Test Ride
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
              >
                <LayoutDashboard size={14} />
                DMS Dashboard
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pub-main">
        {page === 'Home' && (
          <>
            {/* Full-Width Edge-to-Edge Cinematic Hero Banners */}
            <section className="pub-full-hero" aria-label="Featured Showroom Banners">
              <picture key={currentSlide.id}>
                <source media="(max-width: 720px)" srcSet={currentSlide.mobileImage} />
                <img
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  className="pub-full-hero-img"
                />
              </picture>
              <div className="pub-full-hero-scrim" />

              <div className="pub-container pub-full-hero-content">
                <div className="pub-full-hero-copy">
                  <span className="pub-full-hero-kicker">{currentSlide.kicker}</span>
                  <h1 className="pub-full-hero-title">{currentSlide.heading}</h1>
                  <div className="pub-hero-ctas">
                    <button
                      type="button"
                      className="btn btn-primary btn-lg"
                      onClick={() => {
                        setFilter(currentSlide.filterKey);
                        navigate('Vehicles');
                      }}
                    >
                      {currentSlide.ctaLabel}
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn pub-btn-ghost-dark btn-lg"
                      onClick={() => onOpenPublicModal('Test Drive')}
                    >
                      Book Test Ride
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="pub-full-hero-arrow left"
                aria-label="Previous banner"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + FULL_BANNERS.length) % FULL_BANNERS.length)
                }
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="pub-full-hero-arrow right"
                aria-label="Next banner"
                onClick={() => setActiveSlide((prev) => (prev + 1) % FULL_BANNERS.length)}
              >
                <ChevronRight size={20} />
              </button>

              <div className="pub-full-hero-dots" role="tablist" aria-label="Banner slides">
                {FULL_BANNERS.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={b.heading}
                    className={`pub-hero-dot ${idx === activeSlide ? 'active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  />
                ))}
              </div>
            </section>

            {/* Featured Lineup */}
            <section className="pub-section">
              <div className="pub-container">
                <div className="pub-section-head reveal">
                  <div>
                    <span className="pub-section-eyebrow">Featured Lineup</span>
                    <h2 className="pub-section-title">Popular Models in Stock</h2>
                    <p className="pub-section-sub">
                      Handpicked electric scooters, daily commuters, and performance bikes available
                      for test rides and immediate enquiry.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => navigate('Vehicles')}
                  >
                    Browse Full Catalogue
                    <ArrowRight size={15} />
                  </button>
                </div>

                <div className="pub-grid">
                  {vehicles.slice(0, 6).map((v) => (
                    <article className="pub-card reveal" key={v.id || v.name}>
                      <div className="pub-card-media">
                        <img
                          src={v.image}
                          alt={`${v.brand} ${v.name}`}
                          className="pub-card-img"
                          loading="lazy"
                        />
                        <span className="pub-card-badge">{v.type}</span>
                      </div>
                      <div className="pub-card-body">
                        <div>
                          <div className="pub-card-brand">{v.brand}</div>
                          <h3 className="pub-card-title">{v.name}</h3>
                        </div>
                        <div className="pub-card-specs">
                          <span>{v.rangeOrMileage || 'City & Highway'}</span>
                          <span>{v.power || 'Standard Trim'}</span>
                        </div>
                        <div className="pub-card-actions">
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => onOpenPublicModal('Enquiry', v.name)}
                          >
                            Enquire
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => onOpenPublicModal('Test Drive', v.name)}
                          >
                            Test Ride
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {page === 'Vehicles' && (
          <section className="pub-section">
            <div className="pub-container">
              <div className="pub-section-head">
                <div>
                  <span className="pub-section-eyebrow">Vehicle Catalogue</span>
                  <h1 className="pub-section-title">Explore All Two-Wheelers</h1>
                  <p className="pub-section-sub">
                    Showing {visibleVehicles.length} of {vehicles.length} models. Filter by
                    category, search by brand, or compare up to 3 models.
                  </p>
                </div>
              </div>

              <div className="pub-filter-bar">
                <div className="pub-pills" role="tablist" aria-label="Vehicle categories">
                  {['All', 'Electric', 'Petrol', 'Commercial'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={filter === cat}
                      className={`pub-pill ${filter === cat ? 'active' : ''}`}
                      onClick={() => setFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="pub-search-group">
                  <div className="pub-search-box">
                    <Search size={15} />
                    <input
                      type="search"
                      className="pub-search-input"
                      placeholder="Search model or brand..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <select
                    className="pub-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort vehicles"
                  >
                    <option value="default">Sort: Featured</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                  </select>
                </div>
              </div>

              {visibleVehicles.length === 0 ? (
                <div className="empty-state">
                  <span className="empty-state-icon">
                    <Bike size={20} />
                  </span>
                  <h4>No matching vehicles</h4>
                  <p>Try clearing your search query or switching back to all categories.</p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setFilter('All');
                      setQuery('');
                    }}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="pub-grid">
                  {visibleVehicles.map((v) => {
                    const isCompared = compare.includes(v.name);
                    return (
                      <article className="pub-card" key={v.id || v.name}>
                        <div className="pub-card-media">
                          <img
                            src={v.image}
                            alt={`${v.brand} ${v.name}`}
                            className="pub-card-img"
                            loading="lazy"
                          />
                          <span className="pub-card-badge">{v.type}</span>
                        </div>
                        <div className="pub-card-body">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                            <div>
                              <div className="pub-card-brand">{v.brand}</div>
                              <h3 className="pub-card-title">{v.name}</h3>
                            </div>
                            <label className="pub-compare-check">
                              <input
                                type="checkbox"
                                checked={isCompared}
                                onChange={(e) => toggleCompare(v.name, e.target.checked)}
                              />
                              Compare
                            </label>
                          </div>
                          <div className="pub-card-specs">
                            <span>{v.rangeOrMileage || 'City & Highway'}</span>
                            <span>{v.power || 'Standard Trim'}</span>
                          </div>
                          <div className="pub-card-actions">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => onOpenPublicModal('Enquiry', v.name)}
                            >
                              Get Quote
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => onOpenPublicModal('Test Drive', v.name)}
                            >
                              Test Ride
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {comparedVehicles.length > 0 && (
                <div className="pub-compare-bar">
                  <div>
                    <strong>Comparing {comparedVehicles.length} model(s):</strong>{' '}
                    <span style={{ color: '#cbd5e1', fontSize: 13 }}>
                      {comparedVehicles.map((v) => v.name).join(' · ')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        onOpenPublicModal('Enquiry', comparedVehicles[0]?.name || '')
                      }
                    >
                      Enquire Selected
                    </button>
                    <button
                      type="button"
                      className="btn pub-btn-ghost-dark btn-sm"
                      onClick={() => setCompare([])}
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {page === 'About' && (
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
                    onClick={() => navigate('Vehicles')}
                  >
                    Explore Catalogue
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => navigate('Contact')}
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
        )}

        {page === 'Contact' && (
          <section className="pub-section">
            <div className="pub-container">
              <div className="pub-section-head">
                <div>
                  <span className="pub-section-eyebrow">Showroom & Enquiries</span>
                  <h1 className="pub-section-title">Get in Touch</h1>
                  <p className="pub-section-sub">
                    Visit our showroom or send a quick enquiry for pricing, finance, or test rides.
                  </p>
                </div>
              </div>

              <div className="pub-contact-grid">
                <div className="pub-info-card">
                  <div className="pub-info-row">
                    <span className="pub-info-icon">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <strong>Showroom Address</strong>
                      <p style={{ color: 'var(--pub-muted)', fontSize: 13.5, marginTop: 4 }}>
                        {settings.address}
                      </p>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: 13, color: 'var(--pub-accent)', fontWeight: 600 }}
                      >
                        Open in Google Maps →
                      </a>
                    </div>
                  </div>

                  <div className="pub-info-row">
                    <span className="pub-info-icon">
                      <Phone size={18} />
                    </span>
                    <div>
                      <strong>Phone</strong>
                      <p style={{ color: 'var(--pub-muted)', fontSize: 13.5, marginTop: 4 }}>
                        <a href={toTelHref(settings.phone)} style={{ color: 'inherit' }}>
                          {settings.phone}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="pub-info-row">
                    <span className="pub-info-icon">
                      <Mail size={18} />
                    </span>
                    <div>
                      <strong>Email</strong>
                      <p style={{ color: 'var(--pub-muted)', fontSize: 13.5, marginTop: 4 }}>
                        {settings.email}
                      </p>
                    </div>
                  </div>

                  <div className="pub-info-row">
                    <span className="pub-info-icon">
                      <Clock size={18} />
                    </span>
                    <div>
                      <strong>Showroom Hours</strong>
                      <p style={{ color: 'var(--pub-muted)', fontSize: 13.5, marginTop: 4 }}>
                        Mon – Sat: 9:30 AM – 8:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pub-info-card">
                  <h3 style={{ fontSize: 18 }}>Send an Enquiry</h3>
                  {contactSubmitted && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '10px 12px',
                        borderRadius: 8,
                        background: '#ecfdf5',
                        color: '#065f46',
                        fontSize: 13.5,
                      }}
                    >
                      <CheckCircle2 size={16} />
                      Thank you! Your enquiry has been logged for our showroom team.
                    </div>
                  )}
                  <form onSubmit={handleContactSubmit} className="modal-body" style={{ padding: 0 }}>
                    <div className="form-grid">
                      <label className="field">
                        <span>Your Name</span>
                        <input name="name" required placeholder="Full name" />
                      </label>
                      <label className="field">
                        <span>Mobile Number</span>
                        <input name="phone" type="tel" required placeholder="10-digit number" />
                      </label>
                    </div>
                    <div className="form-grid">
                      <label className="field">
                        <span>Enquiry Type</span>
                        <select name="enquiryType" defaultValue="Leads">
                          <option value="Leads">Price / EMI Enquiry</option>
                          <option value="Test Drives">Test Ride Request</option>
                        </select>
                      </label>
                      <label className="field">
                        <span>Vehicle Model</span>
                        <select name="model" defaultValue={vehicles[0]?.name || ''}>
                          {vehicles.map((v) => (
                            <option key={v.id || v.name} value={v.name}>
                              {v.brand} {v.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="field">
                      <span>Message (Optional)</span>
                      <input name="notes" placeholder="Preferred time, exchange, or finance question" />
                    </label>
                    <button type="submit" className="btn btn-primary">
                      <MessageSquare size={15} />
                      Submit Enquiry
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="pub-footer">
        <div className="pub-container">
          <div className="pub-footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <img
                  src="/images/dms-autos-emblem.png"
                  alt="DMS AUTOS"
                  style={{ width: 34, height: 34, borderRadius: 6 }}
                />
                <strong style={{ color: '#ffffff', fontSize: 16 }}>{settings.businessName}</strong>
              </div>
              <p style={{ fontSize: 13.5, color: '#94a3b8', maxWidth: '34ch', lineHeight: 1.6 }}>
                Multibrand two-wheeler showroom in {settings.address}. Electric scooters, commuters,
                and motorcycles.
              </p>
            </div>

            <div>
              <h4>Navigation</h4>
              <div className="pub-footer-links">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="pub-footer-link"
                    onClick={() => navigate(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4>Categories</h4>
              <div className="pub-footer-links">
                {['All', 'Electric', 'Petrol', 'Commercial'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="pub-footer-link"
                    onClick={() => {
                      setFilter(cat);
                      navigate('Vehicles');
                    }}
                  >
                    {cat} Vehicles
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4>Showroom</h4>
              <div className="pub-footer-links">
                <span style={{ fontSize: 13.5, color: '#94a3b8' }}>{settings.phone}</span>
                <span style={{ fontSize: 13.5, color: '#94a3b8' }}>{settings.email}</span>
                <button
                  type="button"
                  className="pub-footer-link"
                  onClick={() => onOpenPublicModal('Test Drive')}
                >
                  Schedule a Test Ride →
                </button>
              </div>
            </div>
          </div>

          <div className="pub-footer-bottom">
            <span>
              © {new Date().getFullYear()} {settings.businessName}. All rights reserved.
            </span>
            <button type="button" className="pub-footer-link" onClick={onOpenAdmin}>
              Dealer Management System (DMS)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
