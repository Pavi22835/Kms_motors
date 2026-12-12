import React, { Suspense, lazy, useCallback, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { PublicModal } from './dialogs/PublicModal';
import { PublicSite } from './storefront/PublicSite';

const AdminDashboard = lazy(() =>
  import('./admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
import {
  SEED_CUSTOMERS,
  SEED_INVENTORY,
  SEED_INVOICES,
  SEED_LEADS,
  SEED_PAYMENTS,
  SEED_PURCHASES,
  SEED_QUOTATIONS,
  SEED_SALES,
  SEED_SETTINGS,
  SEED_SUPPLIERS,
  SEED_TEST_DRIVES,
  SEED_VEHICLES,
} from './data/seedData';
import {
  computeInvoiceTotals,
  loadStorage,
  normalizeVehicles,
  saveStorage,
} from './utils/format';

const storageKeys = [
  'kms-vehicles',
  'kms-inventory',
  'kms-leads',
  'kms-customers',
  'kms-suppliers',
  'kms-purchases',
  'kms-testdrives',
  'kms-quotations',
  'kms-sales',
  'kms-invoices',
  'kms-payments',
  'kms-settings',
];

function rebrandStoredData(value) {
  if (Array.isArray(value)) return value.map(rebrandStoredData);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => {
        if (
          typeof item === 'string' &&
          ['address', 'city'].includes(key) &&
          /Karamadai|Coimbatore/i.test(item)
        ) {
          return [key, ''];
        }
        return [key, rebrandStoredData(item)];
      })
    );
  }
  if (typeof value !== 'string') return value;
  return value
    .replace(/\bKMS Motors\b/gi, 'DMS AUTOS')
    .replace(/\bKMS Multi-Brand\b/gi, 'DMS AUTOS')
    .replace(/\b(?:KMS Fleet|DMS AUTOS Fleet)\b/gi, 'Commercial EV Demo')
    .replace(/\bCoimbatore EV Mobility Dist\./gi, 'EV Mobility Distributor')
    .replace(/\bKMS-/gi, 'DMS-')
    .replace(/\bKMSM(?=[A-Z0-9-])/gi, 'DMSA');
}

function migrateStoredBranding() {
  storageKeys.forEach((key) => {
    const stored = loadStorage(key, null);
    if (stored === null) return;

    let migrated = rebrandStoredData(stored);
    if (key === 'kms-settings') {
      const migratedSettings =
        migrated && typeof migrated === 'object' && !Array.isArray(migrated)
          ? migrated
          : {};
      const oldPhone = String(stored.phone || '').replace(/\D/g, '');
      const oldAddress = /Karamadai|Coimbatore/i.test(stored.address || '');
      const oldTagline = stored.tagline === 'Multi-Brand Two-Wheeler Dealership';

      Object.assign(migratedSettings, {
        ...SEED_SETTINGS,
        ...migratedSettings,
        businessName:
          stored.businessName === 'KMS Motors'
            ? SEED_SETTINGS.businessName
            : migratedSettings.businessName,
        tagline: oldTagline ? SEED_SETTINGS.tagline : migratedSettings.tagline,
        address: oldAddress ? SEED_SETTINGS.address : migratedSettings.address,
        phone:
          oldPhone === '9655544100' || oldPhone === '919655544100'
            ? SEED_SETTINGS.phone
            : migratedSettings.phone,
        secondaryPhone: migratedSettings.secondaryPhone || SEED_SETTINGS.secondaryPhone,
        email: /^sales@kmsmotors-demo\.in$/i.test(stored.email || '')
          ? SEED_SETTINGS.email
          : migratedSettings.email,
        gstin: /\(Sample\)/i.test(stored.gstin || '')
          ? SEED_SETTINGS.gstin
          : migratedSettings.gstin,
      });
      migrated = migratedSettings;
    }

    if (JSON.stringify(stored) !== JSON.stringify(migrated)) {
      saveStorage(key, migrated);
    }
  });
}

export default function App() {
  const [admin, setAdmin] = useState(false);
  const [page, setPage] = useState('Home');
  const [tab, setTab] = useState('Dashboard');
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [compare, setCompare] = useState([]);
  const [publicModal, setPublicModal] = useState(null);
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const [vehicles, setVehicles] = useState(() => {
    migrateStoredBranding();
    return normalizeVehicles(loadStorage('kms-vehicles', SEED_VEHICLES));
  });
  const [inventory, setInventory] = useState(() =>
    loadStorage('kms-inventory', SEED_INVENTORY)
  );
  const [leads, setLeads] = useState(() => loadStorage('kms-leads', SEED_LEADS));
  const [customers, setCustomers] = useState(() =>
    loadStorage('kms-customers', SEED_CUSTOMERS)
  );
  const [suppliers, setSuppliers] = useState(() =>
    loadStorage('kms-suppliers', SEED_SUPPLIERS)
  );
  const [purchases, setPurchases] = useState(() =>
    loadStorage('kms-purchases', SEED_PURCHASES)
  );
  const [testDrives, setTestDrives] = useState(() =>
    loadStorage('kms-testdrives', SEED_TEST_DRIVES)
  );
  const [quotations, setQuotations] = useState(() =>
    loadStorage('kms-quotations', SEED_QUOTATIONS)
  );
  const [sales, setSales] = useState(() => loadStorage('kms-sales', SEED_SALES));
  const [invoices, setInvoices] = useState(() =>
    loadStorage('kms-invoices', SEED_INVOICES)
  );
  const [payments, setPayments] = useState(() =>
    loadStorage('kms-payments', SEED_PAYMENTS)
  );
  const [settings, setSettings] = useState(() =>
    loadStorage('kms-settings', SEED_SETTINGS)
  );

  const persist = (setter, key) => (updater) => {
    setter((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveStorage(key, next);
      return next;
    });
  };

  const setV = persist(setVehicles, 'kms-vehicles');
  const setInv = persist(setInventory, 'kms-inventory');
  const setL = persist(setLeads, 'kms-leads');
  const setC = persist(setCustomers, 'kms-customers');
  const setSup = persist(setSuppliers, 'kms-suppliers');
  const setPO = persist(setPurchases, 'kms-purchases');
  const setTD = persist(setTestDrives, 'kms-testdrives');
  const setQT = persist(setQuotations, 'kms-quotations');
  const setS = persist(setSales, 'kms-sales');
  const setInvs = persist(setInvoices, 'kms-invoices');
  const setPay = persist(setPayments, 'kms-payments');
  const setCfg = persist(setSettings, 'kms-settings');

  const handlePublicSubmit = (payload) => {
    const today = new Date().toISOString().slice(0, 10);
    if (payload.kind === 'Test Drives') {
      setTD((prev) => [
        {
          id: `TD-${Math.floor(400 + Math.random() * 500)}`,
          date: payload.date || today,
          time: payload.time || '11:00 AM',
          customer: payload.name,
          phone: payload.phone,
          model: payload.model,
          advisor: 'Dinesh K',
          status: 'Pending',
        },
        ...prev,
      ]);
      setL((prev) => [
        {
          id: `LD-${Math.floor(200 + Math.random() * 700)}`,
          name: payload.name,
          phone: payload.phone,
          model: payload.model,
          source: 'Website',
          stage: 'Test Ride',
          followUpDate: payload.date || today,
          notes: payload.notes || 'Requested test ride via website',
        },
        ...prev,
      ]);
    } else {
      setL((prev) => [
        {
          id: `LD-${Math.floor(200 + Math.random() * 700)}`,
          name: payload.name,
          phone: payload.phone,
          model: payload.model,
          source: 'Website',
          stage: 'New',
          followUpDate: today,
          notes: payload.notes || 'Website vehicle enquiry',
        },
        ...prev,
      ]);
    }
    setPublicModal(null);
  };

  const actions = {
    addLead: (lead) => setL((prev) => [lead, ...prev]),
    updateLead: (id, patch) =>
      setL((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l))),
    deleteLead: (id) => setL((prev) => prev.filter((l) => l.id !== id)),
    createQuoteFromLead: (lead) => {
      const modelObj = vehicles.find((v) => v.name === lead.model);
      const next = {
        id: `${settings.quotationPrefix}-${Math.floor(100 + Math.random() * 899)}`,
        date: new Date().toISOString().slice(0, 10),
        validUntil: '2026-12-10',
        customerName: lead.name,
        phone: lead.phone,
        address: '',
        model: lead.model,
        colour: modelObj?.colours?.[0] || 'Standard',
        qty: 1,
        exShowroom: modelObj?.price || 65000,
        rtoInsurance: 6500,
        accessories: 2000,
        discount: 0,
        status: 'Sent',
      };
      setQT((prev) => [next, ...prev]);
      setL((prev) =>
        prev.map((l) => (l.id === lead.id ? { ...l, stage: 'Quoted' } : l))
      );
      setTab('Quotations');
    },
    addCustomer: (customer) => setC((prev) => [customer, ...prev]),
    saveVehicle: (item, isEdit) =>
      setV((prev) =>
        isEdit ? prev.map((v) => (v.id === item.id ? item : v)) : [...prev, item]
      ),
    deleteVehicle: (id) => setV((prev) => prev.filter((v) => v.id !== id)),
    saveInventoryUnit: (unit, isEdit) =>
      setInv((prev) =>
        isEdit ? prev.map((u) => (u.id === unit.id ? unit : u)) : [unit, ...prev]
      ),
    deleteInventoryUnit: (id) => setInv((prev) => prev.filter((u) => u.id !== id)),
    addPurchase: (po) => setPO((prev) => [po, ...prev]),
    markPurchaseReceived: (poId) => {
      const target = purchases.find((p) => p.id === poId);
      setPO((prev) =>
        prev.map((p) => (p.id === poId ? { ...p, status: 'Received' } : p))
      );
      if (target) {
        const modelObj = vehicles.find((v) => v.name === target.model);
        const createdUnits = Array.from({ length: target.qty }, (_, idx) => ({
          id: `inv-${Date.now()}-${idx}`,
          brand: target.brand,
          model: target.model,
          colour: modelObj?.colours?.[0] || 'Standard',
          chassisNo: `DMSA${Date.now().toString().slice(-6)}${idx + 1}`,
          engineNo: `MTR${Math.floor(10000 + Math.random() * 89999)}`,
          location: `Yard R-${idx + 1}`,
          availability: 'Available',
          price: modelObj?.price || 65000,
        }));
        setInv((prev) => [...createdUnits, ...prev]);
      }
    },
    addSupplier: (sup) => setSup((prev) => [sup, ...prev]),
    addTestDrive: (td) => setTD((prev) => [td, ...prev]),
    updateTestDriveStatus: (id, status) =>
      setTD((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t))),
    addQuotation: (qt) => setQT((prev) => [qt, ...prev]),
    convertQuotationToSale: (qt) => {
      const availUnit = inventory.find(
        (u) => u.model === qt.model && u.availability === 'Available'
      );
      const nextSale = {
        id: `SAL-${Math.floor(1100 + Math.random() * 800)}`,
        date: new Date().toISOString().slice(0, 10),
        customer: qt.customerName,
        phone: qt.phone,
        model: qt.model,
        colour: qt.colour,
        chassisNo: availUnit?.chassisNo || `DMSA-${Date.now().toString().slice(-6)}`,
        amount: qt.exShowroom * qt.qty,
        stage: 'Booked',
        advisor: 'Dinesh K',
      };
      setS((prev) => [nextSale, ...prev]);
      setQT((prev) =>
        prev.map((q) => (q.id === qt.id ? { ...q, status: 'Approved' } : q))
      );
      setTab('Sales');
    },
    addSale: (sale) => setS((prev) => [sale, ...prev]),
    updateSaleStage: (id, stage) =>
      setS((prev) => prev.map((s) => (s.id === id ? { ...s, stage } : s))),
    addInvoice: (inv) => setInvs((prev) => [inv, ...prev]),
    recordPayment: (pay) => {
      setPay((prev) => [pay, ...prev]);
      setInvs((prev) =>
        prev.map((inv) => {
          if (inv.id !== pay.invoiceId) return inv;
          const nextPaid = Number(inv.paidAmount || 0) + Number(pay.amount || 0);
          const { grandTotal } = computeInvoiceTotals({ ...inv, paidAmount: nextPaid });
          return {
            ...inv,
            paidAmount: nextPaid,
            status: nextPaid >= grandTotal ? 'Paid' : 'Partial',
          };
        })
      );
    },
    saveSettings: (nextCfg) => setCfg(nextCfg),
    resetDemo: () => {
      setV(SEED_VEHICLES);
      setInv(SEED_INVENTORY);
      setL(SEED_LEADS);
      setC(SEED_CUSTOMERS);
      setSup(SEED_SUPPLIERS);
      setPO(SEED_PURCHASES);
      setTD(SEED_TEST_DRIVES);
      setQT(SEED_QUOTATIONS);
      setS(SEED_SALES);
      setInvs(SEED_INVOICES);
      setPay(SEED_PAYMENTS);
      setCfg(SEED_SETTINGS);
    },
  };

  return (
    <>
      {admin ? (
        <Suspense
          fallback={
            <div style={{ padding: 32, textAlign: 'center', color: 'var(--muted)' }}>
              Loading DMS Dashboard…
            </div>
          }
        >
          <AdminDashboard
            tab={tab}
            setTab={setTab}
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
            onExitAdmin={() => setAdmin(false)}
            actions={actions}
            onNotify={notify}
          />
        </Suspense>
      ) : (
        <PublicSite
          page={page}
          setPage={(nextPage) => {
            setPage(nextPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenAdmin={() => setAdmin(true)}
          vehicles={vehicles}
          settings={settings}
          filter={filter}
          setFilter={setFilter}
          query={query}
          setQuery={setQuery}
          compare={compare}
          setCompare={setCompare}
          onOpenPublicModal={(kind, model) => setPublicModal({ kind, model })}
          onQuickEnquiry={handlePublicSubmit}
        />
      )}

      <PublicModal
        modal={publicModal}
        vehicles={vehicles}
        settings={settings}
        onClose={() => setPublicModal(null)}
        onSubmit={(payload) => {
          handlePublicSubmit(payload);
          notify(
            payload.kind === 'Test Drives'
              ? `Test ride request received for ${payload.model}.`
              : `Enquiry submitted for ${payload.model || 'DMS AUTOS'}.`,
            'success'
          );
        }}
      />

      {toasts.length > 0 && (
        <div className="toast-viewport no-print" role="region" aria-label="Notifications">
          {toasts.map((t) => {
            const Icon = t.type === 'error' ? AlertCircle : t.type === 'info' ? Info : CheckCircle2;
            return (
              <div key={t.id} className={`toast-item toast-${t.type}`} role="status">
                <Icon size={17} className="toast-icon" />
                <span className="toast-message">{t.message}</span>
                <button
                  type="button"
                  className="toast-close"
                  onClick={() => dismissToast(t.id)}
                  aria-label="Dismiss notification"
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
