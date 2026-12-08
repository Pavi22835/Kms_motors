import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bike,
  CalendarDays,
  CreditCard,
  FileSpreadsheet,
  Info,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  Settings,
  ShoppingBag,
  Truck,
  UserCheck,
  Users,
  Warehouse,
  X,
} from 'lucide-react';
import { MODULE_GROUPS } from '../data/seedData';
import { CustomersView, LeadsView, QuotationsView, TestDrivesView } from './dms/CrmViews';
import { DashboardView, ReportsView } from './dms/OverviewViews';
import { CatalogueView, InventoryView, PurchasesView } from './dms/StockViews';
import {
  InvoicesView,
  PaymentsView,
  SalesView,
  SettingsView,
} from './dms/BillingViews';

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
  Settings: Settings,
};

export function AdminDashboard({
  tab,
  setTab,
  vehicles,
  inventory,
  leads,
  customers,
  suppliers,
  purchases,
  testDrives,
  quotations,
  sales,
  invoices,
  payments,
  settings,
  onExitAdmin,
  actions,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const selectTab = (moduleName) => {
    setTab(moduleName);
    setMobileOpen(false);
  };

  return (
    <div className={collapsed ? 'dms-shell collapsed' : 'dms-shell'}>
      {mobileOpen && (
        <div
          className="sidebar-backdrop no-print"
          onClick={() => setMobileOpen(false)}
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
            onClick={() => selectTab('Dashboard')}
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
            onClick={() => setMobileOpen(false)}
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
                    onClick={() => selectTab(moduleName)}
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

      <div className="dms-main-wrap">
        <header className="dms-topbar no-print">
          <div className="dms-topbar-left">
            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={17} />
            </button>
            <button
              type="button"
              className="icon-btn collapse-toggle"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            </button>
            <div>
              <div className="dms-breadcrumb">{settings.businessName} / {tab}</div>
              <h1 className="dms-page-title">{tab}</h1>
            </div>
          </div>

          <div className="dms-topbar-actions">
            <span className="topbar-meta">{settings.address.split(',')[0]} Showroom</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onExitAdmin}
            >
              <ArrowLeft size={14} /> Public Website
            </button>
          </div>
        </header>

        <main className="dms-content">
          <div className="demo-data-notice" role="note" style={{ fontSize: 12, padding: '6px 12px' }}>
            <Info size={14} aria-hidden="true" />
            <span>Sample records — saved locally in this browser.</span>
          </div>

          {tab === 'Dashboard' && (
            <DashboardView
              vehicles={vehicles}
              inventory={inventory}
              leads={leads}
              sales={sales}
              invoices={invoices}
              testDrives={testDrives}
              onNavigate={selectTab}
            />
          )}

          {tab === 'Leads' && (
            <LeadsView
              leads={leads}
              vehicles={vehicles}
              onAddLead={actions.addLead}
              onUpdateLead={actions.updateLead}
              onDeleteLead={actions.deleteLead}
              onCreateQuoteFromLead={actions.createQuoteFromLead}
            />
          )}

          {tab === 'Customers' && (
            <CustomersView
              customers={customers}
              sales={sales}
              invoices={invoices}
              onAddCustomer={actions.addCustomer}
            />
          )}

          {tab === 'Vehicle Catalogue' && (
            <CatalogueView
              vehicles={vehicles}
              inventory={inventory}
              onSaveVehicle={actions.saveVehicle}
              onDeleteVehicle={actions.deleteVehicle}
            />
          )}

          {tab === 'Inventory' && (
            <InventoryView
              inventory={inventory}
              vehicles={vehicles}
              onSaveUnit={actions.saveInventoryUnit}
              onDeleteUnit={actions.deleteInventoryUnit}
            />
          )}

          {tab === 'Purchases' && (
            <PurchasesView
              purchases={purchases}
              suppliers={suppliers}
              vehicles={vehicles}
              onAddPurchase={actions.addPurchase}
              onMarkPurchaseReceived={actions.markPurchaseReceived}
              onAddSupplier={actions.addSupplier}
            />
          )}

          {tab === 'Test Drives' && (
            <TestDrivesView
              testDrives={testDrives}
              vehicles={vehicles}
              onAddTestDrive={actions.addTestDrive}
              onUpdateStatus={actions.updateTestDriveStatus}
            />
          )}

          {tab === 'Quotations' && (
            <QuotationsView
              quotations={quotations}
              vehicles={vehicles}
              settings={settings}
              onAddQuotation={actions.addQuotation}
              onConvertQuotationToSale={actions.convertQuotationToSale}
            />
          )}

          {tab === 'Sales' && (
            <SalesView
              sales={sales}
              vehicles={vehicles}
              inventory={inventory}
              onAddSale={actions.addSale}
              onUpdateSaleStage={actions.updateSaleStage}
              onOpenInvoiceForSale={() => selectTab('Invoices')}
            />
          )}

          {tab === 'Invoices' && (
            <InvoicesView
              invoices={invoices}
              vehicles={vehicles}
              settings={settings}
              onAddInvoice={actions.addInvoice}
            />
          )}

          {tab === 'Payments' && (
            <PaymentsView
              payments={payments}
              invoices={invoices}
              onRecordPayment={actions.recordPayment}
            />
          )}

          {tab === 'Reports' && (
            <ReportsView
              vehicles={vehicles}
              inventory={inventory}
              leads={leads}
              sales={sales}
              invoices={invoices}
              payments={payments}
            />
          )}

          {tab === 'Settings' && (
            <SettingsView
              settings={settings}
              onSaveSettings={actions.saveSettings}
              onResetDemo={actions.resetDemo}
            />
          )}
        </main>
      </div>
    </div>
  );
}
