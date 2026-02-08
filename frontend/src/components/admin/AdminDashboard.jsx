import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { FaUsers, FaBriefcase, FaFileAlt, FaCheckCircle, FaChartLine, FaTrophy } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await api.get('/admin/dashboard/stats');
      setStats(res.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-purple-100">Manage placements and monitor system performance</p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Students */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total Students</p>
                <h3 className="text-4xl font-bold text-blue-600">{stats?.students?.total || 0}</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Active: {stats?.students?.active || 0}
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <FaUsers className="text-blue-600" size={32} />
              </div>
            </div>
          </div>

          {/* Placed Students */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Placed Students</p>
                <h3 className="text-4xl font-bold text-green-600">{stats?.students?.placed || 0}</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Rate: {stats?.students?.placementRate || 0}%
                </p>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <FaCheckCircle className="text-green-600" size={32} />
              </div>
            </div>
          </div>

          {/* Active Jobs */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Active Jobs</p>
                <h3 className="text-4xl font-bold text-purple-600">{stats?.jobs?.active || 0}</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Total: {stats?.jobs?.total || 0}
                </p>
              </div>
              <div className="bg-purple-100 p-4 rounded-full">
                <FaBriefcase className="text-purple-600" size={32} />
              </div>
            </div>
          </div>

          {/* Total Applications */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Applications</p>
                <h3 className="text-4xl font-bold text-orange-600">{stats?.applications?.total || 0}</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Pending: {stats?.applications?.pending || 0}
                </p>
              </div>
              <div className="bg-orange-100 p-4 rounded-full">
                <FaFileAlt className="text-orange-600" size={32} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link
              to="/admin/students"
              className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
            >
              <FaUsers className="text-blue-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">Manage Students</span>
            </Link>

            <Link
              to="/admin/post-job"
              className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-lg hover:bg-green-100 transition"
            >
              <FaBriefcase className="text-green-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">Post New Job</span>
            </Link>

            <Link
              to="/admin/jobs"
              className="flex flex-col items-center justify-center p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
            >
              <FaFileAlt className="text-purple-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">Manage Jobs</span>
            </Link>

            <Link
              to="/admin/applications"
              className="flex flex-col items-center justify-center p-6 bg-orange-50 rounded-lg hover:bg-orange-100 transition"
            >
              <FaCheckCircle className="text-orange-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">View Applications</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Placements */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <FaTrophy className="text-yellow-500 mr-2" />
              Recent Placements
            </h2>
            {stats?.recentPlacements && stats.recentPlacements.length > 0 ? (
              <div className="space-y-4">
                {stats.recentPlacements.map((placement, index) => (
                  <div key={index} className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800">{placement.name}</h3>
                        <p className="text-sm text-gray-600">{placement.branch}</p>
                        <p className="text-sm text-green-700 font-semibold mt-1">
                          {placement.placedCompany} • ₹{(placement.package / 100000).toFixed(1)} LPA
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(placement.placedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No recent placements</p>
            )}
          </div>

          {/* Branch-wise Statistics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <FaChartLine className="text-blue-500 mr-2" />
              Branch-wise Placements
            </h2>
            {stats?.branchStats && stats.branchStats.length > 0 ? (
              <div className="space-y-3">
                {stats.branchStats.map((branch, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-semibold text-gray-800">{branch._id || 'Not Specified'}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-blue-600 font-bold">{branch.count}</span>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${(branch.count / stats.students.placed) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No placement data available</p>
            )}
          </div>

          {/* Top Companies */}
          <div className="bg-white rounded-lg shadow-md p-6 lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Top Companies by Applications</h2>
            {stats?.topCompanies && stats.topCompanies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.topCompanies.map((company, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <span className="font-semibold text-gray-800">{company._id}</span>
                    </div>
                    <span className="text-purple-600 font-bold">{company.count} applications</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No application data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;