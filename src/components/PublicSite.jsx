import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  LayoutDashboard,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
  X,
} from 'lucide-react';
import { formatINR } from '../utils/format';

export function PublicSite({
  page,
  setPage,
  onOpenAdmin,
  vehicles,
  inventory,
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

  const availabilityByModel = useMemo(() => {
    const counts = {};
    inventory.forEach((unit) => {
      if (unit.availability === 'Available') {
        counts[unit.model] = (counts[unit.model] || 0) + 1;
      }
    });
    return counts;
  }, [inventory]);

  const visibleVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = vehicles.filter((v) => {
      const catOk = filter === 'All' || v.type === filter;
      const textOk =
        !q ||
        v.name.toLowerCase().includes(q) ||
        (v.brand || '').toLowerCase().includes(q) ||
        v.type.toLowerCase().includes(q) ||
        (v.detail || '').toLowerCase().includes(q);
      return catOk && textOk;
    });

    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    if (sortBy === 'stock-desc') {
      return [...filtered].sort(
        (a, b) => (availabilityByModel[b.name] || 0) - (availabilityByModel[a.name] || 0)
      );
    }
    return filtered;
  }, [vehicles, filter, query, sortBy, availabilityByModel]);

  const comparedVehicles = useMemo(
    () => vehicles.filter((v) => compare.includes(v.name)),
    [vehicles, compare]
  );

  const toggleCompare = (name, checked) => {
    setCompare((prev) =>
      checked ? (prev.includes(name) ? prev : [...prev, name]) : prev.filter((n) => n !== name)
    );
  };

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
    <div className="site-wrap">
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="utility-items">
            <span>
              <MapPin size={13} /> {settings.address}
            </span>
            <span>
              <Clock size={13} /> Mon – Sat: 9:00 AM – 7:30 PM
            </span>
          </div>
          <div className="utility-items">
            <a href={`tel:${settings.phone.replace(/\s+/g, '')}`}>
              <Phone size={13} /> {settings.phone}
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-logo-btn"
            onClick={() => setPage('Home')}
            aria-label="KMS Motors Home"
          >
            <img
              src="/images/kms-logo.png"
              alt="KMS Motors Multi-Brand Two Wheeler Dealership"
              className="brand-logo-img"
            />
          </button>

          <nav className="site-nav" aria-label="Main navigation">
            {['Home', 'About', 'Vehicles', 'Contact'].map((navPage) => (
              <button
                key={navPage}
                type="button"
                className={page === navPage ? 'nav-link active' : 'nav-link'}
                onClick={() => setPage(navPage)}
              >
                {navPage}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => onOpenPublicModal('Test Drive')}
            >
              Book Test Ride
            </button>
            <button type="button" className="btn btn-primary" onClick={onOpenAdmin}>
              <LayoutDashboard size={15} /> DMS Admin
            </button>
          </div>
        </div>
      </header>

      <main className="site-main">
        {page === 'Home' && (
          <section className="hero-banner">
            <img
              src="/images/showroom-hero.jpg"
              alt="KMS Motors multi-brand two-wheeler showroom"
              className="hero-photo"
            />
            <div className="hero-scrim" />
            <div className="container hero-content">
              <div className="hero-text-col">
                <span className="eyebrow">Karamadai Showroom · Coimbatore</span>
                <h1>Multi-Brand Electric, Petrol &amp; Commercial Two-Wheelers.</h1>
                <p>
                  Compare daily commuter scooters, city motorcycles, and commercial cargo EVs in one showroom with transparent quotations, on-site finance support, and dedicated servicing.
                </p>
                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    onClick={() => setPage('Vehicles')}
                  >
                    Browse Vehicles <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-surface btn-lg"
                    onClick={() => onOpenPublicModal('Test Drive')}
                  >
                    Schedule Test Ride
                  </button>
                </div>
              </div>

              <div className="hero-highlights">
                <div>
                  <strong>{vehicles.length} Showroom Models</strong>
                  <span>Electric, Petrol &amp; Commercial</span>
                </div>
                <div>
                  <strong>On-Site Finance</strong>
                  <span>Flexible down-payment plans</span>
                </div>
                <div>
                  <strong>Service &amp; Spares</strong>
                  <span>Dedicated Karamadai workshop</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {['Home', 'Vehicles'].includes(page) && (
          <section className="section container">
            <div className="section-head">
              <div>
                <span className="eyebrow-dark">Showroom Lineup</span>
                <h2>
                  {page === 'Vehicles' ? 'Vehicle Catalogue' : 'Explore Our Vehicles'}
                </h2>
                <p className="section-sub">
                  Showing {visibleVehicles.length} of {vehicles.length} illustrative showroom models. Prices and specifications are sample demo figures.
                </p>
              </div>

              <div className="catalog-controls">
                <div className="search-field">
                  <Search size={15} />
                  <input
                    type="search"
                    placeholder="Search brand or model..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search vehicle models"
                  />
                </div>
                <div className="sort-field">
                  <SlidersHorizontal size={15} />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort vehicles"
                  >
                    <option value="default">Featured Order</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="stock-desc">Stock Availability</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Vehicle category filter">
              {['All', 'Electric', 'Petrol', 'Commercial'].map((cat) => {
                const count =
                  cat === 'All'
                    ? vehicles.length
                    : vehicles.filter((v) => v.type === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={filter === cat}
                    className={filter === cat ? 'filter-tab active' : 'filter-tab'}
                    onClick={() => setFilter(cat)}
                  >
                    {cat} <span>{count}</span>
                  </button>
                );
              })}
            </div>

            {visibleVehicles.length === 0 ? (
              <div className="empty-box">
                <p>No models match “{query}” in {filter}.</p>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setFilter('All');
                    setQuery('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="vehicle-grid">
                {visibleVehicles.map((v) => {
                  const readyUnits = availabilityByModel[v.name] || 0;
                  const isCompared = compare.includes(v.name);
                  return (
                    <article className="vehicle-card" key={v.id || v.name}>
                      <div className="vehicle-photo-wrap">
                        <img
                          src={v.image}
                          alt={`${v.brand} ${v.name}`}
                          className="vehicle-photo"
                          loading="lazy"
                        />
                      </div>

                      <div className="vehicle-body">
                        <div className="vehicle-meta-row">
                          <span className="vehicle-cat">
                            {v.brand} · {v.type}
                          </span>
                          <span
                            className={`status-inline ${
                              readyUnits > 0 ? 'status-success' : 'status-warning'
                            }`}
                          >
                            <i /> {readyUnits > 0 ? `${readyUnits} ready` : 'Order only'}
                          </span>
                        </div>

                        <h3 className="vehicle-title">{v.name}</h3>
                        <p className="vehicle-desc">{v.detail}</p>

                        <dl className="vehicle-specs">
                          <div>
                            <dt>Powertrain</dt>
                            <dd>{v.specPower}</dd>
                          </div>
                          <div>
                            <dt>{v.type === 'Petrol' ? 'Fuel / Drive' : 'Charging'}</dt>
                            <dd>{v.specChargeOrFuel}</dd>
                          </div>
                        </dl>

                        <div className="vehicle-price-row">
                          <div>
                            <span className="price-label">Indicative Ex-Showroom (Demo)</span>
                            <div className="price-value">{formatINR(v.price)}</div>
                          </div>
                          <label className="compare-check">
                            <input
                              type="checkbox"
                              checked={isCompared}
                              onChange={(e) => toggleCompare(v.name, e.target.checked)}
                            />
                            <span>Compare</span>
                          </label>
                        </div>

                        <div className="vehicle-actions">
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => onOpenPublicModal('Enquiry', v.name)}
                          >
                            Enquire Now
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost"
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
              <div className="compare-panel">
                <div className="compare-head">
                  <div>
                    <span className="eyebrow-dark">Side-by-Side Comparison</span>
                    <h3>Comparing {comparedVehicles.length} Selected Models</h3>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setCompare([])}
                  >
                    <X size={15} /> Clear Selection
                  </button>
                </div>

                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Brand &amp; Segment</th>
                        <th>Indicative Price</th>
                        <th>Powertrain</th>
                        <th>Charging / Fuel</th>
                        <th>Warranty</th>
                        <th>Ready Stock</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparedVehicles.map((v) => {
                        const qty = availabilityByModel[v.name] || 0;
                        return (
                          <tr key={v.id || v.name}>
                            <td>
                              <div className="table-vehicle-cell">
                                <img src={v.image} alt={v.name} />
                                <strong>{v.name}</strong>
                              </div>
                            </td>
                            <td>
                              {v.brand} ({v.type})
                            </td>
                            <td className="num-cell">{formatINR(v.price)}</td>
                            <td>{v.specPower}</td>
                            <td>{v.specChargeOrFuel}</td>
                            <td>{v.specWarranty}</td>
                            <td>
                              <span
                                className={`status-inline ${
                                  qty > 0 ? 'status-success' : 'status-warning'
                                }`}
                              >
                                <i /> {qty} units
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => onOpenPublicModal('Enquiry', v.name)}
                              >
                                Enquire
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}

        {page === 'About' && (
          <section className="section container">
            <div className="split-feature">
              <div className="split-media">
                <img
                  src="/images/showroom-hero.jpg"
                  alt="KMS Motors dealership showroom floor in Karamadai"
                />
              </div>
              <div className="split-copy">
                <span className="eyebrow-dark">About {settings.businessName}</span>
                <h2>Multi-Brand Two-Wheeler Sales &amp; Service in Karamadai</h2>
                <p>
                  Located at {settings.address}, {settings.businessName} serves daily commuters, families, and commercial fleet operators across Karamadai, Mettupalayam, and northern Coimbatore.
                </p>
                <p>
                  Visitors can inspect electric scooters, petrol commuters, and commercial cargo models side by side, request printed quotations, schedule test rides, and arrange financing at one desk.
                </p>
                <ul className="check-list">
                  <li>
                    <Check size={16} /> Multi-brand Electric, Petrol &amp; Commercial showroom lineup
                  </li>
                  <li>
                    <Check size={16} /> Transparent on-road quotations, RTO &amp; finance assistance
                  </li>
                  <li>
                    <Check size={16} /> Pre-delivery inspection and scheduled maintenance support
                  </li>
                </ul>
                <div className="hero-cta-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setPage('Vehicles')}
                  >
                    Explore Showroom Models
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setPage('Contact')}
                  >
                    Directions &amp; Contact
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {page === 'Contact' && (
          <section className="section container">
            <div className="contact-grid">
              <div className="contact-info-panel">
                <span className="eyebrow-dark">Visit Our Showroom</span>
                <h2>{settings.businessName} — Karamadai</h2>
                <p className="section-sub">
                  Walk in for a test ride, trade-in valuation, or finance consultation, or submit an enquiry directly.
                </p>

                <div className="contact-details">
                  <div className="contact-row">
                    <MapPin size={17} />
                    <div>
                      <strong>Showroom Address</strong>
                      <span>{settings.address}</span>
                    </div>
                  </div>
                  <div className="contact-row">
                    <Phone size={17} />
                    <div>
                      <strong>Sales &amp; Service Desk</strong>
                      <span>{settings.phone}</span>
                    </div>
                  </div>
                  <div className="contact-row">
                    <Clock size={17} />
                    <div>
                      <strong>Business Hours</strong>
                      <span>Monday – Saturday: 9:00 AM – 7:30 PM</span>
                    </div>
                  </div>
                </div>

                <a
                  href="https://wa.me/919655544100"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <MessageSquare size={15} /> WhatsApp Showroom
                </a>
              </div>

              <div className="contact-form-panel">
                <h3>Send a Showroom Enquiry</h3>
                <p className="section-sub">
                  Demo enquiries submitted here are logged directly into the DMS Leads and Test Drives queues.
                </p>

                {contactSubmitted && (
                  <div className="alert-success">
                    <Check size={16} /> Demo enquiry recorded in LocalStorage. Switch to DMS Admin to review it.
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-grid">
                    <label className="field">
                      <span>Your Name</span>
                      <input name="name" required placeholder="Full name" />
                    </label>
                    <label className="field">
                      <span>Mobile Number</span>
                      <input name="phone" required placeholder="10-digit mobile" />
                    </label>
                  </div>

                  <div className="form-grid">
                    <label className="field">
                      <span>Interested Model</span>
                      <select name="model" defaultValue={vehicles[0]?.name || ''}>
                        {vehicles.map((v) => (
                          <option key={v.id || v.name} value={v.name}>
                            {v.brand} {v.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span>Enquiry Type</span>
                      <select name="enquiryType" defaultValue="Leads">
                        <option value="Leads">Price &amp; Availability</option>
                        <option value="Test Drives">Book Test Ride</option>
                      </select>
                    </label>
                  </div>

                  <label className="field">
                    <span>Message / Preferred Time</span>
                    <input
                      name="notes"
                      placeholder="e.g. Saturday morning test ride or EMI enquiry"
                    />
                  </label>

                  <button type="submit" className="btn btn-primary">
                    Submit Demo Enquiry
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

        <section className="section container">
          <div className="dealership-banner">
            <div className="banner-col">
              <div className="banner-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3>Flexible Finance &amp; Exchange Desk</h3>
                <p>
                  Compare indicative EMI plans, down-payment options, and old two-wheeler exchange estimates at our showroom.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenPublicModal('Enquiry')}
              >
                Request Quote
              </button>
            </div>

            <div className="banner-divider" />

            <div className="banner-col">
              <div className="banner-icon">
                <Wrench size={20} />
              </div>
              <div>
                <h3>Pre-Delivery Inspection &amp; Support</h3>
                <p>
                  Every showroom unit undergoes chassis verification, battery or engine check, and documentation before handover.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setPage('Contact')}
              >
                Contact Showroom
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-logo-plate">
              <img src="/images/kms-logo.png" alt="KMS Motors" />
            </div>
            <p className="footer-copy">
              Multi-brand electric, petrol, and commercial two-wheeler dealership in Karamadai, Coimbatore.
            </p>
          </div>
          <div>
            <h4>Navigation</h4>
            <div className="footer-links">
              {['Home', 'About', 'Vehicles', 'Contact'].map((navPage) => (
                <button key={navPage} type="button" onClick={() => setPage(navPage)}>
                  {navPage}
                </button>
              ))}
              <button type="button" onClick={onOpenAdmin}>
                DMS Admin Portal
              </button>
            </div>
          </div>
          <div>
            <h4>Showroom</h4>
            <p className="footer-copy">
              {settings.address}
              <br />
              Phone: {settings.phone} · Mon–Sat 9:00 AM – 7:30 PM
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 {settings.businessName} · Dealership Concept Demo</span>
          <span>
            Frontend demonstration only · Illustrative models, indicative pricing, and sample records stored in LocalStorage.
          </span>
        </div>
      </footer>
    </div>
  );
}
