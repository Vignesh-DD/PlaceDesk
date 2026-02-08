import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">PlaceDesk</h3>
            <p className="text-gray-400">
              Complete placement management solution with automated eligibility filtering and real-time notifications.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-400 hover:text-white transition">About Us</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
              <li><a href="/faq" className="text-gray-400 hover:text-white transition">FAQ</a></li>
              <li><a href="/login" className="text-gray-400 hover:text-white transition">Login</a></li>
            </ul>
          </div>
          
          {/* For Students */}
          <div>
            <h3 className="text-xl font-bold mb-4">For Students</h3>
            <ul className="space-y-2">
              <li><a href="/register" className="text-gray-400 hover:text-white transition">Register</a></li>
              <li><a href="/student/jobs" className="text-gray-400 hover:text-white transition">Browse Jobs</a></li>
              <li><a href="/student/applications" className="text-gray-400 hover:text-white transition">My Applications</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <p className="text-gray-400 mb-2">Email: placement@college.edu</p>
            <p className="text-gray-400 mb-2">Phone: +91 1234567890</p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition"><FaFacebook size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><FaTwitter size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><FaLinkedin size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><FaInstagram size={24} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 PlaceDesk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;