import React from 'react';
import { ArrowLeft, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';

export function DmsTopbar({
  tab,
  settings,
  collapsed,
  onToggleCollapse,
  onOpenMobile,
  onExitAdmin,
}) {
  return (
    <header className="dms-topbar no-print">
      <div className="dms-topbar-left">
        <button
          type="button"
          className="icon-btn menu-toggle"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
        >
          <Menu size={17} />
        </button>
        <button
          type="button"
          className="icon-btn collapse-toggle"
          onClick={onToggleCollapse}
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
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExitAdmin}>
          <ArrowLeft size={14} /> Public Website
        </button>
      </div>
    </header>
  );
}
