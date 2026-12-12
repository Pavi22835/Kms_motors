import React from 'react';

export function VehicleCard({
  vehicle,
  isCompared,
  onToggleCompare,
  onEnquire,
  onTestRide,
  showCompare = false,
  reveal = false,
  quoteLabel = 'Enquire',
}) {
  return (
    <article className={`pub-card ${reveal ? 'reveal' : ''}`}>
      <div className="pub-card-media">
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.name}`}
          className="pub-card-img"
          loading="lazy"
        />
        <span className="pub-card-badge">{vehicle.type}</span>
      </div>
      <div className="pub-card-body">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 8,
          }}
        >
          <div>
            <div className="pub-card-brand">{vehicle.brand}</div>
            <h3 className="pub-card-title">{vehicle.name}</h3>
          </div>
          {showCompare && (
            <label className="pub-compare-check">
              <input
                type="checkbox"
                checked={isCompared}
                onChange={(e) => onToggleCompare(vehicle.name, e.target.checked)}
              />
              Compare
            </label>
          )}
        </div>
        <div className="pub-card-specs">
          <span>{vehicle.rangeOrMileage || 'City & Highway'}</span>
          <span>{vehicle.power || 'Standard Trim'}</span>
        </div>
        <div className="pub-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onEnquire(vehicle.name)}
          >
            {quoteLabel}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onTestRide(vehicle.name)}
          >
            Test Ride
          </button>
        </div>
      </div>
    </article>
  );
}
