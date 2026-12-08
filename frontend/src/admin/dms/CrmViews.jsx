import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Columns3,
  List,
  MapPin,
  Phone,
  Plus,
  Printer,
  Search,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { LEAD_STAGES } from '../../data/seedData';
import { formatINR, getTone } from '../../utils/format';
import { Pagination } from '../components/Pagination';

export function LeadsView({ leads, vehicles, onAddLead, onUpdateLead, onDeleteLead, onCreateQuoteFromLead }) {
  const [viewMode, setViewMode] = useState('pipeline');
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter(
      (l) =>
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.model.toLowerCase().includes(q)
    );
  }, [leads, query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    onAddLead({
      id: `LD-${Math.floor(200 + Math.random() * 800)}`,
      name: f.name,
      phone: f.phone,
      model: f.model,
      source: f.source,
      stage: f.stage,
      followUpDate: f.followUpDate,
      notes: f.notes,
    });
    setShowAdd(false);
  };

  return (
    <div className="dms-stack">
      <div className="panel toolbar-panel">
        <div className="search-field">
          <Search size={15} />
          <input
            type="search"
            placeholder="Search customer, phone or model..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="toolbar-right">
          <div className="segmented">
            <button
              type="button"
              className={viewMode === 'pipeline' ? 'active' : ''}
              onClick={() => setViewMode('pipeline')}
            >
              <Columns3 size={14} /> Pipeline
            </button>
            <button
              type="button"
              className={viewMode === 'list' ? 'active' : ''}
              onClick={() => setViewMode('list')}
            >
              <List size={14} /> List
            </button>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>
            <Plus size={14} /> New Lead
          </button>
        </div>
      </div>

      {viewMode === 'pipeline' ? (
        <div className="kanban-board">
          {LEAD_STAGES.map((stage) => {
            const stageItems = filtered.filter((l) => l.stage === stage);
            return (
              <div className="kanban-col" key={stage}>
                <div className="kanban-col-head">
                  <span>{stage}</span>
                  <strong>{stageItems.length}</strong>
                </div>
                <div className="kanban-cards">
                  {stageItems.length === 0 ? (
                    <div className="kanban-empty">No leads</div>
                  ) : (
                    stageItems.map((lead) => (
                      <div className="kanban-card" key={lead.id}>
                        <div className="kanban-card-top">
                          <strong>{lead.name}</strong>
                          <span className="cell-sub">{lead.id}</span>
                        </div>
                        <div className="kanban-meta">{lead.model} · {lead.source}</div>
                        <div className="kanban-meta">{lead.phone}</div>
                        <p className="kanban-notes">{lead.notes}</p>
                        <div className="kanban-foot">
                          <span className="cell-sub">Follow-up: {lead.followUpDate}</span>
                          <select
                            className="select-xs"
                            value={lead.stage}
                            onChange={(e) =>
                              onUpdateLead(lead.id, { stage: e.target.value })
                            }
                            aria-label={`Move ${lead.name} stage`}
                          >
                            {LEAD_STAGES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="kanban-actions">
                          <button
                            type="button"
                            className="link-btn"
                            onClick={() => onCreateQuoteFromLead(lead)}
                          >
                            Create Quote
                          </button>
                          <button
                            type="button"
                            className="link-btn danger"
                            onClick={() => onDeleteLead(lead.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <section className="panel">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Lead ID</th>
                  <th>Customer</th>
                  <th>Interested Model</th>
                  <th>Source</th>
                  <th>Follow-Up</th>
                  <th>Stage</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice((page - 1) * pageSize, page * pageSize).map((lead) => (
                  <tr key={lead.id}>
                    <td className="mono-cell">{lead.id}</td>
                    <td>
                      <strong>{lead.name}</strong>
                      <div className="cell-sub">{lead.phone}</div>
                    </td>
                    <td>
                      {lead.model}
                      <div className="cell-sub">{lead.notes}</div>
                    </td>
                    <td>{lead.source}</td>
                    <td>
                      <input
                        type="date"
                        className="input-date-xs"
                        value={lead.followUpDate}
                        onChange={(e) =>
                          onUpdateLead(lead.id, { followUpDate: e.target.value })
                        }
                      />
                    </td>
                    <td>
                      <select
                        className="select-sm"
                        value={lead.stage}
                        onChange={(e) =>
                          onUpdateLead(lead.id, { stage: e.target.value })
                        }
                      >
                        {LEAD_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="actions-col">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => onCreateQuoteFromLead(lead)}
                        >
                          Quote
                        </button>
                        <button
                          type="button"
                          className="icon-btn danger"
                          onClick={() => onDeleteLead(lead.id)}
                          aria-label="Delete lead"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            totalItems={filtered.length}
            pageSize={pageSize}
            currentPage={page}
            onPageChange={setPage}
          />
        </section>
      )}

      {showAdd && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">CRM Pipeline</span>
                <h2>Add Customer Enquiry</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowAdd(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Customer Name</span>
                  <input name="name" required placeholder="Full name" />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" required placeholder="10-digit mobile" />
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
                  <span>Lead Source</span>
                  <select name="source" defaultValue="Walk-in">
                    <option value="Walk-in">Walk-in</option>
                    <option value="Website">Website</option>
                    <option value="Phone Call">Phone Call</option>
                    <option value="Referral">Referral</option>
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Pipeline Stage</span>
                  <select name="stage" defaultValue="New">
                    {LEAD_STAGES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Follow-Up Date</span>
                  <input name="followUpDate" type="date" defaultValue="2026-12-01" required />
                </label>
              </div>
              <label className="field">
                <span>Notes</span>
                <input name="notes" placeholder="Requirement, exchange or EMI notes" />
              </label>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function CustomersView({ customers, sales, invoices, onAddCustomer }) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(customers[0]?.id || null);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
  }, [customers, query]);

  const activeCustomer =
    customers.find((c) => c.id === selectedId) || filtered[0] || null;

  const customerSales = useMemo(() => {
    if (!activeCustomer) return [];
    return sales.filter(
      (s) =>
        s.customer.toLowerCase() === activeCustomer.name.toLowerCase() ||
        s.phone === activeCustomer.phone
    );
  }, [activeCustomer, sales]);

  const customerInvoices = useMemo(() => {
    if (!activeCustomer) return [];
    return invoices.filter(
      (i) =>
        i.customerName.toLowerCase() === activeCustomer.name.toLowerCase() ||
        i.customerPhone === activeCustomer.phone
    );
  }, [activeCustomer, invoices]);

  const handleAdd = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const next = {
      id: `CUS-${Math.floor(300 + Math.random() * 600)}`,
      name: f.name,
      phone: f.phone,
      email: f.email,
      city: f.city,
      address: f.address,
      gstin: f.gstin || '',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onAddCustomer(next);
    setSelectedId(next.id);
    setShowAdd(false);
  };

  return (
    <div className="split-master-detail">
      <aside className="panel master-list-panel">
        <div className="master-head">
          <div className="search-field full">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search customers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowAdd(true)}
          >
            <UserPlus size={14} /> Add
          </button>
        </div>

        <div className="master-items">
          {filtered.map((c) => (
            <button
              key={c.id}
              type="button"
              className={
                activeCustomer?.id === c.id ? 'master-item active' : 'master-item'
              }
              onClick={() => setSelectedId(c.id)}
            >
              <div>
                <strong>{c.name}</strong>
                <span>{c.city} · {c.phone}</span>
              </div>
              <span className="mono-cell">{c.id}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className="panel detail-panel">
        {!activeCustomer ? (
          <div className="empty-box">Select a customer to view profile and purchase history.</div>
        ) : (
          <div className="dms-stack">
            <div className="profile-header">
              <div>
                <span className="eyebrow-dark">{activeCustomer.id} · Customer Profile</span>
                <h2>{activeCustomer.name}</h2>
                <p className="section-sub">Customer since {activeCustomer.createdAt}</p>
              </div>
              <div className="profile-stat">
                <span>Recorded Purchases</span>
                <strong>{customerSales.length} vehicles</strong>
              </div>
            </div>

            <div className="profile-grid">
              <div className="info-pair">
                <span><Phone size={13} /> Phone</span>
                <strong>{activeCustomer.phone}</strong>
              </div>
              <div className="info-pair">
                <span>Email</span>
                <strong>{activeCustomer.email || '—'}</strong>
              </div>
              <div className="info-pair">
                <span><MapPin size={13} /> Address</span>
                <strong>{activeCustomer.address}</strong>
              </div>
              <div className="info-pair">
                <span>GSTIN (Optional)</span>
                <strong>{activeCustomer.gstin || 'Individual / Unregistered'}</strong>
              </div>
            </div>

            <div>
              <h3 className="sub-heading">Vehicle Purchase History</h3>
              {customerSales.length === 0 ? (
                <p className="section-sub">No vehicle purchases recorded for this customer yet.</p>
              ) : (
                <div className="table-scroll">
                  <table className="data-table compact">
                    <thead>
                      <tr>
                        <th>Sale ID</th>
                        <th>Date</th>
                        <th>Model &amp; Colour</th>
                        <th>Chassis No.</th>
                        <th>Status</th>
                        <th>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customerSales.map((s) => (
                        <tr key={s.id}>
                          <td className="mono-cell"><strong>{s.id}</strong></td>
                          <td className="mono-cell">{s.date}</td>
                          <td>{s.model} ({s.colour})</td>
                          <td className="mono-cell">{s.chassisNo}</td>
                          <td>
                            <span className={`status-inline status-${getTone(s.stage)}`}>
                              <i /> {s.stage}
                            </span>
                          </td>
                          <td className="num-cell">{formatINR(s.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {customerInvoices.length > 0 && (
              <div>
                <h3 className="sub-heading">Associated Invoices</h3>
                <div className="table-scroll">
                  <table className="data-table compact">
                    <thead>
                      <tr>
                        <th>Invoice #</th>
                        <th>Date</th>
                        <th>Vehicle</th>
                        <th>Status</th>
                        <th>Paid</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customerInvoices.map((inv) => (
                        <tr key={inv.id}>
                          <td className="mono-cell"><strong>{inv.id}</strong></td>
                          <td className="mono-cell">{inv.date}</td>
                          <td>{inv.model}</td>
                          <td>
                            <span className={`status-inline status-${getTone(inv.status)}`}>
                              <i /> {inv.status}
                            </span>
                          </td>
                          <td className="num-cell">{formatINR(inv.paidAmount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {showAdd && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Customer Directory</span>
                <h2>Add Customer Profile</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowAdd(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAdd} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Full Name</span>
                  <input name="name" required />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Email</span>
                  <input name="email" type="email" />
                </label>
                <label className="field">
                  <span>City / Town</span>
                  <input name="city" required placeholder="City / Town" />
                </label>
              </div>
              <label className="field">
                <span>Address</span>
                <input name="address" required />
              </label>
              <label className="field">
                <span>GSTIN (Optional)</span>
                <input name="gstin" placeholder="For commercial/fleet billing" />
              </label>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save Customer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function TestDrivesView({ testDrives, vehicles, onAddTestDrive, onUpdateStatus }) {
  const [dateFilter, setDateFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const uniqueDates = useMemo(
    () => ['All', ...Array.from(new Set(testDrives.map((t) => t.date))).sort()],
    [testDrives]
  );

  const visible = useMemo(() => {
    const list =
      dateFilter === 'All'
        ? testDrives
        : testDrives.filter((t) => t.date === dateFilter);
    return [...list].sort((a, b) => a.date.localeCompare(b.date));
  }, [testDrives, dateFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    onAddTestDrive({
      id: `TD-${Math.floor(400 + Math.random() * 500)}`,
      date: f.date,
      time: f.time,
      customer: f.customer,
      phone: f.phone,
      model: f.model,
      advisor: f.advisor,
      status: 'Confirmed',
    });
    setShowAdd(false);
  };

  return (
    <div className="dms-stack">
      <div className="panel toolbar-panel">
        <div className="date-pills">
          {uniqueDates.map((d) => (
            <button
              key={d}
              type="button"
              className={dateFilter === d ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setDateFilter(d)}
            >
              <Calendar size={13} /> {d}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowAdd(true)}>
          <Plus size={14} /> Book Slot
        </button>
      </div>

      <section className="panel">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Slot ID</th>
                <th>Date &amp; Time</th>
                <th>Rider</th>
                <th>Vehicle Model</th>
                <th>Advisor</th>
                <th>Status</th>
                <th className="actions-col">Update</th>
              </tr>
            </thead>
            <tbody>
              {visible.slice((page - 1) * pageSize, page * pageSize).map((td) => (
                <tr key={td.id}>
                  <td className="mono-cell">{td.id}</td>
                  <td className="mono-cell">
                    <strong>{td.date}</strong>
                    <div className="cell-sub">{td.time}</div>
                  </td>
                  <td>
                    <strong>{td.customer}</strong>
                    <div className="cell-sub">{td.phone}</div>
                  </td>
                  <td>{td.model}</td>
                  <td>{td.advisor}</td>
                  <td>
                    <span className={`status-inline status-${getTone(td.status)}`}>
                      <i /> {td.status}
                    </span>
                  </td>
                  <td className="actions-col">
                    <div className="row-actions">
                      {td.status !== 'Completed' && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => onUpdateStatus(td.id, 'Completed')}
                        >
                          <Check size={13} /> Complete
                        </button>
                      )}
                      {td.status === 'Pending' && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => onUpdateStatus(td.id, 'Confirmed')}
                        >
                          Confirm
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination
          totalItems={visible.length}
          pageSize={pageSize}
          currentPage={page}
          onPageChange={setPage}
        />
      </section>

      {showAdd && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Showroom Calendar</span>
                <h2>Schedule Test Drive</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowAdd(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Customer Name</span>
                  <input name="customer" required />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Date</span>
                  <input name="date" type="date" defaultValue="2026-11-30" required />
                </label>
                <label className="field">
                  <span>Time Slot</span>
                  <select name="time" defaultValue="11:00 AM">
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:30 PM">04:30 PM</option>
                  </select>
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
                  <span>Sales Advisor</span>
                  <select name="advisor" defaultValue="Dinesh K">
                    <option value="Dinesh K">Dinesh K</option>
                    <option value="Priya M">Priya M</option>
                  </select>
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Confirm Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function QuotationsView({
  quotations,
  vehicles,
  settings,
  onAddQuotation,
  onConvertQuotationToSale,
}) {
  const [selectedId, setSelectedId] = useState(quotations[0]?.id || null);
  const [showAdd, setShowAdd] = useState(false);

  const active = quotations.find((q) => q.id === selectedId) || quotations[0] || null;

  const calcTotal = (q) => {
    const qty = Number(q.qty || 1);
    return (
      (Number(q.exShowroom || 0) +
        Number(q.rtoInsurance || 0) +
        Number(q.accessories || 0)) *
        qty -
      Number(q.discount || 0)
    );
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const modelObj = vehicles.find((v) => v.name === f.model);
    const next = {
      id: `${settings.quotationPrefix}-${Math.floor(100 + Math.random() * 899)}`,
      date: new Date().toISOString().slice(0, 10),
      validUntil: f.validUntil,
      customerName: f.customerName,
      phone: f.phone,
      address: f.address,
      model: f.model,
      colour: f.colour,
      qty: Number(f.qty || 1),
      exShowroom: Number(f.exShowroom || modelObj?.price || 65000),
      rtoInsurance: Number(f.rtoInsurance || 0),
      accessories: Number(f.accessories || 0),
      discount: Number(f.discount || 0),
      status: 'Sent',
    };
    onAddQuotation(next);
    setSelectedId(next.id);
    setShowAdd(false);
  };

  return (
    <div className="split-master-detail wide-detail">
      <aside className="panel master-list-panel">
        <div className="master-head">
          <strong>Quotations ({quotations.length})</strong>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowAdd(true)}
          >
            <Plus size={14} /> New Quote
          </button>
        </div>

        <div className="master-items">
          {quotations.map((q) => (
            <button
              key={q.id}
              type="button"
              className={active?.id === q.id ? 'master-item active' : 'master-item'}
              onClick={() => setSelectedId(q.id)}
            >
              <div>
                <strong>{q.customerName}</strong>
                <span>{q.model} × {q.qty} · {q.date}</span>
              </div>
              <div className="master-right">
                <span className="num-cell">{formatINR(calcTotal(q))}</span>
                <span className="cell-sub">{q.id}</span>
              </div>
            </button>
          ))}
        </div>
      </aside>

      <section className="panel doc-preview-panel">
        {!active ? (
          <div className="empty-box">Select a quotation to preview or print.</div>
        ) : (
          <>
            <div className="doc-toolbar no-print">
              <span className={`status-inline status-${getTone(active.status)}`}>
                <i /> Status: {active.status}
              </span>
              <div className="toolbar-right">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onConvertQuotationToSale(active)}
                >
                  Convert to Sale
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => window.print()}
                >
                  <Printer size={14} /> Print Quotation
                </button>
              </div>
            </div>

            <div className="print-sheet quotation-sheet">
              <div className="sheet-header">
                <img src="/images/dms-autos-full.png" alt="DMS AUTOS — Multibrand Showroom" className="sheet-logo" />
                <div className="sheet-company">
                  <strong>{settings.businessName}</strong>
                  <span>{settings.address}</span>
                  <span>Phone: {settings.phone} · {settings.secondaryPhone}</span>
                  {settings.gstin && <span>GSTIN: {settings.gstin}</span>}
                </div>
              </div>

              <div className="sheet-title-bar">
                <h2>VEHICLE QUOTATION / PROFORMA ESTIMATE</h2>
                <div className="sheet-meta">
                  <span><strong>Quotation #:</strong> {active.id}</span>
                  <span><strong>Date:</strong> {active.date}</span>
                  <span><strong>Valid Until:</strong> {active.validUntil}</span>
                </div>
              </div>

              <div className="sheet-customer">
                <strong>Prepared For:</strong>
                <div>{active.customerName}</div>
                {active.address && <div>{active.address}</div>}
                <div>Phone: {active.phone}</div>
              </div>

              <table className="sheet-table">
                <thead>
                  <tr>
                    <th>Particulars</th>
                    <th>Colour</th>
                    <th>Qty</th>
                    <th className="text-right">Unit Rate</th>
                    <th className="text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{active.model} — Indicative Ex-Showroom</td>
                    <td>{active.colour}</td>
                    <td>{active.qty}</td>
                    <td className="text-right">{formatINR(active.exShowroom)}</td>
                    <td className="text-right">{formatINR(active.exShowroom * active.qty)}</td>
                  </tr>
                  <tr>
                    <td>RTO Registration, Insurance &amp; Handling (Est.)</td>
                    <td>—</td>
                    <td>{active.qty}</td>
                    <td className="text-right">{formatINR(active.rtoInsurance)}</td>
                    <td className="text-right">{formatINR(active.rtoInsurance * active.qty)}</td>
                  </tr>
                  <tr>
                    <td>Standard Accessories Kit</td>
                    <td>—</td>
                    <td>{active.qty}</td>
                    <td className="text-right">{formatINR(active.accessories)}</td>
                    <td className="text-right">{formatINR(active.accessories * active.qty)}</td>
                  </tr>
                  {Number(active.discount) > 0 && (
                    <tr>
                      <td>Showroom Promotional / Fleet Discount</td>
                      <td>—</td>
                      <td>—</td>
                      <td className="text-right">—</td>
                      <td className="text-right">− {formatINR(active.discount)}</td>
                    </tr>
                  )}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={4} className="text-right">
                      <strong>Estimated On-Road Total (Illustrative Demo)</strong>
                    </td>
                    <td className="text-right">
                      <strong>{formatINR(calcTotal(active))}</strong>
                    </td>
                  </tr>
                </tfoot>
              </table>

              <div className="sheet-notes">
                <strong>Terms &amp; Notes:</strong>
                <p>{settings.terms}</p>
              </div>
            </div>
          </>
        )}
      </section>

      {showAdd && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Quotations</span>
                <h2>Create Vehicle Quotation</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowAdd(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleAdd} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Customer Name</span>
                  <input name="customerName" required />
                </label>
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" required />
                </label>
              </div>
              <label className="field">
                <span>Address</span>
                <input name="address" required placeholder="Customer address" />
              </label>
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
                  <span>Colour</span>
                  <input name="colour" defaultValue="Matte Midnight Blue" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Quantity</span>
                  <input name="qty" type="number" min="1" defaultValue="1" required />
                </label>
                <label className="field">
                  <span>Ex-Showroom Price (₹)</span>
                  <input
                    name="exShowroom"
                    type="number"
                    min="0"
                    defaultValue={vehicles[0]?.price || 65000}
                    required
                  />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>RTO &amp; Insurance (₹)</span>
                  <input name="rtoInsurance" type="number" min="0" defaultValue="6500" />
                </label>
                <label className="field">
                  <span>Accessories (₹)</span>
                  <input name="accessories" type="number" min="0" defaultValue="2000" />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Discount (₹)</span>
                  <input name="discount" type="number" min="0" defaultValue="0" />
                </label>
                <label className="field">
                  <span>Valid Until</span>
                  <input name="validUntil" type="date" defaultValue="2026-12-10" required />
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Generate Quotation</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
