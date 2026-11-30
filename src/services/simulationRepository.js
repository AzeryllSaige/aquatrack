const customers = [
  {
    id: 'CUST-001',
    name: 'Juan Dela Cruz',
    phone: '+63 912 345 6789',
    email: 'juan@email.com',
    address: 'Block 12 Lot 8, Greenview Subdivision, Makati City, Metro Manila',
    status: 'active',
    createdAt: '2025-01-15T09:00:00+08:00',
  },
  {
    id: 'CUST-002',
    name: 'Maria Santos',
    phone: '+63 918 765 4321',
    email: 'maria@email.com',
    address: '456 Luna Street, Quezon City, Metro Manila',
    status: 'active',
    createdAt: '2025-02-22T10:30:00+08:00',
  },
  {
    id: 'CUST-003',
    name: 'Rafael Reyes',
    phone: '+63 917 888 7766',
    email: 'rafael@email.com',
    address: '789 Mabini Street, Makati City, Metro Manila',
    status: 'active',
    createdAt: '2025-03-10T08:15:00+08:00',
  },
  {
    id: 'CUST-004',
    name: 'Ana Lopez',
    phone: '+63 917 888 7766',
    email: 'ana@email.com',
    address: '321 Quezon Avenue, Manila',
    status: 'active',
    createdAt: '2025-04-18T13:00:00+08:00',
  },
  {
    id: 'CUST-005',
    name: 'Carlos Mendoza',
    phone: '+63 915 999 0011',
    email: 'carlos@email.com',
    address: '654 Del Pilar Street, Pasig City',
    status: 'active',
    createdAt: '2025-04-12T11:00:00+08:00',
  },
  {
    id: 'CUST-006',
    name: 'Sophie Garcia',
    phone: '+63 915 999 0011',
    email: 'sophie@email.com',
    address: '987 Aguinaldo Street, Parañaque City',
    status: 'active',
    createdAt: '2025-04-12T11:00:00+08:00',
  },
  {
    id: 'CUST-007',
    name: 'Maria Santos',
    phone: '09XX XXX XXXX',
    email: 'maria.customer.disabled@email.com',
    address: '',
    status: 'disabled',
    createdAt: '2025-04-01T09:00:00+08:00',
    updatedAt: '2025-04-24T09:00:00+08:00',
    disabledAt: '2025-04-24T09:00:00+08:00',
  },
]

const orders = [
  {
    id: 'AQR-48920',
    customerId: 'CUST-001',
    status: 'preparing',
    currency: 'PHP',
    totalAmount: 320,
    distanceKm: 2.3,
    assignedRiderId: null,
    placedAt: '2025-04-24T15:20:00+08:00',
    items: [
      { id: 'AQR-48920-1', productId: 'PURIFIED-500', name: 'Purified Drinking Water', variant: '500ml • 6 pcs', quantity: 1, unitPrice: 180, lineTotal: 180 },
      { id: 'AQR-48920-2', productId: 'MINERAL-JUG', name: 'Mineral Water (Jug)', variant: '5L • 1 pc', quantity: 1, unitPrice: 140, lineTotal: 140 },
    ],
  },
  {
    id: 'AQR-48919',
    customerId: 'CUST-002',
    status: 'out_for_delivery',
    currency: 'PHP',
    totalAmount: 560,
    distanceKm: 1.8,
    assignedRiderId: 'RDR-002',
    placedAt: '2025-04-24T14:45:00+08:00',
    items: [
      { id: 'AQR-48919-1', productId: 'PURIFIED-GALLON', name: 'Purified Drinking Water', variant: '5 gal • 2 pcs', quantity: 1, unitPrice: 560, lineTotal: 560 },
    ],
  },
  {
    id: 'AQR-48918',
    customerId: 'CUST-003',
    status: 'preparing',
    currency: 'PHP',
    totalAmount: 450,
    distanceKm: 4.2,
    assignedRiderId: null,
    placedAt: '2025-04-24T14:30:00+08:00',
    items: [
      { id: 'AQR-48918-1', productId: 'PURIFIED-GALLON', name: 'Purified Drinking Water', variant: '5 gal • 3 pcs', quantity: 3, unitPrice: 150, lineTotal: 450 },
    ],
  },
  {
    id: 'AQR-48917',
    customerId: 'CUST-004',
    status: 'placed',
    currency: 'PHP',
    totalAmount: 280,
    distanceKm: 3.5,
    assignedRiderId: null,
    placedAt: '2025-04-24T13:50:00+08:00',
    items: [
      { id: 'AQR-48917-1', productId: 'PURIFIED-GALLON', name: 'Purified Drinking Water', variant: '5 gal • 1 pc', quantity: 1, unitPrice: 280, lineTotal: 280 },
    ],
  },
  {
    id: 'AQR-48916',
    customerId: 'CUST-005',
    status: 'delivered',
    currency: 'PHP',
    totalAmount: 390,
    distanceKm: 5.1,
    assignedRiderId: 'RDR-001',
    placedAt: '2025-04-24T13:20:00+08:00',
    items: [
      { id: 'AQR-48916-1', productId: 'PURIFIED-GALLON', name: 'Purified Drinking Water', variant: '5 gal • 1 pc', quantity: 1, unitPrice: 280, lineTotal: 280 },
      { id: 'AQR-48916-2', productId: 'MINERAL-JUG', name: 'Mineral Water (Jug)', variant: '5L • 1 pc', quantity: 1, unitPrice: 110, lineTotal: 110 },
    ],
  },
  {
    id: 'AQR-48915',
    customerId: 'CUST-006',
    status: 'cancelled',
    currency: 'PHP',
    totalAmount: 220,
    distanceKm: 2.8,
    assignedRiderId: null,
    placedAt: '2025-04-24T12:40:00+08:00',
    items: [
      { id: 'AQR-48915-1', productId: 'MINERAL-JUG', name: 'Mineral Water (Jug)', variant: '5L • 1 pc', quantity: 1, unitPrice: 220, lineTotal: 220 },
    ],
  },
]

export function createInitialSimulationState() {
  return {
    orders: orders.map((order) => ({
      ...order,
      updatedAt: order.placedAt,
      statusHistory: [{ status: order.status, changedAt: order.placedAt }],
      items: order.items.map((item) => ({ ...item })),
    })),
    customers: customers.map((customer) => ({
      role: 'Customer',
      ...customer,
      updatedAt: customer.updatedAt || customer.createdAt,
    })),
    dashboardMetrics: {
      totalOrders: 24,
      activeCustomers: 18,
      onDelivery: 6,
      completed: 16,
      changePercent: { totalOrders: 12, activeCustomers: 8, onDelivery: 5, completed: 10 },
    },
    riders: [
      { id: 'RDR-001', name: 'Ana Lopez', email: 'ana@email.com', phone: '+63 915 999 0011', role: 'Rider', status: 'active', vehicle: 'Motorcycle', plate: '4N4 - L0P3Z', licenseNumber: 'ana123233', deliveries: 187, rating: '4.9', createdAt: '2025-06-10T09:00:00+08:00', updatedAt: '2025-06-10T09:00:00+08:00' },
      { id: 'RDR-002', name: 'Pedro Garcia', email: 'pedro@email.com', phone: '+63 917 222 3344', role: 'Rider', status: 'active', vehicle: 'Motorcycle', plate: 'NDF-8834', licenseNumber: 'PED123456', deliveries: 298, rating: '4.8', createdAt: '2025-02-11T09:00:00+08:00', updatedAt: '2025-04-24T07:45:00+08:00' },
      { id: 'RDR-003', name: 'Ana Lopez', email: 'ana.disabled@email.com', phone: '09XX XXX XXXX', role: 'Rider', status: 'disabled', vehicle: 'Motorcycle', plate: '4N4 - L0P3Z', licenseNumber: 'ana123233', deliveries: 0, rating: '', createdAt: '2025-03-10T09:00:00+08:00', updatedAt: '2025-04-24T09:00:00+08:00', disabledAt: '2025-04-24T09:00:00+08:00' },
    ].map((rider) => ({ ...rider, updatedAt: rider.updatedAt || rider.createdAt })),
    admins: [
      { id: 'ADM-001', name: 'Maria Santos', role: 'Administrator', email: 'maria@email.com', phone: '+63 917 555 1122', status: 'active', lastLoginAt: '2025-04-24T08:12:00+08:00', createdAt: '2024-01-05T09:00:00+08:00', updatedAt: '2025-04-24T08:12:00+08:00' },
      { id: 'ADM-002', name: 'Carlos Reyes', role: 'Administrator', email: 'carlos@email.com', phone: '+63 917 222 3344', status: 'active', lastLoginAt: '2025-04-24T07:45:00+08:00', createdAt: '2024-01-15T09:00:00+08:00', updatedAt: '2025-04-24T07:45:00+08:00' },
      { id: 'ADM-003', name: 'Maria Santos', role: 'Administrator', email: 'maria.admin.disabled@email.com', phone: '09XX XXX XXXX', status: 'disabled', lastLoginAt: '', createdAt: '2024-02-01T09:00:00+08:00', updatedAt: '2025-04-24T09:00:00+08:00', disabledAt: '2025-04-24T09:00:00+08:00' },
    ].map((admin) => ({ ...admin, updatedAt: admin.updatedAt || admin.createdAt })),
    inventory: 120,
    storeProfile: {
      name: 'Kaya Mart',
      logoName: 'kaya_mart_logo.png',
      logoDataUrl: '',
      email: 'kayamart@email.com',
      phone: '+63 912 345 6789',
      address: '123 Market St., San Pedro, Laguna',
      createdAt: '2024-01-05T09:00:00+08:00',
      updatedAt: '2025-04-24T09:00:00+08:00',
      paymentEnabled: true,
    },
    paymentSettings: {
      createdAt: '2024-01-05T09:00:00+08:00',
      updatedAt: '2025-04-24T09:00:00+08:00',
      methods: [
        { id: 'cash', label: 'Cash', description: 'Cash payments. Customers can pay with cash.', enabled: true, icon: 'cash' },
        { id: 'gcash', label: 'GCash', description: 'Accept GCash payments from your customers.', enabled: true, icon: 'smartphone' },
        { id: 'card', label: 'Credit/Debit Card', description: 'Accept Visa and Mastercard payments.', enabled: true, icon: 'credit-card' },
        { id: 'bank-transfer', label: 'Bank Transfer', description: 'Accept bank transfers from your customers.', enabled: false, icon: 'landmark' },
        { id: 'maya', label: 'Maya', description: 'Accept Maya payments from your customers.', enabled: false, icon: 'smartphone' },
        { id: 'paypal', label: 'PayPal', description: 'Accept PayPal payments from your customers.', enabled: false, icon: 'globe' },
        { id: 'cash-on-delivery', label: 'Cash on Delivery', description: 'Accept cash upon delivery.', enabled: true, icon: 'cash' },
      ],
      confirmation: 'automatic',
      gcash: { enabled: true, number: '0917 123 4567', name: 'Kaya Mart' },
      maya: { enabled: false, number: '0917 123 4567', name: 'Kaya Mart' },
      bank: { enabled: false, account: '', bank: 'BDO', name: 'Kaya Mart' },
      cod: { enabled: true },
    },
    operatingHours: [
      { id: 'monday', label: 'Monday', enabled: true, opensAt: '08:00', closesAt: '21:00' },
      { id: 'tuesday', label: 'Tuesday', enabled: true, opensAt: '06:00', closesAt: '21:00' },
      { id: 'wednesday', label: 'Wednesday', enabled: true, opensAt: '05:00', closesAt: '21:00' },
      { id: 'thursday', label: 'Thursday', enabled: true, opensAt: '08:00', closesAt: '21:00' },
      { id: 'friday', label: 'Friday', enabled: true, opensAt: '06:00', closesAt: '21:00' },
      { id: 'saturday', label: 'Saturday', enabled: true, opensAt: '08:00', closesAt: '21:00' },
      { id: 'sunday', label: 'Sunday', enabled: true, opensAt: '08:00', closesAt: '21:00' },
    ].map((day) => ({
      ...day,
      createdAt: '2024-01-05T09:00:00+08:00',
      updatedAt: '2025-04-24T09:00:00+08:00',
    })),
    securitySettings: {
      updatedAt: '2025-04-24T09:00:00+08:00',
      biometricLogin: true,
      smsAuthentication: true,
      authenticatorApp: false,
      passwordChangedAt: '2024-10-24T09:00:00+08:00',
      activeSessions: [
        { id: 'SESSION-001', device: 'This device', location: 'San Pedro, Laguna', current: true, lastActiveAt: '2025-04-24T09:41:00+08:00' },
        { id: 'SESSION-002', device: 'iPhone 13', location: 'San Pedro, Laguna', current: false, lastActiveAt: '2025-04-24T08:15:00+08:00' },
      ],
      loginHistory: [
        { id: 'LOGIN-001', device: 'This device', location: 'San Pedro, Laguna', signedInAt: '2025-04-24T09:41:00+08:00', result: 'Successful' },
        { id: 'LOGIN-002', device: 'iPhone 13', location: 'San Pedro, Laguna', signedInAt: '2025-04-23T18:20:00+08:00', result: 'Successful' },
      ],
    },
    applicationSettings: {
      darkMode: true,
      language: 'English (US)',
      pushNotifications: true,
      emailNotifications: true,
      updatedAt: '2025-04-24T09:00:00+08:00',
    },
  }
}

export const formatCurrency = (amount) => `₱${Number(amount).toLocaleString('en-PH', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})}`

export const countOrderItems = (order) => order.items.reduce((count, item) => count + item.quantity, 0)

export const formatOrderStatus = (status) => ({
  placed: 'Placed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}[status] || status)

export const formatOrderDateTime = (isoString) => {
  const date = new Date(isoString)
  const dateLabel = date.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
  const timeLabel = date.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit', hour12: true })
  return `${dateLabel} • ${timeLabel}`
}

export const formatOrderTime = (isoString) => new Date(isoString)
  .toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit', hour12: true })
