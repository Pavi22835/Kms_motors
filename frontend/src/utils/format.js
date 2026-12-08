import { SEED_VEHICLES } from '../data/seedData';

export const formatINR = (amount) =>
  '₹' + Math.round(Number(amount || 0)).toLocaleString('en-IN');

export function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in restricted environments
  }
}

const IMAGE_BY_TYPE = {
  Electric: '/images/Modern White Electric Scooter.png',
  Petrol: '/images/Apex160.png',
  Commercial: '/images/cargo-ev.jpg',
};

const LEGACY_IMAGES = new Set([
  '/images/ev-spero.jpg',
  '/images/ev-compact.jpg',
  '/images/petrol-commuter.jpg',
  '/images/petrol-sport.jpg',
]);

const SEED_BY_NAME = Object.fromEntries(
  SEED_VEHICLES.map((item) => [item.name.toLowerCase(), item])
);

export function normalizeVehicles(list) {
  if (!Array.isArray(list) || list.length === 0) return SEED_VEHICLES;
  return list.map((item, idx) => {
    const match = SEED_BY_NAME[(item.name || '').toLowerCase()];
    return {
      id: item.id || match?.id || `veh-${idx}-${Date.now()}`,
      sku: item.sku || match?.sku || `DMS-MDL-${100 + idx}`,
      brand: item.brand || match?.brand || 'DMS AUTOS',
      name: item.name || 'Unnamed Model',
      type: item.type || 'Electric',
      price: Number(item.price || 0),
      detail: item.detail || match?.detail || 'Sample showroom specification',
      specPower: item.specPower || match?.specPower || `${item.type || 'Standard'} Powertrain`,
      specChargeOrFuel:
        item.specChargeOrFuel ||
        match?.specChargeOrFuel ||
        (item.type === 'Petrol' ? 'Standard fuel tank' : 'Home charger included'),
      specBrakes: item.specBrakes || match?.specBrakes || 'Disc / Drum',
      specWarranty: item.specWarranty || match?.specWarranty || 'Dealer warranty (Demo)',
      colours: item.colours || match?.colours || ['Standard'],
      image:
        (item.image && !LEGACY_IMAGES.has(item.image) ? item.image : null) ||
        match?.image ||
        IMAGE_BY_TYPE[item.type] ||
        '/images/Modern White Electric Scooter.png',
    };
  });
}

export function computeInvoiceTotals(inv) {
  const qty = Number(inv.qty || 1);
  const taxable = Number(inv.baseAmount || 0) * qty;
  const taxRate = Number(inv.taxRate ?? 18);
  const cgst = (taxable * (taxRate / 2)) / 100;
  const sgst = (taxable * (taxRate / 2)) / 100;
  const accessories = Number(inv.accessories || 0);
  const rtoHandling = Number(inv.rtoHandling || 0);
  const grandTotal = Math.round(taxable + cgst + sgst + accessories + rtoHandling);
  const paid = Number(inv.paidAmount || 0);
  const balance = Math.max(grandTotal - paid, 0);
  return { taxable, cgst, sgst, taxRate, accessories, rtoHandling, grandTotal, paid, balance };
}

export function amountInWordsINR(num) {
  const n = Math.round(Number(num || 0));
  if (n === 0) return 'Zero Rupees Only';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const twoDigits = (x) => (x < 20 ? ones[x] : `${tens[Math.floor(x / 10)]}${x % 10 ? ' ' + ones[x % 10] : ''}`);
  const threeDigits = (x) => {
    const h = Math.floor(x / 100);
    const rem = x % 100;
    return `${h ? ones[h] + ' Hundred' + (rem ? ' ' : '') : ''}${rem ? twoDigits(rem) : ''}`;
  };
  let rest = n;
  const crore = Math.floor(rest / 10000000); rest %= 10000000;
  const lakh = Math.floor(rest / 100000); rest %= 100000;
  const thousand = Math.floor(rest / 1000); rest %= 1000;
  const parts = [];
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rest) parts.push(threeDigits(rest));
  return `${parts.join(' ')} Rupees Only`;
}

export function getTone(status) {
  switch (status) {
    case 'Available':
    case 'Delivered':
    case 'Paid':
    case 'Completed':
    case 'Confirmed':
    case 'Approved':
    case 'Converted':
    case 'Received':
      return 'success';
    case 'Reserved':
    case 'Partial':
    case 'Pending':
    case 'In Transit':
    case 'Finance / RTO':
    case 'PDI Ready':
    case 'Test Ride':
    case 'Quoted':
    case 'Sent':
    case 'Contacted':
      return 'warning';
    case 'New':
    case 'Booked':
      return 'info';
    case 'Sold':
    case 'Closed':
    case 'Cancelled':
      return 'danger';
    default:
      return 'neutral';
  }
}
