import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Login from './components/Login';
import Register from './components/Register';
import ForgotPassword from './components/ForgotPassword';
import CreateTrip from './components/CreateTrip';
import Dashboard from './components/Dashboard';
import TripDetails from './components/TripDetails';

function App() {
  const location = useLocation();
  const showNavbar = location.pathname !== '/dashboard' && location.pathname !== '/create-trip';

  return (
    <div className="min-h-screen bg-background font-sans antialiased text-primary selection:bg-primary selection:text-white">
      {showNavbar && <Navbar />}
      <div className="relative isolate text-primary font-body">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-trip" element={<CreateTrip />} />
          <Route path="/trip/:id" element={<TripDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
