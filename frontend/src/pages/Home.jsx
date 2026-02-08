import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaChartLine, FaBell, FaCloud, FaBriefcase, FaUsers, FaCheckCircle } from 'react-icons/fa';
import api from '../utils/api';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [stats, setStats] = useState({ activeJobs: 0, totalCompanies: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/job/public');
      setStats({
        activeJobs: res.data.data.length,
        totalCompanies: 120
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-yellow-300">PlaceDesk</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Your Complete Placement Management Solution with Automated Eligibility Filtering & Real-time Notifications
          </p>
          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105">
                Register as Student
              </Link>
              <Link to="/login" className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition transform hover:scale-105">
                Login
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl font-bold text-blue-600 mb-2">850+</div>
              <div className="text-gray-600 text-lg">Students Registered</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl font-bold text-green-600 mb-2">{stats.activeJobs}+</div>
              <div className="text-gray-600 text-lg">Active Job Openings</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl font-bold text-purple-600 mb-2">{stats.totalCompanies}+</div>
              <div className="text-gray-600 text-lg">Partner Companies</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-5xl font-bold text-orange-600 mb-2">92%</div>
              <div className="text-gray-600 text-lg">Placement Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose PlaceDesk?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaChartLine className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Automated Filtering</h3>
              <p className="text-gray-600">
                Intelligent eligibility checking based on CGPA, branch, and backlogs. Only see jobs you qualify for.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaBell className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Real-time Notifications</h3>
              <p className="text-gray-600">
                Instant alerts for new job postings, application updates, and placement confirmations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaCloud className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Cloud Storage</h3>
              <p className="text-gray-600">
                Secure resume and document storage with Cloudinary. Access your files anytime, anywhere.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaBriefcase className="text-red-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Job Management</h3>
              <p className="text-gray-600">
                Browse, apply, and track all your job applications in one centralized dashboard.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaUsers className="text-yellow-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Admin Control</h3>
              <p className="text-gray-600">
                Powerful admin panel to manage students, companies, and track placement statistics.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaCheckCircle className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Status Tracking</h3>
              <p className="text-gray-600">
                Track your application status from submission to selection with detailed updates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-bold mb-3">Register & Complete Profile</h3>
              <p className="text-gray-600">Sign up and fill in your academic details, upload resume, and add projects.</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-bold mb-3">Browse Eligible Jobs</h3>
              <p className="text-gray-600">View jobs filtered automatically based on your eligibility criteria.</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-bold mb-3">Apply & Get Placed</h3>
              <p className="text-gray-600">Apply for jobs and track your application status until you get placed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Career Journey?</h2>
          <p className="text-xl mb-8">Join thousands of students who found their dream jobs through PlaceDesk</p>
          {!isAuthenticated && (
            <Link to="/register" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition inline-block">
              Register Now - It's Free!
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;