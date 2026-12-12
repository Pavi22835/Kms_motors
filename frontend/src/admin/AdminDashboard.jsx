import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { DmsSidebar } from './chrome/DmsSidebar';
import { DmsTopbar } from './chrome/DmsTopbar';
import { DmsModuleContent } from './modules/DmsModuleContent';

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
      <DmsSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        tab={tab}
        settings={settings}
        onSelectTab={selectTab}
        onExitAdmin={onExitAdmin}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="dms-main-wrap">
        <DmsTopbar
          tab={tab}
          settings={settings}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((current) => !current)}
          onOpenMobile={() => setMobileOpen(true)}
          onExitAdmin={onExitAdmin}
        />

        <main className="dms-content">
          <div className="demo-data-notice" role="note" style={{ fontSize: 12, padding: '6px 12px' }}>
            <Info size={14} aria-hidden="true" />
            <span>Sample records — saved locally in this browser.</span>
          </div>

          <DmsModuleContent
            tab={tab}
            vehicles={vehicles}
            inventory={inventory}
            leads={leads}
            customers={customers}
            suppliers={suppliers}
            purchases={purchases}
            testDrives={testDrives}
            quotations={quotations}
            sales={sales}
            invoices={invoices}
            payments={payments}
            settings={settings}
            actions={actions}
            onNavigate={selectTab}
          />
        </main>
      </div>
    </div>
  );
}
