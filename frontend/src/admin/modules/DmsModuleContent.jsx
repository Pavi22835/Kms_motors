import React from 'react';
import { CustomersView, LeadsView, QuotationsView, TestDrivesView } from './CrmViews';
import { DashboardView, ReportsView } from './OverviewViews';
import { CatalogueView, InventoryView, PurchasesView } from './StockViews';
import {
  InvoicesView,
  PaymentsView,
  SalesView,
  SettingsView,
} from './BillingViews';

export function DmsModuleContent({
  tab,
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
  actions,
  onNavigate,
}) {
  if (tab === 'Dashboard') {
    return (
      <DashboardView
        vehicles={vehicles}
        inventory={inventory}
        leads={leads}
        sales={sales}
        invoices={invoices}
        testDrives={testDrives}
        onNavigate={onNavigate}
      />
    );
  }

  if (tab === 'Leads') {
    return (
      <LeadsView
        leads={leads}
        vehicles={vehicles}
        onAddLead={actions.addLead}
        onUpdateLead={actions.updateLead}
        onDeleteLead={actions.deleteLead}
        onCreateQuoteFromLead={actions.createQuoteFromLead}
      />
    );
  }

  if (tab === 'Customers') {
    return (
      <CustomersView
        customers={customers}
        sales={sales}
        invoices={invoices}
        onAddCustomer={actions.addCustomer}
      />
    );
  }

  if (tab === 'Vehicle Catalogue') {
    return (
      <CatalogueView
        vehicles={vehicles}
        inventory={inventory}
        onSaveVehicle={actions.saveVehicle}
        onDeleteVehicle={actions.deleteVehicle}
      />
    );
  }

  if (tab === 'Inventory') {
    return (
      <InventoryView
        inventory={inventory}
        vehicles={vehicles}
        onSaveUnit={actions.saveInventoryUnit}
        onDeleteUnit={actions.deleteInventoryUnit}
      />
    );
  }

  if (tab === 'Purchases') {
    return (
      <PurchasesView
        purchases={purchases}
        suppliers={suppliers}
        vehicles={vehicles}
        onAddPurchase={actions.addPurchase}
        onMarkPurchaseReceived={actions.markPurchaseReceived}
        onAddSupplier={actions.addSupplier}
      />
    );
  }

  if (tab === 'Test Drives') {
    return (
      <TestDrivesView
        testDrives={testDrives}
        vehicles={vehicles}
        onAddTestDrive={actions.addTestDrive}
        onUpdateStatus={actions.updateTestDriveStatus}
      />
    );
  }

  if (tab === 'Quotations') {
    return (
      <QuotationsView
        quotations={quotations}
        vehicles={vehicles}
        settings={settings}
        onAddQuotation={actions.addQuotation}
        onConvertQuotationToSale={actions.convertQuotationToSale}
      />
    );
  }

  if (tab === 'Sales') {
    return (
      <SalesView
        sales={sales}
        vehicles={vehicles}
        inventory={inventory}
        onAddSale={actions.addSale}
        onUpdateSaleStage={actions.updateSaleStage}
        onOpenInvoiceForSale={() => onNavigate('Invoices')}
      />
    );
  }

  if (tab === 'Invoices') {
    return (
      <InvoicesView
        invoices={invoices}
        vehicles={vehicles}
        settings={settings}
        onAddInvoice={actions.addInvoice}
      />
    );
  }

  if (tab === 'Payments') {
    return (
      <PaymentsView
        payments={payments}
        invoices={invoices}
        onRecordPayment={actions.recordPayment}
      />
    );
  }

  if (tab === 'Reports') {
    return (
      <ReportsView
        vehicles={vehicles}
        inventory={inventory}
        leads={leads}
        sales={sales}
        invoices={invoices}
        payments={payments}
      />
    );
  }

  if (tab === 'Settings') {
    return (
      <SettingsView
        settings={settings}
        onSaveSettings={actions.saveSettings}
        onResetDemo={actions.resetDemo}
      />
    );
  }

  return null;
}
