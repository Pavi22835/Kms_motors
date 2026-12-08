import React, { useState } from 'react';
import { MONTHLY_PERFORMANCE } from '../../data/seedData';
import { formatINR } from '../../utils/format';

export function RevenueSalesChart({ leadCount, salesTotalRevenue, salesCount }) {
  const [metric, setMetric] = useState('revenue');
  const [hovered, setHovered] = useState(null);

  const series = MONTHLY_PERFORMANCE.map((row, idx) =>
    idx === MONTHLY_PERFORMANCE.length - 1
      ? {
          ...row,
          revenue: Math.max(row.revenue, salesTotalRevenue + 460000),
          enquiries: Math.max(row.enquiries, leadCount + 24),
          deliveries: Math.max(row.deliveries, salesCount + 9),
        }
      : row
  );

  const width = 560;
  const height = 225;
  const pad = { top: 18, right: 16, bottom: 30, left: 46 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const maxVal =
    metric === 'revenue'
      ? Math.max(...series.map((d) => d.revenue), 850000)
      : Math.max(...series.map((d) => Math.max(d.enquiries, d.deliveries)), 35);

  const groupW = innerW / series.length;

  return (
    <div className="chart-wrap">
      <div className="chart-head-bar">
        <div className="chart-legend">
          {metric === 'revenue' ? (
            <span>
              <i className="legend-dot legend-navy" /> Monthly Revenue
            </span>
          ) : (
            <>
              <span>
                <i className="legend-dot legend-navy" /> Enquiries
              </span>
              <span>
                <i className="legend-dot legend-crimson" /> Deliveries
              </span>
            </>
          )}
          {hovered !== null && (
            <span className="chart-readout">
              {series[hovered].month}:{' '}
              {metric === 'revenue'
                ? `${formatINR(series[hovered].revenue)} (${series[hovered].deliveries} units)`
                : `${series[hovered].enquiries} enquiries / ${series[hovered].deliveries} deliveries`}
            </span>
          )}
        </div>

        <div className="segmented">
          <button
            type="button"
            className={metric === 'revenue' ? 'active' : ''}
            onClick={() => setMetric('revenue')}
          >
            Revenue
          </button>
          <button
            type="button"
            className={metric === 'units' ? 'active' : ''}
            onClick={() => setMetric('units')}
          >
            Enquiries &amp; Units
          </button>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="svg-chart"
        role="img"
        aria-label="Dealership monthly revenue and deliveries chart"
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = pad.top + innerH * (1 - t);
          const rawTick = Math.round(maxVal * t);
          const label =
            metric === 'revenue'
              ? rawTick === 0
                ? '0'
                : `${Math.round(rawTick / 100000)}L`
              : `${rawTick}`;
          return (
            <g key={i}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="#e4e4e7"
                strokeWidth="1"
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#71717a"
              >
                {label}
              </text>
            </g>
          );
        })}

        {series.map((d, idx) => {
          const cx = pad.left + idx * groupW + groupW / 2;
          const isHover = hovered === idx;

          if (metric === 'revenue') {
            const barW = 28;
            const hRev = (d.revenue / maxVal) * innerH;
            return (
              <g
                key={d.month}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={cx - groupW / 2 + 4}
                  y={pad.top}
                  width={groupW - 8}
                  height={innerH}
                  rx="4"
                  fill={isHover ? '#f4f4f5' : 'transparent'}
                />
                <rect
                  x={cx - barW / 2}
                  y={pad.top + innerH - hRev}
                  width={barW}
                  height={hRev}
                  rx="3"
                  fill={isHover ? '#d20f24' : '#111111'}
                />
                <text
                  x={cx}
                  y={height - 8}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={isHover ? '700' : '500'}
                  fill={isHover ? '#111111' : '#71717a'}
                >
                  {d.month}
                </text>
              </g>
            );
          }

          const barW = 15;
          const hEnq = (d.enquiries / maxVal) * innerH;
          const hDel = (d.deliveries / maxVal) * innerH;
          return (
            <g
              key={d.month}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={cx - groupW / 2 + 4}
                y={pad.top}
                width={groupW - 8}
                height={innerH}
                rx="4"
                fill={isHover ? '#f4f4f5' : 'transparent'}
              />
              <rect
                x={cx - barW - 2}
                y={pad.top + innerH - hEnq}
                width={barW}
                height={hEnq}
                rx="3"
                fill="#111111"
              />
              <rect
                x={cx + 2}
                y={pad.top + innerH - hDel}
                width={barW}
                height={hDel}
                rx="3"
                fill="#d20f24"
              />
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isHover ? '700' : '500'}
                fill={isHover ? '#111111' : '#71717a'}
              >
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function StockSegmentChart({ vehicles, inventory }) {
  const categories = ['Electric', 'Petrol', 'Commercial'];
  const palette = {
    Electric: '#111111',
    Petrol: '#d20f24',
    Commercial: '#a1a1aa',
  };

  const modelCatMap = Object.fromEntries(vehicles.map((v) => [v.name, v.type]));

  const totals = categories.map((cat) => {
    const units = inventory.filter(
      (u) => u.availability === 'Available' && modelCatMap[u.model] === cat
    );
    const totalUnits = units.length;
    const value = units.reduce((sum, u) => sum + Number(u.price || 0), 0);
    return { cat, units: totalUnits, value, color: palette[cat] };
  });

  const sumUnits = totals.reduce((s, t) => s + t.units, 0) || 1;
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="mix-layout">
      <div className="donut-box">
        <svg viewBox="0 0 132 132" className="donut-svg" aria-label="Available stock by segment">
          <circle cx="66" cy="66" r={radius} fill="none" stroke="#e4e4e7" strokeWidth="15" />
          {totals.map((t) => {
            const len = (t.units / sumUnits) * circumference;
            const seg = (
              <circle
                key={t.cat}
                cx="66"
                cy="66"
                r={radius}
                fill="none"
                stroke={t.color}
                strokeWidth="15"
                strokeDasharray={`${len} ${circumference - len}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 66 66)"
              />
            );
            offset += len;
            return seg;
          })}
          <text x="66" y="63" textAnchor="middle" fontSize="20" fontWeight="700" fill="#111111">
            {totals.reduce((s, t) => s + t.units, 0)}
          </text>
          <text x="66" y="79" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#71717a">
            READY UNITS
          </text>
        </svg>
      </div>

      <div className="mix-list">
        {totals.map((t) => (
          <div className="mix-item" key={t.cat}>
            <div className="mix-head">
              <span className="mix-name">
                <i className="legend-dot" style={{ background: t.color }} />
                {t.cat}
              </span>
              <strong>{t.units} available</strong>
            </div>
            <div className="mix-sub">
              <span>Stock value</span>
              <span>{formatINR(t.value)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
