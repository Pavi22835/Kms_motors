export const MODULE_GROUPS = [
  {
    label: 'Overview',
    items: ['Dashboard', 'Reports'],
  },
  {
    label: 'Sales & CRM',
    items: ['Leads', 'Customers', 'Test Drives', 'Quotations'],
  },
  {
    label: 'Showroom & Stock',
    items: ['Vehicle Catalogue', 'Inventory', 'Purchases'],
  },
  {
    label: 'Billing & Accounts',
    items: ['Sales', 'Invoices', 'Payments'],
  },
  {
    label: 'System',
    items: ['Settings'],
  },
];

export const VEHICLE_CATEGORIES = ['Electric', 'Petrol', 'Commercial'];

export const LEAD_STAGES = [
  'New',
  'Contacted',
  'Test Ride',
  'Quoted',
  'Converted',
  'Closed',
];

export const SEED_SETTINGS = {
  businessName: 'KMS Motors',
  tagline: 'Multi-Brand Two-Wheeler Dealership',
  address: 'No. 17, Mettupalayam Road, Karamadai, Coimbatore – 641104',
  phone: '+91 96555 44100',
  email: 'sales@kmsmotors-demo.in',
  gstin: '33AAACK1234F1Z5 (Sample)',
  invoicePrefix: 'INV-2026',
  quotationPrefix: 'QT-2026',
  gstRate: 18,
  terms:
    '1. Illustrative demonstration document only. 2. Delivery subject to RTO registration & full payment realization. 3. Standard manufacturer & dealer terms apply.',
};

export const SEED_VEHICLES = [
  {
    id: 'veh-ms-shero',
    sku: 'KMS-EV-101',
    brand: 'Shero Mobility',
    name: 'MS SHERO',
    type: 'Electric',
    price: 65000,
    detail: '70 km indicative city range with removable battery option',
    specPower: '1.8 kW Hub Motor (Sample)',
    specChargeOrFuel: '4.5 hrs home charge',
    specBrakes: 'Front Disc / Rear Drum',
    specWarranty: '3 yr battery plan (Demo)',
    colours: ['Matte Midnight Blue', 'Pearl White'],
    image: '/images/ev-spero.jpg',
  },
  {
    id: 'veh-jozhi',
    sku: 'KMS-EV-102',
    brand: 'Jozhi EV',
    name: 'JOZHI',
    type: 'Electric',
    price: 38000,
    detail: '50 km indicative range lightweight commuter scooter',
    specPower: '1.2 kW Hub Motor (Sample)',
    specChargeOrFuel: '4 hrs portable charger',
    specBrakes: 'Combi Drum Brakes',
    specWarranty: '2 yr battery plan (Demo)',
    colours: ['Glacier White', 'Slate Grey'],
    image: '/images/ev-compact.jpg',
  },
  {
    id: 'veh-city-commuter',
    sku: 'KMS-PT-201',
    brand: 'Hero Commuter',
    name: 'City Commuter',
    type: 'Petrol',
    price: 78000,
    detail: '110cc class daily commuter tuned for highway & rural mileage',
    specPower: '109cc Air-Cooled (Sample)',
    specChargeOrFuel: '9.8 L tank · Kick & Self',
    specBrakes: 'Integrated Drum / Alloy',
    specWarranty: '5 yr standard plan (Demo)',
    colours: ['Black Silver', 'Cobalt Blue'],
    image: '/images/petrol-commuter.jpg',
  },
  {
    id: 'veh-urban-glide',
    sku: 'KMS-PT-202',
    brand: 'Urban Motors',
    name: 'Urban Glide 125',
    type: 'Petrol',
    price: 84500,
    detail: '125cc family scooter with under-seat storage and rear rack',
    specPower: '124cc FI Engine (Sample)',
    specChargeOrFuel: '5.3 L tank · Automatic CVT',
    specBrakes: 'Front Disc / CBS',
    specWarranty: '3 yr standard plan (Demo)',
    colours: ['Champagne Silver', 'Graphite'],
    image: '/images/petrol-scooter.jpg',
  },
  {
    id: 'veh-apex-160',
    sku: 'KMS-PT-203',
    brand: 'Apex Moto',
    name: 'Apex 160 Street',
    type: 'Petrol',
    price: 118000,
    detail: '160cc street commuter with perimeter frame & digital cluster',
    specPower: '160cc Oil-Cooled (Sample)',
    specChargeOrFuel: '12 L tank · 5-speed',
    specBrakes: 'Dual Disc ABS',
    specWarranty: '5 yr standard plan (Demo)',
    colours: ['Pearl White & Black', 'Crimson Red'],
    image: '/images/petrol-sport.jpg',
  },
  {
    id: 'veh-cargo-ev',
    sku: 'KMS-CM-301',
    brand: 'KMS Fleet',
    name: 'Cargo EV',
    type: 'Commercial',
    price: 95000,
    detail: 'Heavy-duty steel utility frame built for last-mile delivery',
    specPower: '2.2 kW High-Torque (Sample)',
    specChargeOrFuel: 'Swappable dual pack',
    specBrakes: 'Hydraulic Dual Disc',
    specWarranty: '3 yr fleet plan (Demo)',
    colours: ['Industrial Slate', 'Signal Red'],
    image: '/images/cargo-ev.jpg',
  },
];

export const SEED_INVENTORY = [
  { id: 'inv-101', brand: 'Shero Mobility', model: 'MS SHERO', colour: 'Matte Midnight Blue', chassisNo: 'KMSMEV26A01104', engineNo: 'HUB1800-4410', location: 'Bay A-01', availability: 'Available', price: 65000 },
  { id: 'inv-102', brand: 'Shero Mobility', model: 'MS SHERO', colour: 'Pearl White', chassisNo: 'KMSMEV26A01105', engineNo: 'HUB1800-4411', location: 'Bay A-02', availability: 'Available', price: 65000 },
  { id: 'inv-103', brand: 'Shero Mobility', model: 'MS SHERO', colour: 'Matte Midnight Blue', chassisNo: 'KMSMEV26A01106', engineNo: 'HUB1800-4412', location: 'Bay A-03', availability: 'Reserved', price: 65000 },
  { id: 'inv-104', brand: 'Jozhi EV', model: 'JOZHI', colour: 'Glacier White', chassisNo: 'KMSMEV26B02210', engineNo: 'HUB1200-8821', location: 'Bay B-01', availability: 'Available', price: 38000 },
  { id: 'inv-105', brand: 'Jozhi EV', model: 'JOZHI', colour: 'Slate Grey', chassisNo: 'KMSMEV26B02211', engineNo: 'HUB1200-8822', location: 'Bay B-02', availability: 'Available', price: 38000 },
  { id: 'inv-106', brand: 'Jozhi EV', model: 'JOZHI', colour: 'Glacier White', chassisNo: 'KMSMEV26B02212', engineNo: 'HUB1200-8823', location: 'Bay B-03', availability: 'Available', price: 38000 },
  { id: 'inv-107', brand: 'Hero Commuter', model: 'City Commuter', colour: 'Black Silver', chassisNo: 'KMSMPT26C03301', engineNo: 'PT109E-7710', location: 'Bay C-01', availability: 'Available', price: 78000 },
  { id: 'inv-108', brand: 'Hero Commuter', model: 'City Commuter', colour: 'Cobalt Blue', chassisNo: 'KMSMPT26C03302', engineNo: 'PT109E-7711', location: 'Bay C-02', availability: 'Sold', price: 78000 },
  { id: 'inv-109', brand: 'Urban Motors', model: 'Urban Glide 125', colour: 'Champagne Silver', chassisNo: 'KMSMPT26D04401', engineNo: 'PT124E-9012', location: 'Bay C-04', availability: 'Available', price: 84500 },
  { id: 'inv-110', brand: 'Urban Motors', model: 'Urban Glide 125', colour: 'Graphite', chassisNo: 'KMSMPT26D04402', engineNo: 'PT124E-9013', location: 'Bay C-05', availability: 'Available', price: 84500 },
  { id: 'inv-111', brand: 'Apex Moto', model: 'Apex 160 Street', colour: 'Pearl White & Black', chassisNo: 'KMSMPT26E05501', engineNo: 'PT160E-3101', location: 'Bay D-01', availability: 'Available', price: 118000 },
  { id: 'inv-112', brand: 'Apex Moto', model: 'Apex 160 Street', colour: 'Crimson Red', chassisNo: 'KMSMPT26E05502', engineNo: 'PT160E-3102', location: 'Bay D-02', availability: 'Reserved', price: 118000 },
  { id: 'inv-113', brand: 'KMS Fleet', model: 'Cargo EV', colour: 'Industrial Slate', chassisNo: 'KMSMCM26F06601', engineNo: 'HUB2200-5101', location: 'Yard E-01', availability: 'Available', price: 95000 },
  { id: 'inv-114', brand: 'KMS Fleet', model: 'Cargo EV', colour: 'Signal Red', chassisNo: 'KMSMCM26F06602', engineNo: 'HUB2200-5102', location: 'Yard E-02', availability: 'In Transit', price: 95000 },
];

export const SEED_LEADS = [
  { id: 'LD-101', name: 'Aravind Krishnan', phone: '98422 11408', model: 'MS SHERO', source: 'Walk-in', stage: 'New', followUpDate: '2026-11-30', notes: 'Enquired about home charging & 24-month EMI' },
  { id: 'LD-102', name: 'Meenakshi Sundaram', phone: '97890 45210', model: 'Urban Glide 125', source: 'Website', stage: 'Contacted', followUpDate: '2026-11-30', notes: 'Requested old scooter exchange valuation' },
  { id: 'LD-103', name: 'Harishankar V', phone: '96290 33145', model: 'MS SHERO', source: 'Website', stage: 'Test Ride', followUpDate: '2026-12-01', notes: 'Saturday morning test ride booked' },
  { id: 'LD-104', name: 'Karthik Raja', phone: '99441 78320', model: 'Cargo EV', source: 'Fleet Referral', stage: 'Quoted', followUpDate: '2026-12-02', notes: '2-unit delivery fleet quote sent' },
  { id: 'LD-105', name: 'Senthil Kumar P', phone: '98430 55120', model: 'MS SHERO', source: 'Walk-in', stage: 'Converted', followUpDate: '2026-11-28', notes: 'Delivered & invoiced' },
];

export const SEED_CUSTOMERS = [
  { id: 'CUS-201', name: 'Senthil Kumar P', phone: '98430 55120', email: 'senthil.p@example.in', city: 'Karamadai', address: '42 Bharathi Nagar, Karamadai, Coimbatore – 641104', gstin: '', createdAt: '2026-10-14' },
  { id: 'CUS-202', name: 'Lakshmi Narayanan', phone: '94431 28904', email: 'lakshmi.n@example.in', city: 'Mettupalayam', address: '18 Annur Main Road, Mettupalayam – 641301', gstin: '', createdAt: '2026-11-03' },
  { id: 'CUS-203', name: 'Praveen Raj', phone: '97502 66411', email: 'praveen.raj@example.in', city: 'Coimbatore North', address: '105 Thudiyalur Cross, Coimbatore – 641034', gstin: '', createdAt: '2026-11-18' },
  { id: 'CUS-204', name: 'Karthik Raja', phone: '99441 78320', email: 'karthik.logistics@example.in', city: 'Mettupalayam', address: '8 Market Yard Road, Mettupalayam – 641301', gstin: '33AAACF4412D1Z9', createdAt: '2026-11-22' },
];

export const SEED_SUPPLIERS = [
  { id: 'SUP-01', name: 'Coimbatore EV Mobility Dist.', contact: 'Ramesh Babu', phone: '0422 245 8810', city: 'Coimbatore', brands: 'Shero Mobility, Jozhi EV', leadTime: '5–7 days' },
  { id: 'SUP-02', name: 'Kongu Two-Wheeler Wholesale', contact: 'Subramanian K', phone: '0422 254 1190', city: 'Erode', brands: 'Hero Commuter, Urban Motors, Apex Moto', leadTime: '4–6 days' },
  { id: 'SUP-03', name: 'Southern Fleet Electric Hub', contact: 'Anandhi S', phone: '98420 77312', city: 'Chennai', brands: 'KMS Fleet', leadTime: '7–10 days' },
];

export const SEED_PURCHASES = [
  { id: 'PO-2026-018', date: '2026-11-10', supplier: 'Coimbatore EV Mobility Dist.', brand: 'Shero Mobility', model: 'MS SHERO', qty: 4, unitCost: 54000, status: 'Received' },
  { id: 'PO-2026-019', date: '2026-11-15', supplier: 'Kongu Two-Wheeler Wholesale', brand: 'Urban Motors', model: 'Urban Glide 125', qty: 3, unitCost: 72000, status: 'Received' },
  { id: 'PO-2026-020', date: '2026-11-24', supplier: 'Southern Fleet Electric Hub', brand: 'KMS Fleet', model: 'Cargo EV', qty: 2, unitCost: 81000, status: 'In Transit' },
];

export const SEED_TEST_DRIVES = [
  { id: 'TD-301', date: '2026-11-29', time: '11:00 AM', customer: 'Harishankar V', phone: '96290 33145', model: 'MS SHERO', advisor: 'Dinesh K', status: 'Confirmed' },
  { id: 'TD-302', date: '2026-11-29', time: '04:30 PM', customer: 'Nithya Sri', phone: '98654 20987', model: 'JOZHI', advisor: 'Priya M', status: 'Pending' },
  { id: 'TD-303', date: '2026-11-30', time: '10:30 AM', customer: 'Manoj Kumar', phone: '96009 44120', model: 'Apex 160 Street', advisor: 'Dinesh K', status: 'Confirmed' },
  { id: 'TD-304', date: '2026-11-27', time: '03:00 PM', customer: 'Divya Bharathi', phone: '98945 62019', model: 'JOZHI', advisor: 'Priya M', status: 'Completed' },
];

export const SEED_QUOTATIONS = [
  {
    id: 'QT-2026-041',
    date: '2026-11-25',
    validUntil: '2026-12-05',
    customerName: 'Karthik Raja',
    phone: '99441 78320',
    address: '8 Market Yard Road, Mettupalayam – 641301',
    model: 'Cargo EV',
    colour: 'Industrial Slate',
    qty: 2,
    exShowroom: 95000,
    rtoInsurance: 6800,
    accessories: 2500,
    discount: 3000,
    status: 'Sent',
  },
  {
    id: 'QT-2026-042',
    date: '2026-11-27',
    validUntil: '2026-12-07',
    customerName: 'Meenakshi Sundaram',
    phone: '97890 45210',
    address: 'Karamadai Main Road, Coimbatore',
    model: 'Urban Glide 125',
    colour: 'Champagne Silver',
    qty: 1,
    exShowroom: 84500,
    rtoInsurance: 9200,
    accessories: 1800,
    discount: 1500,
    status: 'Approved',
  },
];

export const SEED_SALES = [
  { id: 'SAL-1084', date: '2026-11-12', customer: 'Senthil Kumar P', phone: '98430 55120', model: 'MS SHERO', colour: 'Matte Midnight Blue', chassisNo: 'KMSMEV26A01098', amount: 65000, stage: 'Delivered', advisor: 'Dinesh K' },
  { id: 'SAL-1085', date: '2026-11-18', customer: 'Lakshmi Narayanan', phone: '94431 28904', model: 'City Commuter', colour: 'Cobalt Blue', chassisNo: 'KMSMPT26C03302', amount: 78000, stage: 'Delivered', advisor: 'Priya M' },
  { id: 'SAL-1086', date: '2026-11-24', customer: 'Praveen Raj', phone: '97502 66411', model: 'Apex 160 Street', colour: 'Crimson Red', chassisNo: 'KMSMPT26E05502', amount: 118000, stage: 'Finance / RTO', advisor: 'Dinesh K' },
];

export const SEED_INVOICES = [
  {
    id: 'INV-2026-311',
    date: '2026-11-12',
    customerName: 'Senthil Kumar P',
    customerPhone: '98430 55120',
    customerAddress: '42 Bharathi Nagar, Karamadai, Coimbatore – 641104',
    customerGstin: '',
    brand: 'Shero Mobility',
    model: 'MS SHERO',
    colour: 'Matte Midnight Blue',
    chassisNo: 'KMSMEV26A01098',
    engineNo: 'HUB1800-4402',
    hsnCode: '871160',
    qty: 1,
    baseAmount: 55085,
    taxRate: 18,
    accessories: 2400,
    rtoHandling: 4200,
    paidAmount: 71600,
    status: 'Paid',
  },
  {
    id: 'INV-2026-312',
    date: '2026-11-18',
    customerName: 'Lakshmi Narayanan',
    customerPhone: '94431 28904',
    customerAddress: '18 Annur Main Road, Mettupalayam – 641301',
    customerGstin: '',
    brand: 'Hero Commuter',
    model: 'City Commuter',
    colour: 'Cobalt Blue',
    chassisNo: 'KMSMPT26C03302',
    engineNo: 'PT109E-7711',
    hsnCode: '871120',
    qty: 1,
    baseAmount: 66102,
    taxRate: 18,
    accessories: 1800,
    rtoHandling: 6500,
    paidAmount: 86300,
    status: 'Paid',
  },
  {
    id: 'INV-2026-313',
    date: '2026-11-24',
    customerName: 'Praveen Raj',
    customerPhone: '97502 66411',
    customerAddress: '105 Thudiyalur Cross, Coimbatore – 641034',
    customerGstin: '',
    brand: 'Apex Moto',
    model: 'Apex 160 Street',
    colour: 'Crimson Red',
    chassisNo: 'KMSMPT26E05502',
    engineNo: 'PT160E-3102',
    hsnCode: '871120',
    qty: 1,
    baseAmount: 100000,
    taxRate: 18,
    accessories: 3200,
    rtoHandling: 9800,
    paidAmount: 35000,
    status: 'Partial',
  },
];

export const SEED_PAYMENTS = [
  { id: 'PAY-5521', date: '2026-11-12', invoiceId: 'INV-2026-311', customer: 'Senthil Kumar P', mode: 'UPI', type: 'Full Settlement', amount: 71600, reference: 'UPI-4319882104' },
  { id: 'PAY-5522', date: '2026-11-18', invoiceId: 'INV-2026-312', customer: 'Lakshmi Narayanan', mode: 'Bank Transfer', type: 'Full Settlement', amount: 86300, reference: 'NEFT-99210412' },
  { id: 'PAY-5523', date: '2026-11-24', invoiceId: 'INV-2026-313', customer: 'Praveen Raj', mode: 'Card', type: 'Booking Advance', amount: 35000, reference: 'POS-774019' },
];

export const MONTHLY_PERFORMANCE = [
  { month: 'Jun', revenue: 385000, enquiries: 16, deliveries: 6 },
  { month: 'Jul', revenue: 492000, enquiries: 21, deliveries: 8 },
  { month: 'Aug', revenue: 540000, enquiries: 24, deliveries: 9 },
  { month: 'Sep', revenue: 675000, enquiries: 29, deliveries: 11 },
  { month: 'Oct', revenue: 810000, enquiries: 35, deliveries: 14 },
  { month: 'Nov', revenue: 724000, enquiries: 31, deliveries: 12 },
];
