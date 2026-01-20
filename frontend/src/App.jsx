import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import TicketList from './pages/TicketList';
import TicketDetail from './pages/TicketDetail';
import CreateTicket from './pages/CreateTicket';
import CustomerPortal from './pages/CustomerPortal';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Customer Portal (Public) */}
          <Route path="/customer" element={<CustomerPortal />} />

          {/* Agent Portal Auth (Public) */}
          <Route path="/agent/login" element={<Login />} />
          <Route path="/agent/signup" element={<Signup />} />

          {/* Protected Agent Routes with Layout */}
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/tickets" element={<TicketList />} />
              <Route path="/tickets/new" element={<CreateTicket />} />
              <Route path="/tickets/:id" element={<TicketDetail />} />
            </Route>
          </Route>

          {/* Legacy redirects */}
          <Route path="/login" element={<Navigate to="/agent/login" replace />} />
          <Route path="/signup" element={<Navigate to="/agent/signup" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
