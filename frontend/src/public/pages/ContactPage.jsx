import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { toTelHref } from '../components/Navbar';

export function ContactPage({ settings, vehicles, onQuickEnquiry }) {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.address
  )}`;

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
  );
}
