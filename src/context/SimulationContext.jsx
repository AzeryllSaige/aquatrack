import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { createInitialSimulationState } from '../services/simulationRepository.js'

const SimulationContext = createContext(null)

export function useSimulation() {
  const context = useContext(SimulationContext)
  if (!context) throw new Error('useSimulation must be used within SimulationProvider')
  return context
}

export function SimulationProvider({ children }) {
  const [state, setState] = useState(() => {
    const initial = createInitialSimulationState()
    try {
      const savedSettings = JSON.parse(localStorage.getItem('aquatrack_application_settings') || 'null')
      const savedHours = JSON.parse(localStorage.getItem('aquatrack_operating_hours') || 'null')
      let operatingHours = initial.operatingHours
      if (Array.isArray(savedHours) && savedHours.length) {
        operatingHours = initial.operatingHours.map((day) => {
          const savedDay = savedHours.find((item) => item.id === day.id)
          return savedDay ? { ...day, ...savedDay } : day
        })
      }
      if (savedSettings && typeof savedSettings.darkMode === 'boolean') {
        return {
          ...initial,
          applicationSettings: { ...initial.applicationSettings, ...savedSettings },
          operatingHours,
        }
      }
      return { ...initial, operatingHours }
    } catch {
      // Ignore malformed optional persistence data and use simulation defaults.
    }
    return initial
  })

  useEffect(() => {
    const darkMode = Boolean(state.applicationSettings?.darkMode)
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light'
    try {
      localStorage.setItem('aquatrack_application_settings', JSON.stringify(state.applicationSettings))
    } catch {
      // Theme persistence is optional; simulation state remains authoritative in this session.
    }
  }, [state.applicationSettings])

  useEffect(() => {
    try {
      localStorage.setItem('aquatrack_operating_hours', JSON.stringify(state.operatingHours))
    } catch {
      // Ignore optional browser persistence failures; simulation state remains authoritative for the session.
    }
  }, [state.operatingHours])

  const updateOrderStatus = useCallback((orderId, newStatus) => {
    const changedAt = new Date().toISOString()
    setState((previous) => {
      const currentOrder = previous.orders.find((order) => order.id === orderId)
      if (!currentOrder || currentOrder.status === newStatus) return previous

      return {
        ...previous,
        orders: previous.orders.map((order) => order.id === orderId ? {
          ...order,
          status: newStatus,
          updatedAt: changedAt,
          statusHistory: [...(order.statusHistory ?? []), { status: newStatus, changedAt }],
        } : order),
        dashboardMetrics: {
          ...previous.dashboardMetrics,
          onDelivery: previous.dashboardMetrics.onDelivery
            + Number(newStatus === 'out_for_delivery')
            - Number(currentOrder.status === 'out_for_delivery'),
          completed: previous.dashboardMetrics.completed
            + Number(newStatus === 'delivered')
            - Number(currentOrder.status === 'delivered'),
        },
      }
    })
  }, [])

  const updateCustomerStatus = useCallback((customerId, newStatus) => {
    setState((previous) => ({
      ...previous,
      customers: previous.customers.map((customer) => (
        customer.id === customerId ? { ...customer, status: newStatus } : customer
      )),
    }))
  }, [])

  const updateRiderStatus = useCallback((riderId, newStatus) => {
    setState((previous) => ({
      ...previous,
      riders: previous.riders.map((rider) => (
        rider.id === riderId ? { ...rider, status: newStatus } : rider
      )),
    }))
  }, [])

  const addOrder = useCallback((order) => {
    setState((previous) => ({
      ...previous,
      orders: [order, ...previous.orders],
      dashboardMetrics: {
        ...previous.dashboardMetrics,
        totalOrders: previous.dashboardMetrics.totalOrders + 1,
        onDelivery: previous.dashboardMetrics.onDelivery + Number(order.status === 'out_for_delivery'),
        completed: previous.dashboardMetrics.completed + Number(order.status === 'delivered'),
      },
    }))
  }, [])

  const updateInventory = useCallback((change) => {
    setState((previous) => ({ ...previous, inventory: previous.inventory + change }))
  }, [])

  const updateStoreProfile = useCallback((updates) => {
    setState((previous) => ({
      ...previous,
      storeProfile: { ...previous.storeProfile, ...updates, updatedAt: new Date().toISOString() },
    }))
  }, [])

  const updatePaymentSettings = useCallback((updates) => {
    setState((previous) => ({
      ...previous,
      paymentSettings: {
        ...previous.paymentSettings,
        ...updates,
        updatedAt: new Date().toISOString(),
      },
    }))
  }, [])

  const updateOperatingHours = useCallback((dayId, updates) => {
    setState((previous) => ({
      ...previous,
      operatingHours: previous.operatingHours.map((day) => (
        day.id === dayId ? { ...day, ...updates, updatedAt: new Date().toISOString() } : day
      )),
    }))
  }, [])

  const updatePreferenceSettings = useCallback((key, updates) => {
    setState((previous) => ({
      ...previous,
      [key]: { ...previous[key], ...updates, updatedAt: new Date().toISOString() },
    }))
  }, [])

  const updateAdminStatus = useCallback((adminId, newStatus) => {
    setState((previous) => ({
      ...previous,
      admins: previous.admins.map((admin) => (
        admin.id === adminId ? { ...admin, status: newStatus } : admin
      )),
    }))
  }, [])

  const addAdmin = useCallback((admin) => {
    setState((previous) => ({ ...previous, admins: [...previous.admins, admin] }))
  }, [])

  const updateAccount = useCallback((role, accountId, updates) => {
    const collection = role === 'admin' ? 'admins' : role === 'rider' ? 'riders' : 'customers'
    const updatedAt = new Date().toISOString()
    setState((previous) => ({
      ...previous,
      [collection]: previous[collection].map((account) => (
        account.id === accountId
          ? {
            ...account,
            ...updates,
            updatedAt,
            ...(Object.prototype.hasOwnProperty.call(updates, 'status')
              ? { statusChangedAt: updatedAt, disabledAt: updates.status === 'active' ? null : updatedAt }
              : {}),
          }
          : account
      )),
    }))
  }, [])

  const addAccount = useCallback((role, account) => {
    const collection = role === 'admin' ? 'admins' : role === 'rider' ? 'riders' : 'customers'
    const prefix = role === 'admin' ? 'ADM' : role === 'rider' ? 'RDR' : 'CUS'
    const timestamp = new Date().toISOString()
    const record = {
      ...account,
      id: `${prefix}-${Date.now()}`,
      role: account.role || (role === 'admin' ? 'Administrator' : role === 'rider' ? 'Rider' : 'Customer'),
      status: account.status || 'active',
      disabledAt: account.status === 'inactive' || account.status === 'disabled' ? timestamp : null,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    setState((previous) => ({ ...previous, [collection]: [...previous[collection], record] }))
    return record
  }, [])

  const value = {
    ...state,
    updateOrderStatus,
    updateCustomerStatus,
    updateRiderStatus,
    addOrder,
    updateInventory,
    updateStoreProfile,
    updatePaymentSettings,
    updateOperatingHours,
    updatePreferenceSettings,
    updateAdminStatus,
    addAdmin,
    updateAccount,
    addAccount,
  }

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>
}

export default SimulationContext
