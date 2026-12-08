import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HeroBanner } from '../components/HeroBanner';
import { VehicleCard } from '../components/VehicleCard';

export function HomePage({
  vehicles,
  onNavigate,
  onSelectCategory,
  onOpenPublicModal,
}) {
  return (
    <>
      <HeroBanner
        onExploreCategory={(cat) => {
          onSelectCategory(cat);
          onNavigate('Vehicles');
        }}
        onBookTestRide={() => onOpenPublicModal('Test Drive')}
      />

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
              onClick={() => onNavigate('Vehicles')}
            >
              Browse Full Catalogue
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="pub-grid">
            {vehicles.slice(0, 6).map((v) => (
              <VehicleCard
                key={v.id || v.name}
                vehicle={v}
                reveal
                onEnquire={(name) => onOpenPublicModal('Enquiry', name)}
                onTestRide={(name) => onOpenPublicModal('Test Drive', name)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
