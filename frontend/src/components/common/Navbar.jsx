import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaBriefcase, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin/dashboard';
    if (user?.role === 'student') return '/student/dashboard';
    return '/';
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold">
            <FaBriefcase />
            <span>PlaceDesk</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-blue-200 transition">Home</Link>
            <Link to="/about" className="hover:text-blue-200 transition">About</Link>
            <Link to="/contact" className="hover:text-blue-200 transition">Contact</Link>
            <Link to="/faq" className="hover:text-blue-200 transition">FAQ</Link>

            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="hover:text-blue-200 transition flex items-center space-x-1">
                  <FaUser size={16} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition flex items-center space-x-1"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
                <Link to="/register" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded transition">
                  Student Signup
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-blue-200">Home</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-blue-200">About</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-blue-200">Contact</Link>
            <Link to="/faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-blue-200">FAQ</Link>
            
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-blue-200">Dashboard</Link>
                <button onClick={handleLogout} className="block w-full text-left py-2 bg-red-500 rounded px-4 mt-2">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-blue-200">Login</Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block py-2 bg-green-500 rounded px-4 mt-2">Student Signup</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;