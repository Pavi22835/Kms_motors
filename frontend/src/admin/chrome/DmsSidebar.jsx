import React from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bike,
  CalendarDays,
  CreditCard,
  FileSpreadsheet,
  LayoutDashboard,
  Receipt,
  Settings,
  ShoppingBag,
  Truck,
  UserCheck,
  Users,
  Warehouse,
  X,
} from 'lucide-react';
import { MODULE_GROUPS } from '../../data/seedData';

const MODULE_ICONS = {
  Dashboard: LayoutDashboard,
  Reports: BarChart3,
  Leads: Users,
  Customers: UserCheck,
  'Test Drives': CalendarDays,
  Quotations: FileSpreadsheet,
  'Vehicle Catalogue': Bike,
  Inventory: Warehouse,
  Purchases: Truck,
  Sales: ShoppingBag,
  Invoices: Receipt,
  Payments: CreditCard,
  Settings,
};

export function DmsSidebar({
  collapsed,
  mobileOpen,
  tab,
  settings,
  onSelectTab,
  onExitAdmin,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop no-print"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`dms-sidebar no-print ${collapsed ? 'collapsed' : ''} ${
          mobileOpen ? 'open' : ''
        }`}
      >
        <div className="dms-brand">
          <button
            type="button"
            className="dms-logo-plate"
            onClick={() => onSelectTab('Dashboard')}
            title="DMS AUTOS Dashboard"
          >
            <img
              src="/images/dms-autos-emblem.png"
              alt={settings.businessName || 'DMS AUTOS'}
              className="dms-logo-emblem"
            />
            {!collapsed && (
              <div className="dms-brand-copy">
                <span className="dms-brand-title">{settings.businessName || 'DMS AUTOS'}</span>
                <span className="dms-brand-sub">Dealer Management System</span>
              </div>
            )}
          </button>

          <button
            type="button"
            className="icon-btn sidebar-close"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="dms-nav" aria-label="DMS Navigation">
          {MODULE_GROUPS.map((group) => (
            <div className="nav-group" key={group.label}>
              {!collapsed && <div className="nav-group-label">{group.label}</div>}
              {group.items.map((moduleName) => {
                const Icon = MODULE_ICONS[moduleName] || LayoutDashboard;
                return (
                  <button
                    key={moduleName}
                    type="button"
                    title={collapsed ? moduleName : undefined}
                    className={tab === moduleName ? 'dms-nav-item active' : 'dms-nav-item'}
                    onClick={() => onSelectTab(moduleName)}
                  >
                    <Icon size={17} className="dms-nav-icon" />
                    {!collapsed && <span className="dms-nav-text">{moduleName}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="dms-sidebar-foot">
          <button
            type="button"
            className="dms-foot-btn"
            onClick={onExitAdmin}
            title={collapsed ? 'View Customer Website' : undefined}
          >
            <ArrowLeft size={16} />
            {!collapsed && <span>Customer Website</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
