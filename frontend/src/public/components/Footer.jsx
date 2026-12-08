import React from 'react';
import { NAV_ITEMS } from './Navbar';

export function Footer({ settings, onNavigate, onSelectCategory, onOpenPublicModal, onOpenAdmin }) {
  return (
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
                  onClick={() => onNavigate(item)}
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
                    onSelectCategory(cat);
                    onNavigate('Vehicles');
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
  );
}
