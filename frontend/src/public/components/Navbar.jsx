import React from 'react';
import { LayoutDashboard, Menu, Phone, X } from 'lucide-react';

export const NAV_ITEMS = ['Home', 'About', 'Vehicles', 'Contact'];

export const toTelHref = (phone) => {
  const digits = String(phone || '').replace(/\D/g, '');
  return `tel:${digits.length === 10 ? `+91${digits}` : `+${digits}`}`;
};

export function Navbar({
  page,
  settings,
  mobileMenuOpen,
  setMobileMenuOpen,
  onNavigate,
  onOpenPublicModal,
  onOpenAdmin,
}) {
  return (
    <header className="pub-header">
      <div className="pub-container pub-header-inner">
        <button
          type="button"
          className="pub-brand"
          onClick={() => onNavigate('Home')}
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
              onClick={() => onNavigate(item)}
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
              onClick={() => onNavigate(item)}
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
  );
}
