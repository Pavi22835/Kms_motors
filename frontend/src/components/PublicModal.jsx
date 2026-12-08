import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function PublicModal({ modal, vehicles, settings, onClose, onSubmit }) {
  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const isTestDrive = modal.kind === 'Test Drive';
  const today = new Date().toISOString().slice(0, 10);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    onSubmit({
      kind: isTestDrive ? 'Test Drives' : 'Leads',
      name: f.name,
      phone: f.phone,
      model: f.model,
      date: f.date,
      time: f.time,
      notes: f.notes,
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pub-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          <div>
            <span className="modal-kicker">
              {settings.businessName} · {settings.address}
            </span>
            <h2 id="pub-modal-title">
              {isTestDrive ? 'Schedule a Test Ride' : 'Vehicle & Price Enquiry'}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-grid">
            <label className="field">
              <span>Your Name</span>
              <input name="name" required placeholder="Full name" />
            </label>
            <label className="field">
              <span>Mobile Number</span>
              <input name="phone" type="tel" required placeholder="Your mobile number" />
            </label>
          </div>

          <label className="field">
            <span>Vehicle Model</span>
            <select name="model" defaultValue={modal.model || vehicles[0]?.name || ''}>
              {vehicles.map((v) => (
                <option key={v.id || v.name} value={v.name}>
                  {v.brand} {v.name} ({v.type})
                </option>
              ))}
            </select>
          </label>

          {isTestDrive && (
            <div className="form-grid">
              <label className="field">
                <span>Preferred Date</span>
                <input name="date" type="date" min={today} defaultValue={today} required />
              </label>
              <label className="field">
                <span>Preferred Time</span>
                <select name="time" defaultValue="11:00 AM">
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="02:30 PM">02:30 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </label>
            </div>
          )}

          <label className="field">
            <span>Notes (Optional)</span>
            <input
              name="notes"
              placeholder={
                isTestDrive
                  ? 'Any specific colour or riding preference'
                  : 'EMI enquiry, exchange check, or delivery timeline'
              }
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isTestDrive ? 'Request Test Ride' : 'Submit Enquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
