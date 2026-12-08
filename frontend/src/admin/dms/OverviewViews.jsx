import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  Download,
  IndianRupee,
  Printer,
  ShoppingBag,
  Users,
  Warehouse,
} from 'lucide-react';
import { LEAD_STAGES } from '../../data/seedData';
import { computeInvoiceTotals, formatINR, getTone } from '../../utils/format';
import { RevenueSalesChart, StockSegmentChart } from '../components/Charts';

export function DashboardView({
  vehicles,
  inventory,
  leads,
  sales,
  invoices,
  testDrives,
  onNavigate,
}) {
  const readyUnits = useMemo(
    () => inventory.filter((u) => u.availability === 'Available'),
    [inventory]
  );

  const totalRevenue = useMemo(
    () =>
      invoices.reduce((sum, inv) => sum + computeInvoiceTotals(inv).grandTotal, 0),
    [invoices]
  );

  const totalCollected = useMemo(
    () => invoices.reduce((sum, inv) => sum + Number(inv.paidAmount || 0), 0),
    [invoices]
  );

  const pendingFollowUps = useMemo(
    () =>
      leads.filter((l) => !['Converted', 'Closed'].includes(l.stage)),
    [leads]
  );

  const stockByModel = useMemo(
    () =>
      vehicles.map((v) => {
        const units = inventory.filter((u) => u.model === v.name);
        const available = units.filter((u) => u.availability === 'Available').length;
        const reserved = units.filter((u) => u.availability === 'Reserved').length;
        return { ...v, available, reserved, total: units.length };
      }),
    [vehicles, inventory]
  );

  return (
    <div className="dms-stack">
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-head">
            <span>Billed Revenue</span>
            <IndianRupee size={17} className="kpi-icon" />
          </div>
          <div className="kpi-value">{formatINR(totalRevenue)}</div>
          <div className="kpi-meta">{formatINR(totalCollected)} collected across {invoices.length} invoices</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-head">
            <span>Vehicle Sales</span>
            <ShoppingBag size={17} className="kpi-icon" />
          </div>
          <div className="kpi-value">{sales.length}</div>
          <div className="kpi-meta">
            {sales.filter((s) => s.stage === 'Delivered').length} delivered ·{' '}
            {sales.filter((s) => s.stage !== 'Delivered').length} in progress
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-head">
            <span>Ready Showroom Stock</span>
            <Warehouse size={17} className="kpi-icon" />
          </div>
          <div className="kpi-value">{readyUnits.length}</div>
          <div className="kpi-meta">
            {inventory.filter((u) => u.availability === 'Reserved').length} reserved ·{' '}
            {vehicles.length} models
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-head">
            <span>Pending Follow-Ups</span>
            <Users size={17} className="kpi-icon" />
          </div>
          <div className="kpi-value">{pendingFollowUps.length}</div>
          <div className="kpi-meta">
            {testDrives.filter((t) => t.status !== 'Completed').length} active test drive slots
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Sales &amp; Revenue Overview</h2>
              <p>6-month illustrative trend from local demo invoice records</p>
            </div>
          </div>
          <RevenueSalesChart
            leadCount={leads.length}
            salesTotalRevenue={totalRevenue}
            salesCount={sales.length}
          />
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Stock by Segment</h2>
              <p>Ready chassis units across vehicle categories</p>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('Inventory')}
            >
              View Stock
            </button>
          </div>
          <StockSegmentChart vehicles={vehicles} inventory={inventory} />
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Pending Follow-Ups</h2>
              <p>Active CRM leads awaiting customer contact or test ride</p>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('Leads')}
            >
              Open Pipeline
            </button>
          </div>
          <div className="table-scroll">
            <table className="data-table compact">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Model</th>
                  <th>Follow-Up</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                {pendingFollowUps.slice(0, 5).map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.name}</strong>
                      <div className="cell-sub">{lead.phone}</div>
                    </td>
                    <td>{lead.model}</td>
                    <td className="mono-cell">
                      <span className="inline-icon-text">
                        <CalendarClock size={13} /> {lead.followUpDate}
                      </span>
                    </td>
                    <td>
                      <span className={`status-inline status-${getTone(lead.stage)}`}>
                        <i /> {lead.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Model Stock Summary</h2>
              <p>Ready vs reserved units by showroom model</p>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('Vehicle Catalogue')}
            >
              Catalogue
            </button>
          </div>
          <div className="table-scroll">
            <table className="data-table compact">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Available</th>
                  <th>Reserved</th>
                  <th>Ex-Showroom</th>
                </tr>
              </thead>
              <tbody>
                {stockByModel.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.name}</strong>
                      <div className="cell-sub">{row.brand}</div>
                    </td>
                    <td>
                      <span
                        className={`status-inline ${
                          row.available <= 1 ? 'status-warning' : 'status-success'
                        }`}
                      >
                        <i /> {row.available}
                      </span>
                    </td>
                    <td className="mono-cell">{row.reserved}</td>
                    <td className="num-cell">{formatINR(row.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export function ReportsView({ vehicles, inventory, leads, sales, invoices, payments }) {
  const [reportType, setReportType] = useState('sales');
  const [segmentFilter, setSegmentFilter] = useState('All');

  const invTotals = useMemo(() => {
    const modelCat = Object.fromEntries(vehicles.map((v) => [v.name, v.type]));
    return inventory
      .filter((u) => segmentFilter === 'All' || modelCat[u.model] === segmentFilter)
      .map((u) => ({ ...u, segment: modelCat[u.model] || 'Other' }));
  }, [vehicles, inventory, segmentFilter]);

  const totalInvoiceVal = invoices.reduce(
    (s, i) => s + computeInvoiceTotals(i).grandTotal,
    0
  );
  const totalPaymentsVal = payments.reduce((s, p) => s + Number(p.amount || 0), 0);

  const exportCsv = () => {
    let headers = [];
    let lines = [];
    if (reportType === 'sales') {
      headers = ['Sale ID', 'Date', 'Customer', 'Model', 'Chassis No', 'Stage', 'Amount'];
      lines = sales.map((s) => [s.id, s.date, s.customer, s.model, s.chassisNo, s.stage, s.amount]);
    } else if (reportType === 'inventory') {
      headers = ['Chassis No', 'Brand', 'Model', 'Colour', 'Segment', 'Availability', 'Price'];
      lines = invTotals.map((u) => [u.chassisNo, u.brand, u.model, u.colour, u.segment, u.availability, u.price]);
    } else {
      headers = ['Stage', 'Lead Count'];
      lines = LEAD_STAGES.map((st) => [st, leads.filter((l) => l.stage === st).length]);
    }
    const csv = [headers, ...lines].map((r) => r.map((c) => `"${c ?? ''}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dms-autos-${reportType}-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dms-stack">
      <div className="panel toolbar-panel">
        <div className="segmented">
          <button
            type="button"
            className={reportType === 'sales' ? 'active' : ''}
            onClick={() => setReportType('sales')}
          >
            Sales &amp; Revenue
          </button>
          <button
            type="button"
            className={reportType === 'inventory' ? 'active' : ''}
            onClick={() => setReportType('inventory')}
          >
            Inventory Valuation
          </button>
          <button
            type="button"
            className={reportType === 'leads' ? 'active' : ''}
            onClick={() => setReportType('leads')}
          >
            Lead Funnel
          </button>
        </div>

        <div className="toolbar-right">
          {reportType === 'inventory' && (
            <select
              className="select-sm"
              value={segmentFilter}
              onChange={(e) => setSegmentFilter(e.target.value)}
            >
              <option value="All">All Segments</option>
              <option value="Electric">Electric</option>
              <option value="Petrol">Petrol</option>
              <option value="Commercial">Commercial</option>
            </select>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={exportCsv}>
            <Download size={14} /> Export CSV
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => window.print()}
          >
            <Printer size={14} /> Print Report
          </button>
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-head"><span>Total Invoiced</span></div>
          <div className="kpi-value">{formatINR(totalInvoiceVal)}</div>
          <div className="kpi-meta">{invoices.length} tax invoices</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Total Collected</span></div>
          <div className="kpi-value">{formatINR(totalPaymentsVal)}</div>
          <div className="kpi-meta">{payments.length} payment receipts</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Available Stock Value</span></div>
          <div className="kpi-value">
            {formatINR(
              invTotals
                .filter((u) => u.availability === 'Available')
                .reduce((s, u) => s + Number(u.price || 0), 0)
            )}
          </div>
          <div className="kpi-meta">{invTotals.filter((u) => u.availability === 'Available').length} ready chassis</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-head"><span>Lead Conversion</span></div>
          <div className="kpi-value">
            {leads.length
              ? `${Math.round((leads.filter((l) => l.stage === 'Converted').length / leads.length) * 100)}%`
              : '0%'}
          </div>
          <div className="kpi-meta">{leads.length} total enquiries</div>
        </div>
      </div>

      <section className="panel">
        {reportType === 'sales' && (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sale ID</th>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Model &amp; Colour</th>
                  <th>Chassis No.</th>
                  <th>Stage</th>
                  <th>Ex-Showroom</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((s) => (
                  <tr key={s.id}>
                    <td className="mono-cell"><strong>{s.id}</strong></td>
                    <td className="mono-cell">{s.date}</td>
                    <td>{s.customer}</td>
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

        {reportType === 'inventory' && (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Chassis No.</th>
                  <th>Brand</th>
                  <th>Model</th>
                  <th>Colour</th>
                  <th>Segment</th>
                  <th>Availability</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {invTotals.map((u) => (
                  <tr key={u.id}>
                    <td className="mono-cell"><strong>{u.chassisNo}</strong></td>
                    <td>{u.brand}</td>
                    <td>{u.model}</td>
                    <td>{u.colour}</td>
                    <td>{u.segment}</td>
                    <td>
                      <span className={`status-inline status-${getTone(u.availability)}`}>
                        <i /> {u.availability}
                      </span>
                    </td>
                    <td className="num-cell">{formatINR(u.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportType === 'leads' && (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Pipeline Stage</th>
                  <th>Count</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {LEAD_STAGES.map((stage) => {
                  const count = leads.filter((l) => l.stage === stage).length;
                  const pct = leads.length ? Math.round((count / leads.length) * 100) : 0;
                  return (
                    <tr key={stage}>
                      <td>
                        <span className={`status-inline status-${getTone(stage)}`}>
                          <i /> {stage}
                        </span>
                      </td>
                      <td className="num-cell">{count}</td>
                      <td>
                        <div className="mini-bar-row">
                          <div className="stock-track">
                            <div className="stock-fill stock-fill-navy" style={{ width: `${pct}%` }} />
                          </div>
                          <span>{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
