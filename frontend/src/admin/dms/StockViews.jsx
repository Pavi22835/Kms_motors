import React, { useMemo, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Eye,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../../data/seedData';
import { formatINR, getTone } from '../../utils/format';
import { Pagination } from '../components/Pagination';

const PHOTO_PRESETS = [
  { label: 'Electric Scooter — Matte Blue', value: '/images/ev-spero.jpg' },
  { label: 'Electric Scooter — Compact White', value: '/images/ev-compact.jpg' },
  { label: 'Petrol Commuter — Standard', value: '/images/petrol-commuter.jpg' },
  { label: 'Petrol Scooter — City 125', value: '/images/petrol-scooter.jpg' },
  { label: 'Petrol Sport — 160 Street', value: '/images/petrol-sport.jpg' },
  { label: 'Commercial — Cargo EV', value: '/images/cargo-ev.jpg' },
];

export function CatalogueView({
  vehicles,
  inventory,
  onSaveVehicle,
  onDeleteVehicle,
}) {
  const [catFilter, setCatFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [inspectModel, setInspectModel] = useState(null);
  const [editModal, setEditModal] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles.filter((v) => {
      const catOk = catFilter === 'All' || v.type === catFilter;
      const textOk =
        !q ||
        v.name.toLowerCase().includes(q) ||
        (v.brand || '').toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [vehicles, catFilter, query]);

  const handleSave = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const isEdit = Boolean(editModal && editModal.id);
    onSaveVehicle(
      {
        ...(editModal || {}),
        id: isEdit ? editModal.id : `veh-${Date.now()}`,
        sku: f.sku || `DMS-${Date.now().toString().slice(-4)}`,
        brand: f.brand,
        name: f.name,
        type: f.type,
        price: Number(f.price || 0),
        detail: f.detail,
        specPower: f.specPower,
        specChargeOrFuel: f.specChargeOrFuel,
        specBrakes: f.specBrakes,
        specWarranty: f.specWarranty,
        colours: f.colours
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean),
        image: f.image,
      },
      isEdit
    );
    setEditModal(null);
  };

  return (
    <div className="dms-stack">
      <div className="panel toolbar-panel">
        <div className="toolbar-left">
          <div className="search-field">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search brand or model..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="filter-tabs compact-tabs">
            {['All', ...VEHICLE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                className={catFilter === cat ? 'filter-tab active' : 'filter-tab'}
                onClick={() => setCatFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setEditModal({})}
        >
          <Plus size={14} /> Add Model
        </button>
      </div>

      <div className="catalogue-grid">
        {visible.map((v) => {
          const ready = inventory.filter(
            (u) => u.model === v.name && u.availability === 'Available'
          ).length;

          return (
            <article className="catalogue-card" key={v.id}>
              <div className="catalogue-photo">
                <img
                  src={v.image}
                  alt={`Illustrative ${v.type.toLowerCase()} vehicle photo; exact model not confirmed`}
                />
              </div>
              <div className="catalogue-body">
                <div className="vehicle-meta-row">
                  <span className="vehicle-cat">
                    {v.brand} · {v.type}
                  </span>
                  <span className="mono-cell cell-sub">{v.sku}</span>
                </div>
                <h3>{v.name}</h3>
                <p className="vehicle-desc">{v.detail}</p>

                <dl className="vehicle-specs">
                  <div>
                    <dt>Powertrain</dt>
                    <dd>{v.specPower}</dd>
                  </div>
                  <div>
                    <dt>Ready Chassis</dt>
                    <dd>{ready} units</dd>
                  </div>
                </dl>

                <div className="catalogue-foot">
                  <strong className="price-sm">{formatINR(v.price)}</strong>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setInspectModel(v)}
                      title="View full specifications"
                    >
                      <Eye size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setEditModal(v)}
                      title="Edit model"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() => onDeleteVehicle(v.id)}
                      title="Delete model"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {inspectModel && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">
                  {inspectModel.brand} · {inspectModel.sku}
                </span>
                <h2>{inspectModel.name} Specifications</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setInspectModel(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="modal-body">
              <img
                src={inspectModel.image}
                alt={`Illustrative ${inspectModel.type.toLowerCase()} vehicle photo; exact model not confirmed`}
                className="inspect-photo"
              />
              <div className="profile-grid">
                <div className="info-pair">
                  <span>Category</span>
                  <strong>{inspectModel.type}</strong>
                </div>
                <div className="info-pair">
                  <span>Ex-Showroom (Demo)</span>
                  <strong>{formatINR(inspectModel.price)}</strong>
                </div>
                <div className="info-pair">
                  <span>Powertrain</span>
                  <strong>{inspectModel.specPower}</strong>
                </div>
                <div className="info-pair">
                  <span>Charging / Fuel</span>
                  <strong>{inspectModel.specChargeOrFuel}</strong>
                </div>
                <div className="info-pair">
                  <span>Braking System</span>
                  <strong>{inspectModel.specBrakes}</strong>
                </div>
                <div className="info-pair">
                  <span>Warranty Coverage</span>
                  <strong>{inspectModel.specWarranty}</strong>
                </div>
              </div>
              <div className="info-pair">
                <span>Available Colours</span>
                <strong>{(inspectModel.colours || []).join(', ')}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {editModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Vehicle Catalogue</span>
                <h2>{editModal.id ? `Edit ${editModal.name}` : 'Add New Model'}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setEditModal(null)}
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Brand</span>
                  <input
                    name="brand"
                    required
                    defaultValue={editModal.brand || ''}
                    placeholder="e.g. Shero Mobility"
                  />
                </label>
                <label className="field">
                  <span>Model Name</span>
                  <input
                    name="name"
                    required
                    defaultValue={editModal.name || ''}
                    placeholder="e.g. MS SHERO"
                  />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>SKU Code</span>
                  <input
                    name="sku"
                    defaultValue={editModal.sku || ''}
                    placeholder="DMS-EV-105"
                  />
                </label>
                <label className="field">
                  <span>Segment</span>
                  <select name="type" defaultValue={editModal.type || 'Electric'}>
                    {VEHICLE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Ex-Showroom Price (₹)</span>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    required
                    defaultValue={editModal.price ?? ''}
                  />
                </label>
                <label className="field">
                  <span>Showroom Photo</span>
                  <select
                    name="image"
                    defaultValue={editModal.image || PHOTO_PRESETS[0].value}
                  >
                    {PHOTO_PRESETS.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Powertrain</span>
                  <input
                    name="specPower"
                    defaultValue={editModal.specPower || ''}
                    placeholder="e.g. 1.8 kW Hub Motor"
                  />
                </label>
                <label className="field">
                  <span>Charging / Fuel</span>
                  <input
                    name="specChargeOrFuel"
                    defaultValue={editModal.specChargeOrFuel || ''}
                    placeholder="e.g. 4.5 hrs home charge"
                  />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Braking</span>
                  <input
                    name="specBrakes"
                    defaultValue={editModal.specBrakes || 'Front Disc / Drum'}
                  />
                </label>
                <label className="field">
                  <span>Warranty</span>
                  <input
                    name="specWarranty"
                    defaultValue={editModal.specWarranty || '3 yr standard plan (Demo)'}
                  />
                </label>
              </div>
              <label className="field">
                <span>Colours (comma separated)</span>
                <input
                  name="colours"
                  defaultValue={(editModal.colours || ['Matte Blue', 'White']).join(', ')}
                />
              </label>
              <label className="field">
                <span>Summary</span>
                <input
                  name="detail"
                  defaultValue={editModal.detail || ''}
                  placeholder="Short showroom description"
                />
              </label>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setEditModal(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Model
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function InventoryView({
  inventory,
  vehicles,
  onSaveUnit,
  onDeleteUnit,
}) {
  const [query, setQuery] = useState('');
  const [brandFilter, setBrandFilter] = useState('All');
  const [availFilter, setAvailFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [editUnit, setEditUnit] = useState(null);
  const pageSize = 8;

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(inventory.map((u) => u.brand)))],
    [inventory]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inventory.filter((u) => {
      const bOk = brandFilter === 'All' || u.brand === brandFilter;
      const aOk = availFilter === 'All' || u.availability === availFilter;
      const tOk =
        !q ||
        u.model.toLowerCase().includes(q) ||
        u.brand.toLowerCase().includes(q) ||
        u.colour.toLowerCase().includes(q) ||
        u.chassisNo.toLowerCase().includes(q);
      return bOk && aOk && tOk;
    });
  }, [inventory, query, brandFilter, availFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSave = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const modelObj = vehicles.find((v) => v.name === f.model);
    const isEdit = Boolean(editUnit && editUnit.id);
    onSaveUnit(
      {
        ...(editUnit || {}),
        id: isEdit ? editUnit.id : `inv-${Date.now()}`,
        brand: f.brand || modelObj?.brand || 'DMS AUTOS',
        model: f.model,
        colour: f.colour,
        chassisNo: f.chassisNo.toUpperCase(),
        engineNo: f.engineNo.toUpperCase(),
        location: f.location,
        availability: f.availability,
        price: Number(f.price || modelObj?.price || 65000),
      },
      isEdit
    );
    setEditUnit(null);
  };

  return (
    <div className="dms-stack">
      <div className="panel toolbar-panel">
        <div className="toolbar-left">
          <div className="search-field">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search chassis no., model or colour..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            className="select-sm"
            value={brandFilter}
            onChange={(e) => {
              setBrandFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by brand"
          >
            {brands.map((b) => (
              <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
            ))}
          </select>
          <select
            className="select-sm"
            value={availFilter}
            onChange={(e) => {
              setAvailFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by availability"
          >
            {['All', 'Available', 'Reserved', 'In Transit', 'Sold'].map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All Availability' : st}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setEditUnit({})}
        >
          <Plus size={14} /> Add Chassis Unit
        </button>
      </div>

      <section className="panel">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Brand</th>
                <th>Model</th>
                <th>Colour</th>
                <th>Chassis Number</th>
                <th>Engine / Motor No.</th>
                <th>Bay</th>
                <th>Availability</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="empty-table-cell">
                    No chassis units match your filter.
                  </td>
                </tr>
              ) : (
                pageRows.map((u) => (
                  <tr key={u.id}>
                    <td>{u.brand}</td>
                    <td><strong>{u.model}</strong></td>
                    <td>{u.colour}</td>
                    <td className="mono-cell"><strong>{u.chassisNo}</strong></td>
                    <td className="mono-cell">{u.engineNo}</td>
                    <td className="mono-cell">{u.location}</td>
                    <td>
                      <span className={`status-inline status-${getTone(u.availability)}`}>
                        <i /> {u.availability}
                      </span>
                    </td>
                    <td className="actions-col">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="icon-btn"
                          onClick={() => setEditUnit(u)}
                          title="Edit stock unit"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          type="button"
                          className="icon-btn danger"
                          onClick={() => onDeleteUnit(u.id)}
                          title="Remove stock unit"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination-bar">
          <span>
            Showing {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–
            {Math.min(safePage * pageSize, filtered.length)} of {filtered.length} chassis units
          </span>
          <div className="row-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="page-indicator">
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {editUnit && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Chassis Inventory</span>
                <h2>{editUnit.id ? 'Edit Stock Unit' : 'Register Stock Unit'}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setEditUnit(null)}
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Model</span>
                  <select name="model" defaultValue={editUnit.model || vehicles[0]?.name}>
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.name}>{v.name}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Brand</span>
                  <input
                    name="brand"
                    required
                    defaultValue={editUnit.brand || vehicles[0]?.brand || ''}
                  />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Colour</span>
                  <input
                    name="colour"
                    required
                    defaultValue={editUnit.colour || ''}
                    placeholder="e.g. Matte Midnight Blue"
                  />
                </label>
                <label className="field">
                  <span>Availability</span>
                  <select
                    name="availability"
                    defaultValue={editUnit.availability || 'Available'}
                  >
                    {['Available', 'Reserved', 'In Transit', 'Sold'].map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Chassis Number</span>
                  <input
                    name="chassisNo"
                    required
                    defaultValue={editUnit.chassisNo || ''}
                    placeholder="DMSAEV26A01199"
                  />
                </label>
                <label className="field">
                  <span>Engine / Motor No.</span>
                  <input
                    name="engineNo"
                    required
                    defaultValue={editUnit.engineNo || ''}
                    placeholder="HUB1800-4499"
                  />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Bay / Yard Location</span>
                  <input
                    name="location"
                    defaultValue={editUnit.location || 'Bay A-01'}
                  />
                </label>
                <label className="field">
                  <span>Ex-Showroom Value (₹)</span>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    defaultValue={editUnit.price ?? 65000}
                  />
                </label>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setEditUnit(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save Unit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function PurchasesView({
  purchases,
  suppliers,
  vehicles,
  onAddPurchase,
  onMarkPurchaseReceived,
  onAddSupplier,
}) {
  const [showPO, setShowPO] = useState(false);
  const [showSup, setShowSup] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const handleAddPO = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const modelObj = vehicles.find((v) => v.name === f.model);
    onAddPurchase({
      id: `PO-2026-${Math.floor(100 + Math.random() * 899)}`,
      date: f.date,
      supplier: f.supplier,
      brand: modelObj?.brand || 'Multi-Brand',
      model: f.model,
      qty: Number(f.qty || 1),
      unitCost: Number(f.unitCost || 0),
      status: f.status,
    });
    setShowPO(false);
  };

  const handleAddSupplier = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    onAddSupplier({
      id: `SUP-${Math.floor(10 + Math.random() * 89)}`,
      name: f.name,
      contact: f.contact,
      phone: f.phone,
      city: f.city,
      brands: f.brands,
      leadTime: f.leadTime,
    });
    setShowSup(false);
  };

  return (
    <div className="dms-stack">
      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Vehicle Purchase Orders</h2>
            <p>Incoming stock batches from distributors and OEM suppliers</p>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowPO(true)}
          >
            <Plus size={14} /> New Purchase Order
          </button>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>PO Number</th>
                <th>Date</th>
                <th>Supplier</th>
                <th>Brand &amp; Model</th>
                <th>Qty</th>
                <th>Unit Cost</th>
                <th>Total Cost</th>
                <th>Status</th>
                <th className="actions-col">Action</th>
              </tr>
            </thead>
            <tbody>
              {purchases.slice((page - 1) * pageSize, page * pageSize).map((po) => (
                <tr key={po.id}>
                  <td className="mono-cell"><strong>{po.id}</strong></td>
                  <td className="mono-cell">{po.date}</td>
                  <td>{po.supplier}</td>
                  <td>
                    <strong>{po.model}</strong>
                    <div className="cell-sub">{po.brand}</div>
                  </td>
                  <td className="mono-cell">{po.qty}</td>
                  <td className="num-cell">{formatINR(po.unitCost)}</td>
                  <td className="num-cell">{formatINR(po.qty * po.unitCost)}</td>
                  <td>
                    <span className={`status-inline status-${getTone(po.status)}`}>
                      <i /> {po.status}
                    </span>
                  </td>
                  <td className="actions-col">
                    {po.status !== 'Received' ? (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onMarkPurchaseReceived(po.id)}
                      >
                        Mark Received
                      </button>
                    ) : (
                      <span className="cell-sub">Stocked</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination
          totalItems={purchases.length}
          pageSize={pageSize}
          currentPage={page}
          onPageChange={setPage}
        />
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Authorised Suppliers Directory</h2>
            <p>Distributor contacts and brand allocation lead times</p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShowSup(true)}
          >
            <Building2 size={14} /> Add Supplier
          </button>
        </div>

        <div className="supplier-grid">
          {suppliers.map((s) => (
            <div className="supplier-card" key={s.id}>
              <div className="vehicle-meta-row">
                <span className="mono-cell cell-sub">{s.id}</span>
                <span className="cell-sub">{s.leadTime}</span>
              </div>
              <strong>{s.name}</strong>
              <p className="cell-sub">{s.contact} · {s.phone}</p>
              <p className="supplier-brands">{s.brands}</p>
            </div>
          ))}
        </div>
      </section>

      {showPO && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Procurement</span>
                <h2>Create Vehicle Purchase Order</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowPO(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAddPO} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Supplier</span>
                  <select name="supplier" defaultValue={suppliers[0]?.name || ''}>
                    {suppliers.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Order Date</span>
                  <input name="date" type="date" defaultValue="2026-11-29" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Model</span>
                  <select name="model" defaultValue={vehicles[0]?.name || ''}>
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.name}>{v.name}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Quantity</span>
                  <input name="qty" type="number" min="1" defaultValue="2" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Dealer Unit Cost (₹)</span>
                  <input name="unitCost" type="number" min="0" defaultValue="54000" required />
                </label>
                <label className="field">
                  <span>Status</span>
                  <select name="status" defaultValue="In Transit">
                    <option value="In Transit">In Transit</option>
                    <option value="Received">Received</option>
                  </select>
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowPO(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save PO</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showSup && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Supplier Master</span>
                <h2>Add Supplier</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowSup(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAddSupplier} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Company Name</span>
                  <input name="name" required />
                </label>
                <label className="field">
                  <span>Contact Person</span>
                  <input name="contact" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" required />
                </label>
                <label className="field">
                  <span>City</span>
                  <input name="city" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Supplied Brands</span>
                  <input name="brands" required />
                </label>
                <label className="field">
                  <span>Lead Time</span>
                  <input name="leadTime" defaultValue="5–7 days" />
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowSup(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save Supplier</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
