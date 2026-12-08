import React, { useMemo, useState } from 'react';
import { Bike, Search } from 'lucide-react';
import { VehicleCard } from '../components/VehicleCard';

export function VehiclesPage({
  vehicles,
  filter,
  setFilter,
  query,
  setQuery,
  compare,
  setCompare,
  onOpenPublicModal,
}) {
  const [sortBy, setSortBy] = useState('default');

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

  return (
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
            {visibleVehicles.map((v) => (
              <VehicleCard
                key={v.id || v.name}
                vehicle={v}
                showCompare
                isCompared={compare.includes(v.name)}
                onToggleCompare={toggleCompare}
                quoteLabel="Get Quote"
                onEnquire={(name) => onOpenPublicModal('Enquiry', name)}
                onTestRide={(name) => onOpenPublicModal('Test Drive', name)}
              />
            ))}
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
  );
}
