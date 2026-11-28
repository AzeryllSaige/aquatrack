import { Routes, Route, Navigate } from 'react-router-dom'
import { SimulationProvider } from './context/SimulationContext.jsx'
import PhoneFrame from './components/PhoneFrame.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import SessionTimeout from './components/SessionTimeout.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Home from './pages/Home.jsx'
import DeliveryStatus from './pages/DeliveryStatus.jsx'
import OrderDetails from './pages/OrderDetails.jsx'
import AdminOrders from './pages/AdminOrders.jsx'
import AdminCustomers from './pages/AdminCustomers.jsx'
import AdminCustomerDetails from './pages/AdminCustomerDetails.jsx'
import AdminSettings from './pages/AdminSettings.jsx'
import EditStoreProfile from './pages/EditStoreProfile.jsx'
import PaymentSettings from './pages/PaymentSettings.jsx'
import ManageUsers from './pages/ManageUsers.jsx'
import ManageAdmins from './pages/ManageAdmins.jsx'
import ManageRiders from './pages/ManageRiders.jsx'
import Placeholder from './pages/Placeholder.jsx'

const customerOnly = (el) => <ProtectedRoute roles={['customer', 'admin']}>{el}</ProtectedRoute>

export default function App() {
  return (
    <PhoneFrame>
      <SimulationProvider>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

          {/* public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* protected routes */}
          <Route path="/home" element={customerOnly(<Home />)} />
          <Route path="/orders" element={customerOnly(<DeliveryStatus />)} />
          <Route path="/order-details" element={customerOnly(<OrderDetails />)} />

          {/* admin routes */}
          <Route path="/admin/dashboard" element={customerOnly(<Home />)} />
          <Route path="/admin/orders" element={customerOnly(<AdminOrders />)} />
          <Route path="/admin/order-details" element={customerOnly(<OrderDetails />)} />
          <Route path="/admin/customers" element={customerOnly(<AdminCustomers />)} />
          <Route path="/admin/customer-details" element={customerOnly(<AdminCustomerDetails />)} />
          <Route path="/admin/manage-users" element={customerOnly(<ManageUsers />)} />
          <Route path="/admin/manage-admins" element={customerOnly(<ManageAdmins />)} />
          <Route path="/admin/manage-riders" element={customerOnly(<ManageRiders />)} />
          <Route path="/admin/store-settings" element={customerOnly(<AdminSettings />)} />
          <Route path="/admin/settings" element={customerOnly(<AdminSettings />)} />
          <Route path="/admin/edit-store-profile" element={customerOnly(<EditStoreProfile />)} />
          <Route path="/admin/payment-settings" element={customerOnly(<PaymentSettings />)} />
          {/* Catch-all admin route - must come after specific routes */}
          <Route path="/admin/*" element={customerOnly(<Placeholder title="Admin" />)} />
        </Routes>
        </ErrorBoundary>
        <SessionTimeout />
      </SimulationProvider>
    </PhoneFrame>
  )
}