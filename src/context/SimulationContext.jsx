import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext.jsx';

const SimulationContext = createContext(null);

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) throw new Error('useSimulation must be used within SimulationProvider');
  return context;
}

export function SimulationProvider({ children }) {
  const { user } = useAuth();
  const [state, setState] = useState({
    orders: [],
    customers: [],
    riders: [],
    admins: [],
    inventory: 0,
    storeProfile: {
      name: 'AquaTrack Water Station',
      tagline: 'Clean water delivered to your doorstep',
      email: 'hello@aquatrack.ph',
      phone: '0917-123-4567',
      address: '123 Rizal St, Brgy. San Miguel, Manila 1000',
      permit: 'AQR-WDS-2024-0012',
      website: 'www.aquatrack.ph',
      operatingHours: '6:00 AM - 10:00 PM',
      paymentEnabled: true
    },
    paymentSettings: {
      cashless: true,
      mobilePayments: true
    }
  });

  // Initialize with mock data for development
  useEffect(() => {
    // Initialize with mock data if empty
    if (state.orders.length === 0) {
      setState(prev => ({
        ...prev,
        orders: [
          { id: '#AQR-48920', name: 'Juan Dela Cruz', time: '3:20 PM', status: 'Preparing', amount: '₱ 320.00', items: '5 gallons', rider: 'Marco Reyes', address: '123 Rizal St, Brgy. San Miguel' },
          { id: '#AQR-48919', name: 'Maria Santos', time: '2:45 PM', status: 'Out for Delivery', amount: '₱ 560.00', items: '8 gallons', rider: 'Pedro Garcia', address: '456 Luna St, Brgy. Poblacion' },
          { id: '#AQR-48918', name: 'Rafael Reyes', time: '2:30 PM', status: 'Preparing', amount: '₱ 450.00', items: '7 gallons', rider: 'Marco Reyes', address: '789 Mabini St, Brgy. Malinis' },
          { id: '#AQR-48917', name: 'Ana Lopez', time: '1:50 PM', status: 'Placed', amount: '₱ 280.00', items: '4 gallons', rider: 'Pedro Garcia', address: '321 Quezon Ave, Brgy. Sto. Nino' },
          { id: '#AQR-48916', name: 'Carlos Mendoza', time: '1:20 PM', status: 'Delivered', amount: '₱ 390.00', items: '6 gallons', rider: 'Marco Reyes', address: '654 Del Pilar St, Brgy. San Roque' },
          { id: '#AQR-48915', name: 'Elena Bautista', time: '12:15 PM', status: 'Delivered', amount: '₱ 420.00', items: '6 gallons', rider: 'Pedro Garcia', address: '987 Aguinaldo St, Brgy. Sta. Maria' },
          { id: '#AQR-48914', name: 'Jose Navarro', time: '11:30 AM', status: 'Cancelled', amount: '₱ 210.00', items: '3 gallons', rider: 'Marco Reyes', address: '147 Bonifacio St, Brgy. San Isidro' },
          { id: '#AQR-48913', name: 'Patricia Cruz', time: '10:45 AM', status: 'Delivered', amount: '₱ 350.00', items: '5 gallons', rider: 'Pedro Garcia', address: '258 Rizal St, Brgy. San Vicente' }
        ],
        customers: [
          { id: 'CUST-001', name: 'Juan Dela Cruz', phone: '0917-123-4567', email: 'juan.delacruz@example.com', address: '123 Rizal St, Brgy. San Miguel, Manila', orders: 12, totalSpent: '₱ 3,840.00', status: 'Active', joinDate: 'Jan 15, 2024' },
          { id: 'CUST-002', name: 'Maria Santos', phone: '0918-234-5678', email: 'maria.santos@example.com', address: '456 Luna St, Brgy. Poblacion, Quezon City', orders: 8, totalSpent: '₱ 4,480.00', status: 'Active', joinDate: 'Feb 20, 2024' },
          { id: 'CUST-003', name: 'Rafael Reyes', phone: '0919-345-6789', email: 'rafael.reyes@example.com', address: '789 Mabini St, Brgy. Malinis, Makati', orders: 15, totalSpent: '₱ 6,750.00', status: 'Active', joinDate: 'Mar 10, 2024' },
          { id: 'CUST-004', name: 'Ana Lopez', phone: '0920-456-7890', email: 'ana.lopez@example.com', address: '321 Quezon Ave, Brgy. Sto. Nino, Manila', orders: 5, totalSpent: '₱ 1,400.00', status: 'Inactive', joinDate: 'Apr 5, 2024' },
          { id: 'CUST-005', name: 'Carlos Mendoza', phone: '0921-567-8901', email: 'carlos.mendoza@example.com', address: '654 Del Pilar St, Brgy. San Roque, Pasig', orders: 9, totalSpent: '₱ 3,510.00', status: 'Active', joinDate: 'May 12, 2024' },
          { id: 'CUST-006', name: 'Elena Bautista', phone: '0922-678-9012', email: 'elena.bautista@example.com', address: '987 Aguinaldo St, Brgy. Sta. Maria, Mandaluyong', orders: 7, totalSpent: '₱ 2,940.00', status: 'Active', joinDate: 'Jun 8, 2024' },
          { id: 'CUST-007', name: 'Jose Navarro', phone: '0923-789-0123', email: 'jose.navarro@example.com', address: '147 Bonifacio St, Brgy. San Isidro, Taguig', orders: 3, totalSpent: '₱ 630.00', status: 'Inactive', joinDate: 'Jul 3, 2024' },
          { id: 'CUST-008', name: 'Patricia Cruz', phone: '0924-890-1234', email: 'patricia.cruz@example.com', address: '258 Rizal St, Brgy. San Vicente, Parañaque', orders: 11, totalSpent: '₱ 3,850.00', status: 'Active', joinDate: 'Aug 18, 2024' }
        ],
        riders: [
          { id: 'RDR-001', name: 'Marco Reyes', vehicle: 'Honda TMX 155', plate: 'NBC-4521', phone: '0917-555-1122', status: 'On Delivery', deliveries: 342, rating: '4.9' },
          { id: 'RDR-002', name: 'Pedro Garcia', vehicle: 'Kawasaki Barako', plate: 'NDF-8834', phone: '0917-666-2233', status: 'On Delivery', deliveries: 298, rating: '4.8' },
          { id: 'RDR-003', name: 'Nico Fernandez', vehicle: 'Tricycle', plate: 'TRI-2207', phone: '0917-777-3344', status: 'Available', deliveries: 187, rating: '4.7' },
          { id: 'RDR-004', name: 'Ben Tolentino', vehicle: 'Yamaha YTX', plate: 'NGB-1190', phone: '0917-888-4455', status: 'Available', deliveries: 156, rating: '4.6' },
          { id: 'RDR-005', name: 'Aldrin Salazar', vehicle: 'Honda XRM', plate: 'NCD-7731', phone: '0917-999-5566', status: 'Offline', deliveries: 94, rating: '4.5' }
        ],
        admins: [
          { id: 'ADM-001', name: 'Mark Aquino', role: 'Super Admin', email: 'mark.aquino@aquatrack.ph', phone: '0917-111-2233', status: 'Active', lastLogin: 'Today, 8:12 AM' },
          { id: 'ADM-002', name: 'Grace Villanueva', role: 'Admin', email: 'grace.villanueva@aquatrack.ph', phone: '0917-222-3344', status: 'Active', lastLogin: 'Today, 7:45 AM' },
          { id: 'ADM-003', name: 'Dennis Ramos', role: 'Admin', email: 'dennis.ramos@aquatrack.ph', phone: '0917-333-4455', status: 'Active', lastLogin: 'Yesterday, 6:20 PM' },
          { id: 'ADM-004', name: 'Lorna Pascual', role: 'Staff', email: 'lorna.pascual@aquatrack.ph', phone: '0917-444-5566', status: 'Inactive', lastLogin: 'Nov 20, 2024' }
        ],
        inventory: 120,
        storeProfile: {
          name: 'AquaTrack Water Station',
          tagline: 'Clean water delivered to your doorstep',
          email: 'hello@aquatrack.ph',
          phone: '0917-123-4567',
          address: '123 Rizal St, Brgy. San Miguel, Manila 1000',
          permit: 'AQR-WDS-2024-0012',
          website: 'www.aquatrack.ph',
          operatingHours: '6:00 AM - 10:00 PM',
          paymentEnabled: true
        },
        paymentSettings: {
          cashless: true,
          mobilePayments: true
        }
      }));
    }
  }, []);

  const updateOrderStatus = useCallback((orderId, newStatus) => {
    setState(prev => ({
      ...prev,
      orders: prev.orders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    }));
  }, []);

  const updateCustomerStatus = useCallback((customerId, newStatus) => {
    setState(prev => ({
      ...prev,
      customers: prev.customers.map(cust =>
        cust.id === customerId ? { ...cust, status: newStatus } : cust
      )
    }));
  }, []);

  const updateRiderStatus = useCallback((riderId, newStatus) => {
    setState(prev => ({
      ...prev,
      riders: prev.riders.map(rider =>
        rider.id === riderId ? { ...rider, status: newStatus } : rider
      )
    }));
  }, []);

  const addOrder = useCallback((order) => {
    setState(prev => ({
      ...prev,
      orders: [order, ...prev.orders]
    }));
  }, []);

  const updateInventory = useCallback((change) => {
    setState(prev => ({
      ...prev,
      inventory: prev.inventory + change
    }));
  }, []);

  const updateStoreProfile = useCallback((updates) => {
    setState(prev => ({
      ...prev,
      storeProfile: { ...prev.storeProfile, ...updates }
    }));
  }, []);

  const updatePaymentSettings = useCallback((updates) => {
    setState(prev => ({
      ...prev,
      paymentSettings: { ...prev.paymentSettings, ...updates }
    }));
  }, []);

  const updateAdminStatus = useCallback((adminId, newStatus) => {
    setState(prev => ({
      ...prev,
      admins: prev.admins.map(admin =>
        admin.id === adminId ? { ...admin, status: newStatus } : admin
      )
    }));
  }, []);

  const addAdmin = useCallback((admin) => {
    setState(prev => ({
      ...prev,
      admins: [...prev.admins, admin]
    }));
  }, []);

  // Live simulation engine - auto-progress order statuses
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const now = Date.now();
        const orders = prev.orders.map(order => {
          // Skip cancelled and delivered orders
          if (order.status === 'Cancelled' || order.status === 'Delivered') {
            return order;
          }

          // Don't progress too fast - add some randomness
          const shouldProgress = Math.random() < 0.15; // 15% chance per tick
          if (!shouldProgress) return order;

          let newStatus = order.status;
          switch (order.status) {
            case 'Placed':
              newStatus = 'Preparing';
              break;
            case 'Preparing':
              newStatus = 'Out for Delivery';
              break;
            case 'Out for Delivery':
              newStatus = 'Delivered';
              break;
          }

          // If delivered, update inventory and rider
          if (newStatus === 'Delivered') {
            // Extract gallons from items (e.g., "5 gallons" -> 5)
            const gallonsMatch = order.items.match(/(\d+)\s*gallons?/i);
            const gallons = gallonsMatch ? parseInt(gallonsMatch[1], 10) : 0;

            // Update inventory (decrease)
            setTimeout(() => {
              setState(invPrev => ({
                ...invPrev,
                inventory: Math.max(0, invPrev.inventory - gallons)
              }));
            }, 0);

            // Update rider status and deliveries count
            setTimeout(() => {
              setState(riderPrev => ({
                ...riderPrev,
                riders: riderPrev.riders.map(rider =>
                  rider.name === order.rider
                    ? {
                        ...rider,
                        status: 'Available',
                        deliveries: rider.deliveries + 1,
                        rating: (parseFloat(rider.rating) + 0.01).toFixed(1)
                      }
                    : rider
                )
              }));
            }, 0);

            // Update customer order count and total spent
            setTimeout(() => {
              setState(custPrev => ({
                ...custPrev,
                customers: custPrev.customers.map(cust =>
                  cust.name === order.name
                    ? {
                        ...cust,
                        orders: cust.orders + 1,
                        totalSpent: `₱ ${(parseFloat(cust.totalSpent.replace(/[^0-9.]/g, '')) + parseFloat(order.amount.replace(/[^0-9.]/g, ''))).toLocaleString('en-PH', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`
                      }
                    : cust
                )
              }));
            }, 0);
          }

          // If Out for Delivery, update rider status
          if (newStatus === 'Out for Delivery') {
            setTimeout(() => {
              setState(riderPrev => ({
                ...riderPrev,
                riders: riderPrev.riders.map(rider =>
                  rider.name === order.rider
                    ? { ...rider, status: 'On Delivery' }
                    : rider
                )
              }));
            }, 0);
          }

          return { ...order, status: newStatus };
        });

        return { ...prev, orders };
      });
    }, 3000); // Check every 3 seconds

    return () => clearInterval(interval);
  }, []);

  // Simulate new orders coming in
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        // 10% chance to add a new order every 10 seconds
        if (Math.random() < 0.1) {
          const newOrderId = `#AQR-${48920 + prev.orders.length + 1}`;
          const customerNames = ['Luis Torres', 'Sofia Ramirez', 'Miguel Herrera', 'Isabel Flores', 'Antonio Cruz', 'Gabriela Mendoza', 'Ricardo Santos', 'Carmen Reyes'];
          const riderNames = ['Marco Reyes', 'Pedro Garcia', 'Nico Fernandez', 'Ben Tolentino', 'Aldrin Salazar'];
          const addresses = [
            '123 Rizal St, Brgy. San Miguel',
            '456 Luna St, Brgy. Poblacion',
            '789 Mabini St, Brgy. Malinis',
            '321 Quezon Ave, Brgy. Sto. Nino',
            '654 Del Pilar St, Brgy. San Roque',
            '987 Aguinaldo St, Brgy. Sta. Maria',
            '147 Bonifacio St, Brgy. San Isidro',
            '258 Rizal St, Brgy. San Vicente'
          ];

          const gallons = Math.floor(Math.random() * 8) + 3; // 3-10 gallons
          const amount = gallons * 60; // ₱60 per gallon
          const hour = new Date().getHours();
          const minute = String(new Date().getMinutes()).padStart(2, '0');
          const ampm = hour >= 12 ? 'PM' : 'AM';
          const displayHour = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);

          const newOrder = {
            id: newOrderId,
            name: customerNames[Math.floor(Math.random() * customerNames.length)],
            time: `${displayHour}:${minute} ${ampm}`,
            status: 'Placed',
            amount: `₱ ${amount.toLocaleString('en-PH', {minimumFractionDigits: 2})}`,
            items: `${gallons} gallons`,
            rider: riderNames[Math.floor(Math.random() * riderNames.length)],
            address: addresses[Math.floor(Math.random() * addresses.length)]
          };

          return { ...prev, orders: [newOrder, ...prev.orders] };
        }
        return prev;
      });
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, []);

  // Simulate rider status changes (Available <-> Offline)
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const riders = prev.riders.map(rider => {
          // Don't change riders who are On Delivery
          if (rider.status === 'On Delivery') return rider;

          // 5% chance to toggle between Available and Offline
          if (Math.random() < 0.05) {
            return { ...rider, status: rider.status === 'Available' ? 'Offline' : 'Available' };
          }
          return rider;
        });
        return { ...prev, riders };
      });
    }, 15000); // Check every 15 seconds

    return () => clearInterval(interval);
  }, []);

  const value = {
    orders: state.orders,
    customers: state.customers,
    riders: state.riders,
    admins: state.admins,
    inventory: state.inventory,
    storeProfile: state.storeProfile,
    paymentSettings: state.paymentSettings,
    updateOrderStatus,
    updateCustomerStatus,
    updateRiderStatus,
    addOrder,
    updateInventory,
    updateStoreProfile,
    updatePaymentSettings,
    updateAdminStatus,
    addAdmin,
  };

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
}

export default SimulationContext;
