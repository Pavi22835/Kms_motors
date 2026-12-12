import React, { useEffect, useState } from 'react';
import { Footer } from './elements/Footer';
import { Navbar } from './elements/Navbar';
import { AboutPage } from './screens/AboutPage';
import { ContactPage } from './screens/ContactPage';
import { HomePage } from './screens/HomePage';
import { VehiclesPage } from './screens/VehiclesPage';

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navigate = (nextPage) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
  };

  return (
    <div className="pub-shell">
      <Navbar
        page={page}
        settings={settings}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onNavigate={navigate}
        onOpenPublicModal={onOpenPublicModal}
        onOpenAdmin={onOpenAdmin}
      />

      <main className="pub-main">
        {page === 'Home' && (
          <HomePage
            vehicles={vehicles}
            onNavigate={navigate}
            onSelectCategory={setFilter}
            onOpenPublicModal={onOpenPublicModal}
          />
        )}

        {page === 'Vehicles' && (
          <VehiclesPage
            vehicles={vehicles}
            filter={filter}
            setFilter={setFilter}
            query={query}
            setQuery={setQuery}
            compare={compare}
            setCompare={setCompare}
            onOpenPublicModal={onOpenPublicModal}
          />
        )}

        {page === 'About' && <AboutPage settings={settings} onNavigate={navigate} />}

        {page === 'Contact' && (
          <ContactPage
            settings={settings}
            vehicles={vehicles}
            onQuickEnquiry={onQuickEnquiry}
          />
        )}
      </main>

      <Footer
        settings={settings}
        onNavigate={navigate}
        onSelectCategory={setFilter}
        onOpenPublicModal={onOpenPublicModal}
        onOpenAdmin={onOpenAdmin}
      />
    </div>
  );
}
