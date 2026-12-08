import React, { useMemo, useState } from 'react';
import {
  Check,
  Plus,
  Printer,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  amountInWordsINR,
  computeInvoiceTotals,
  formatINR,
  getTone,
} from '../../utils/format';
import { Pagination } from '../components/Pagination';

const DELIVERY_STAGES = ['Booked', 'Finance / RTO', 'PDI Ready', 'Delivered'];

export function SalesView({
  sales,
  vehicles,
  inventory,
  onAddSale,
  onUpdateSaleStage,
  onOpenInvoiceForSale,
}) {
  const [stageFilter, setStageFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const visible = useMemo(
    () =>
      stageFilter === 'All'
        ? sales
        : sales.filter((s) => s.stage === stageFilter),
    [sales, stageFilter]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const modelObj = vehicles.find((v) => v.name === f.model);
    onAddSale({
      id: `SAL-${Math.floor(1100 + Math.random() * 800)}`,
      date: f.date,
      customer: f.customer,
      phone: f.phone,
      model: f.model,
      colour: f.colour,
      chassisNo: f.chassisNo.toUpperCase(),
      amount: Number(f.amount || modelObj?.price || 65000),
      stage: f.stage,
      advisor: f.advisor,
    });
    setShowAdd(false);
  };

  return (
    <div className="dms-stack">
      <div className="kpi-grid">
        {DELIVERY_STAGES.map((st) => (
          <div className="kpi-card" key={st}>
            <div className="kpi-head">
              <span>{st}</span>
            </div>
            <div className="kpi-value">
              {sales.filter((s) => s.stage === st).length}
            </div>
            <div className="kpi-meta">Vehicle deliveries in stage</div>
          </div>
        ))}
      </div>

      <div className="panel toolbar-panel">
        <div className="filter-tabs compact-tabs">
          {['All', ...DELIVERY_STAGES].map((st) => (
            <button
              key={st}
              type="button"
              className={stageFilter === st ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setStageFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => setShowAdd(true)}
        >
          <Plus size={14} /> Record Sale
        </button>
      </div>

      <section className="panel">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Sale ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Model &amp; Colour</th>
                <th>Chassis No.</th>
                <th>Advisor</th>
                <th>Stage</th>
                <th>Ex-Showroom</th>
                <th className="actions-col">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {visible.slice((page - 1) * pageSize, page * pageSize).map((s) => (
                <tr key={s.id}>
                  <td className="mono-cell"><strong>{s.id}</strong></td>
                  <td className="mono-cell">{s.date}</td>
                  <td>
                    <strong>{s.customer}</strong>
                    <div className="cell-sub">{s.phone}</div>
                  </td>
                  <td>{s.model} ({s.colour})</td>
                  <td className="mono-cell">{s.chassisNo}</td>
                  <td>{s.advisor}</td>
                  <td>
                    <select
                      className="select-sm"
                      value={s.stage}
                      onChange={(e) => onUpdateSaleStage(s.id, e.target.value)}
                    >
                      {DELIVERY_STAGES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                  <td className="num-cell">{formatINR(s.amount)}</td>
                  <td className="actions-col">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onOpenInvoiceForSale(s)}
                    >
                      View Invoice
                    </button>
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
                <span className="modal-kicker">Sales &amp; Delivery</span>
                <h2>Record Vehicle Booking / Sale</h2>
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
                  <span>Model</span>
                  <select name="model" defaultValue={vehicles[0]?.name}>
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
                  <span>Allocated Chassis No.</span>
                  <input
                    name="chassisNo"
                    list="available-chassis"
                    required
                    placeholder="Select or enter chassis no."
                  />
                  <datalist id="available-chassis">
                    {inventory
                      .filter((u) => u.availability === 'Available')
                      .map((u) => (
                        <option key={u.id} value={u.chassisNo}>
                          {u.model} — {u.colour}
                        </option>
                      ))}
                  </datalist>
                </label>
                <label className="field">
                  <span>Sale Date</span>
                  <input name="date" type="date" defaultValue="2026-11-29" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Ex-Showroom Amount (₹)</span>
                  <input name="amount" type="number" min="0" defaultValue="65000" required />
                </label>
                <label className="field">
                  <span>Delivery Stage</span>
                  <select name="stage" defaultValue="Booked">
                    {DELIVERY_STAGES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="field">
                <span>Sales Advisor</span>
                <input name="advisor" defaultValue="Dinesh K" />
              </label>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Save Sale</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function InvoicesView({
  invoices,
  vehicles,
  settings,
  onAddInvoice,
}) {
  const [selectedId, setSelectedId] = useState(invoices[0]?.id || null);
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return invoices.filter(
      (i) =>
        !q ||
        i.id.toLowerCase().includes(q) ||
        i.customerName.toLowerCase().includes(q) ||
        i.chassisNo.toLowerCase().includes(q)
    );
  }, [invoices, query]);

  const active = invoices.find((i) => i.id === selectedId) || filtered[0] || null;
  const totals = active ? computeInvoiceTotals(active) : null;

  const handleAdd = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const modelObj = vehicles.find((v) => v.name === f.model);
    const rate = Number(f.taxRate ?? settings.gstRate ?? 18);
    const baseAmount = Number(f.baseAmount || 55000);
    const accessories = Number(f.accessories || 0);
    const rtoHandling = Number(f.rtoHandling || 0);
    const paidAmount = Number(f.paidAmount || 0);
    const grand = Math.round(
      baseAmount * (1 + rate / 100) + accessories + rtoHandling
    );

    const next = {
      id: `${settings.invoicePrefix}-${Math.floor(400 + Math.random() * 599)}`,
      date: f.date,
      customerName: f.customerName,
      customerPhone: f.customerPhone,
      customerAddress: f.customerAddress,
      customerGstin: f.customerGstin || '',
      brand: modelObj?.brand || 'DMS AUTOS',
      model: f.model,
      colour: f.colour,
      chassisNo: f.chassisNo.toUpperCase(),
      engineNo: f.engineNo.toUpperCase(),
      hsnCode: f.hsnCode || '871160',
      qty: 1,
      baseAmount,
      taxRate: rate,
      accessories,
      rtoHandling,
      paidAmount,
      status: paidAmount >= grand ? 'Paid' : paidAmount > 0 ? 'Partial' : 'Unpaid',
    };
    onAddInvoice(next);
    setSelectedId(next.id);
    setShowAdd(false);
  };

  return (
    <div className="split-master-detail wide-detail">
      <aside className="panel master-list-panel no-print">
        <div className="master-head">
          <div className="search-field full">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search invoice # or chassis..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowAdd(true)}
          >
            <Plus size={14} /> New
          </button>
        </div>

        <div className="master-items">
          {filtered.map((inv) => {
            const t = computeInvoiceTotals(inv);
            return (
              <button
                key={inv.id}
                type="button"
                className={active?.id === inv.id ? 'master-item active' : 'master-item'}
                onClick={() => setSelectedId(inv.id)}
              >
                <div>
                  <strong>{inv.customerName}</strong>
                  <span>{inv.model} · {inv.date}</span>
                </div>
                <div className="master-right">
                  <span className="num-cell">{formatINR(t.grandTotal)}</span>
                  <span className={`status-inline status-${getTone(inv.status)}`}>
                    <i /> {inv.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      <section className="panel doc-preview-panel">
        {!active || !totals ? (
          <div className="empty-box">Select an invoice to view or print A4 format.</div>
        ) : (
          <>
            <div className="doc-toolbar no-print">
              <div>
                <strong>{active.id}</strong> · Balance Due:{' '}
                <strong>{formatINR(totals.balance)}</strong>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => window.print()}
              >
                <Printer size={14} /> Print A4 Invoice
              </button>
            </div>

            <div className="print-sheet a4-invoice" id="printable-a4-invoice">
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
                <h2>TAX INVOICE</h2>
                <div className="sheet-meta">
                  <span><strong>Invoice No:</strong> {active.id}</span>
                  <span><strong>Invoice Date:</strong> {active.date}</span>
                  <span><strong>Place of Supply:</strong> Tamil Nadu (33)</span>
                </div>
              </div>

              <div className="invoice-parties">
                <div className="sheet-customer">
                  <strong>Billed To (Customer Details):</strong>
                  <div className="party-name">{active.customerName}</div>
                  {active.customerAddress && <div>{active.customerAddress}</div>}
                  <div>Phone: {active.customerPhone}</div>
                  <div>
                    Customer GSTIN:{' '}
                    {active.customerGstin || 'Unregistered / Individual'}
                  </div>
                </div>

                <div className="sheet-customer">
                  <strong>Vehicle Identification:</strong>
                  <div><strong>Brand &amp; Model:</strong> {active.brand} {active.model}</div>
                  <div><strong>Colour:</strong> {active.colour}</div>
                  <div><strong>Chassis No:</strong> {active.chassisNo}</div>
                  <div><strong>Engine / Motor No:</strong> {active.engineNo}</div>
                </div>
              </div>

              <table className="sheet-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Description of Vehicle / Charges</th>
                    <th>HSN</th>
                    <th>Qty</th>
                    <th className="text-right">Taxable Value</th>
                    <th className="text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>
                      <strong>{active.brand} {active.model}</strong> ({active.colour})
                      <div className="cell-sub">
                        Chassis: {active.chassisNo} | Motor/Engine: {active.engineNo}
                      </div>
                    </td>
                    <td className="mono-cell">{active.hsnCode}</td>
                    <td>{active.qty}</td>
                    <td className="text-right">{formatINR(totals.taxable)}</td>
                    <td className="text-right">{formatINR(totals.taxable)}</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>CGST @ {(totals.taxRate / 2).toFixed(1)}%</td>
                    <td>—</td>
                    <td>—</td>
                    <td className="text-right">—</td>
                    <td className="text-right">{formatINR(totals.cgst)}</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>SGST @ {(totals.taxRate / 2).toFixed(1)}%</td>
                    <td>—</td>
                    <td>—</td>
                    <td className="text-right">—</td>
                    <td className="text-right">{formatINR(totals.sgst)}</td>
                  </tr>
                  {totals.accessories > 0 && (
                    <tr>
                      <td>4</td>
                      <td>Showroom Accessories &amp; Safety Kit</td>
                      <td>8714</td>
                      <td>1</td>
                      <td className="text-right">{formatINR(totals.accessories)}</td>
                      <td className="text-right">{formatINR(totals.accessories)}</td>
                    </tr>
                  )}
                  {totals.rtoHandling > 0 && (
                    <tr>
                      <td>5</td>
                      <td>RTO Registration, Insurance &amp; Documentation (Est.)</td>
                      <td>—</td>
                      <td>1</td>
                      <td className="text-right">{formatINR(totals.rtoHandling)}</td>
                      <td className="text-right">{formatINR(totals.rtoHandling)}</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="invoice-summary-grid">
                <div className="invoice-words">
                  <div>
                    <strong>Invoice Value in Words:</strong>
                    <p>{amountInWordsINR(totals.grandTotal)}</p>
                  </div>
                  <div className="sheet-notes">
                    <strong>Declaration &amp; Terms:</strong>
                    <p>{settings.terms}</p>
                  </div>
                </div>

                <table className="summary-mini-table">
                  <tbody>
                    <tr>
                      <td>Taxable Vehicle Value</td>
                      <td className="text-right">{formatINR(totals.taxable)}</td>
                    </tr>
                    <tr>
                      <td>Total GST ({totals.taxRate}%)</td>
                      <td className="text-right">{formatINR(totals.cgst + totals.sgst)}</td>
                    </tr>
                    <tr>
                      <td>Accessories &amp; RTO</td>
                      <td className="text-right">
                        {formatINR(totals.accessories + totals.rtoHandling)}
                      </td>
                    </tr>
                    <tr className="summary-total">
                      <td><strong>Grand Total</strong></td>
                      <td className="text-right"><strong>{formatINR(totals.grandTotal)}</strong></td>
                    </tr>
                    <tr>
                      <td>Advance / Paid Amount</td>
                      <td className="text-right">{formatINR(totals.paid)}</td>
                    </tr>
                    <tr>
                      <td><strong>Balance Payable</strong></td>
                      <td className="text-right"><strong>{formatINR(totals.balance)}</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="signature-row">
                <div className="sig-box">
                  <div className="sig-line" />
                  <span>Customer Signature</span>
                </div>
                <div className="sig-box text-right">
                  <div className="sig-line" />
                  <span>For {settings.businessName} (Authorised Signatory)</span>
                </div>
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
                <span className="modal-kicker">Billing &amp; Tax Invoice</span>
                <h2>Create Tax Invoice</h2>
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
                  <input name="customerPhone" required />
                </label>
              </div>
              <label className="field">
                <span>Billing Address</span>
                <input name="customerAddress" required placeholder="Customer address" />
              </label>
              <div className="form-grid">
                <label className="field">
                  <span>Vehicle Model</span>
                  <select name="model" defaultValue={vehicles[0]?.name}>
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
                  <span>Chassis Number</span>
                  <input name="chassisNo" required placeholder="DMSAEV26A01190" />
                </label>
                <label className="field">
                  <span>Engine / Motor No.</span>
                  <input name="engineNo" required placeholder="HUB1800-4490" />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Taxable Base Value (₹)</span>
                  <input name="baseAmount" type="number" min="0" defaultValue="55085" required />
                </label>
                <label className="field">
                  <span>GST Rate (%)</span>
                  <input name="taxRate" type="number" min="0" max="28" defaultValue={settings.gstRate} required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Accessories (₹)</span>
                  <input name="accessories" type="number" min="0" defaultValue="2000" />
                </label>
                <label className="field">
                  <span>RTO &amp; Handling (₹)</span>
                  <input name="rtoHandling" type="number" min="0" defaultValue="4500" />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Paid / Advance Received (₹)</span>
                  <input name="paidAmount" type="number" min="0" defaultValue="25000" />
                </label>
                <label className="field">
                  <span>Invoice Date</span>
                  <input name="date" type="date" defaultValue="2026-11-29" required />
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Create Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function PaymentsView({ payments, invoices, onRecordPayment }) {
  const [modeFilter, setModeFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const invoiceBalances = useMemo(
    () =>
      invoices.map((inv) => {
        const totals = computeInvoiceTotals(inv);
        return { ...inv, ...totals };
      }),
    [invoices]
  );

  const totalBilled = invoiceBalances.reduce((s, i) => s + i.grandTotal, 0);
  const totalCollected = invoiceBalances.reduce((s, i) => s + i.paid, 0);
  const totalOutstanding = invoiceBalances.reduce((s, i) => s + i.balance, 0);
  const advancesTotal = payments
    .filter((p) => p.type.toLowerCase().includes('advance'))
    .reduce((s, p) => s + Number(p.amount || 0), 0);

  const visiblePayments = useMemo(
    () =>
      modeFilter === 'All'
        ? payments
        : payments.filter((p) => p.mode === modeFilter),
    [payments, modeFilter]
  );

  const handlePayment = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const inv = invoices.find((i) => i.id === f.invoiceId);
    onRecordPayment({
      id: `PAY-${Math.floor(6000 + Math.random() * 3000)}`,
      date: f.date,
      invoiceId: f.invoiceId,
      customer: inv?.customerName || 'Walk-in Customer',
      mode: f.mode,
      type: f.type,
      amount: Number(f.amount || 0),
      reference: f.reference || 'MANUAL-RCPT',
    });
    setShowAdd(false);
  };

  return (
    <div className="dms-stack">
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-head"><span>Total Billed</span></div>
          <div className="kpi-value">{formatINR(totalBilled)}</div>
          <div className="kpi-meta">{invoices.length} active invoices</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Payments Collected</span></div>
          <div className="kpi-value">{formatINR(totalCollected)}</div>
          <div className="kpi-meta">{payments.length} receipts logged</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Advance Payments</span></div>
          <div className="kpi-value">{formatINR(advancesTotal)}</div>
          <div className="kpi-meta">Booking &amp; token receipts</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Outstanding Balance</span></div>
          <div className="kpi-value">{formatINR(totalOutstanding)}</div>
          <div className="kpi-meta">
            {invoiceBalances.filter((i) => i.balance > 0).length} invoices due
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Payment History</h2>
              <p>Receipts across UPI, cards, bank transfers, and finance</p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setShowAdd(true)}
            >
              <Plus size={14} /> Record Payment
            </button>
          </div>

          <div className="filter-tabs compact-tabs" style={{ marginBottom: 14 }}>
            {['All', 'UPI', 'Bank Transfer', 'Card', 'Cash', 'Finance'].map((m) => (
              <button
                key={m}
                type="button"
                className={modeFilter === m ? 'filter-tab active' : 'filter-tab'}
                onClick={() => setModeFilter(m)}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="table-scroll">
            <table className="data-table compact">
              <thead>
                <tr>
                  <th>Receipt #</th>
                  <th>Date</th>
                  <th>Invoice</th>
                  <th>Customer</th>
                  <th>Mode &amp; Type</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {visiblePayments.slice((page - 1) * pageSize, page * pageSize).map((p) => (
                  <tr key={p.id}>
                    <td className="mono-cell"><strong>{p.id}</strong></td>
                    <td className="mono-cell">{p.date}</td>
                    <td className="mono-cell">{p.invoiceId}</td>
                    <td>{p.customer}</td>
                    <td>
                      {p.mode}
                      <div className="cell-sub">{p.type} · {p.reference}</div>
                    </td>
                    <td className="num-cell">{formatINR(p.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            totalItems={visiblePayments.length}
            pageSize={pageSize}
            currentPage={page}
            onPageChange={setPage}
          />
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Outstanding Balances</h2>
              <p>Invoices with remaining balance payable</p>
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table compact">
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Customer</th>
                  <th>Grand Total</th>
                  <th>Balance Due</th>
                </tr>
              </thead>
              <tbody>
                {invoiceBalances.map((inv) => (
                  <tr key={inv.id}>
                    <td className="mono-cell"><strong>{inv.id}</strong></td>
                    <td>
                      {inv.customerName}
                      <div className="cell-sub">{inv.model}</div>
                    </td>
                    <td className="num-cell">{formatINR(inv.grandTotal)}</td>
                    <td className="num-cell">
                      <span
                        className={`status-inline ${
                          inv.balance > 0 ? 'status-warning' : 'status-success'
                        }`}
                      >
                        <i /> {inv.balance > 0 ? formatINR(inv.balance) : 'Settled'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            totalItems={visiblePayments.length}
            pageSize={pageSize}
            currentPage={page}
            onPageChange={setPage}
          />
        </section>
      </div>

      {showAdd && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-panel">
            <div className="modal-head">
              <div>
                <span className="modal-kicker">Accounts</span>
                <h2>Record Customer Payment</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setShowAdd(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handlePayment} className="modal-body">
              <div className="form-grid">
                <label className="field">
                  <span>Against Invoice</span>
                  <select name="invoiceId" defaultValue={invoices[0]?.id || ''}>
                    {invoiceBalances.map((inv) => (
                      <option key={inv.id} value={inv.id}>
                        {inv.id} — {inv.customerName} (Due: {formatINR(inv.balance)})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Payment Date</span>
                  <input name="date" type="date" defaultValue="2026-11-29" required />
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Payment Mode</span>
                  <select name="mode" defaultValue="UPI">
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Card">Card</option>
                    <option value="Cash">Cash</option>
                    <option value="Finance">Finance Disbursement</option>
                  </select>
                </label>
                <label className="field">
                  <span>Payment Type</span>
                  <select name="type" defaultValue="Balance Settlement">
                    <option value="Booking Advance">Booking Advance</option>
                    <option value="Balance Settlement">Balance Settlement</option>
                    <option value="Full Settlement">Full Settlement</option>
                  </select>
                </label>
              </div>
              <div className="form-grid">
                <label className="field">
                  <span>Amount Received (₹)</span>
                  <input name="amount" type="number" min="1" required defaultValue="10000" />
                </label>
                <label className="field">
                  <span>Transaction Reference</span>
                  <input name="reference" placeholder="UTR / POS / Receipt ref" />
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">Record Receipt</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export function SettingsView({ settings, onSaveSettings, onResetDemo }) {
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    onSaveSettings({
      ...settings,
      ...f,
      gstRate: Number(f.gstRate || 18),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <div className="dms-stack">
      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Dealership Business Profile &amp; Configuration</h2>
            <p>Details saved here appear on the website, quotations, and A4 tax invoices</p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onResetDemo}>
            <RefreshCw size={14} /> Reset All Demo Data
          </button>
        </div>

        {savedBanner && (
          <div className="alert-success" style={{ marginBottom: 16 }}>
            <Check size={16} /> Business configuration saved to LocalStorage.
          </div>
        )}

        <form onSubmit={handleSubmit} className="settings-form">
          <div className="settings-logo-row">
            <img src="/images/dms-autos-full.png" alt="DMS AUTOS — Multibrand Showroom" className="settings-logo" />
            <div>
              <strong>Official Dealership Brand Mark</strong>
              <p className="cell-sub">Applied across customer header, quotation preview, and A4 tax invoices.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Dealership Name</span>
              <input name="businessName" defaultValue={settings.businessName} required />
            </label>
            <label className="field">
              <span>Tagline</span>
              <input name="tagline" defaultValue={settings.tagline} required />
            </label>
          </div>

          <label className="field">
            <span>Showroom Location</span>
            <input name="address" defaultValue={settings.address} required />
          </label>

          <div className="form-grid">
            <label className="field">
              <span>Primary Phone</span>
              <input name="phone" defaultValue={settings.phone} required />
            </label>
            <label className="field">
              <span>Secondary Phone</span>
              <input name="secondaryPhone" defaultValue={settings.secondaryPhone} required />
            </label>
          </div>

          <label className="field">
            <span>Contact Email (Optional)</span>
            <input name="email" type="email" defaultValue={settings.email} />
          </label>

          <div className="form-grid">
            <label className="field">
              <span>GSTIN</span>
              <input name="gstin" defaultValue={settings.gstin} />
            </label>
            <label className="field">
              <span>Default GST Rate (%)</span>
              <input name="gstRate" type="number" min="0" max="28" defaultValue={settings.gstRate} />
            </label>
          </div>

          <div className="form-grid">
            <label className="field">
              <span>Invoice Prefix</span>
              <input name="invoicePrefix" defaultValue={settings.invoicePrefix} />
            </label>
            <label className="field">
              <span>Quotation Prefix</span>
              <input name="quotationPrefix" defaultValue={settings.quotationPrefix} />
            </label>
          </div>

          <label className="field">
            <span>Invoice &amp; Quotation Terms</span>
            <textarea
              name="terms"
              rows={3}
              defaultValue={settings.terms}
              className="textarea-field"
            />
          </label>

          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">Save Configuration</button>
          </div>
        </form>
      </section>
    </div>
  );
}
