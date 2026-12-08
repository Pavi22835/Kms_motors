import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const FULL_BANNERS = [
  {
    id: 'showroom',
    filterKey: 'All',
    kicker: 'DMS AUTOS · Multibrand Showroom',
    heading: 'Your Journey. Your Ride.',
    ctaLabel: 'Explore Vehicles',
    image: '/images/banner1.png',
    mobileImage: '/images/mbanner1.png',
    alt: 'DMS AUTOS multi-brand two-wheeler showroom collection',
  },
  {
    id: 'electric',
    filterKey: 'Electric',
    kicker: 'DMS AUTOS · Electric Lineup',
    heading: 'Ride Electric. Ride Smarter.',
    ctaLabel: 'Explore Electric',
    image: '/images/banner2.png',
    mobileImage: '/images/mbanner2.png',
    alt: 'Electric scooters lineup in studio',
  },
  {
    id: 'petrol',
    filterKey: 'Petrol',
    kicker: 'DMS AUTOS · Petrol Motorcycles & Scooters',
    heading: 'Power Every Journey.',
    ctaLabel: 'Explore Petrol',
    image: '/images/banner3.png',
    mobileImage: '/images/mbanner3.png',
    alt: 'Petrol motorcycles and scooters lineup',
  },
];

export function HeroBanner({ onExploreCategory, onBookTestRide }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = FULL_BANNERS[activeSlide];

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % FULL_BANNERS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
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
              onClick={() => onExploreCategory(currentSlide.filterKey)}
            >
              {currentSlide.ctaLabel}
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="btn pub-btn-ghost-dark btn-lg"
              onClick={onBookTestRide}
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
  );
}
