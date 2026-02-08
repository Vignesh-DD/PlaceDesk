import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import { FaBriefcase, FaFileAlt, FaCheckCircle, FaBell, FaUser, FaChartLine } from 'react-icons/fa';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    eligibleJobs: 0,
    appliedJobs: 0,
    notifications: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentNotifications, setRecentNotifications] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [jobsRes, applicationsRes, notificationsRes, profileRes] = await Promise.all([
        api.get('/student/jobs/eligible'),
        api.get('/student/applications'),
        api.get('/student/notifications'),
        api.get('/student/profile')
      ]);

      setStats({
        eligibleJobs: jobsRes.data.count,
        appliedJobs: applicationsRes.data.count,
        notifications: notificationsRes.data.data.filter(n => !n.isRead).length
      });

      setRecentNotifications(notificationsRes.data.data.slice(0, 5));
      setProfile(profileRes.data.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await api.put(`/student/notifications/${id}/read`);
      setRecentNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
      setStats((prev) => ({
        ...prev,
        notifications: Math.max(0, prev.notifications - 1),
      }));
    } catch (error) {
      console.error('Error marking notification read:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-blue-100">Ready to explore new opportunities?</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Eligible Jobs</p>
                <h3 className="text-4xl font-bold text-blue-600">{stats.eligibleJobs}</h3>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <FaBriefcase className="text-blue-600" size={32} />
              </div>
            </div>
            <Link to="/student/jobs" className="text-blue-600 text-sm font-semibold mt-4 inline-block hover:underline">
              View Jobs →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Applications</p>
                <h3 className="text-4xl font-bold text-green-600">{stats.appliedJobs}</h3>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <FaFileAlt className="text-green-600" size={32} />
              </div>
            </div>
            <Link to="/student/applications" className="text-green-600 text-sm font-semibold mt-4 inline-block hover:underline">
              Track Applications →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Notifications</p>
                <h3 className="text-4xl font-bold text-purple-600">{stats.notifications}</h3>
              </div>
              <div className="bg-purple-100 p-4 rounded-full">
                <FaBell className="text-purple-600" size={32} />
              </div>
            </div>
            <p className="text-purple-600 text-sm font-semibold mt-4">Unread messages</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link
              to="/student/profile"
              className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
            >
              <FaUser className="text-blue-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">Update Profile</span>
            </Link>

            <Link
              to="/student/jobs"
              className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-lg hover:bg-green-100 transition"
            >
              <FaBriefcase className="text-green-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">Browse Jobs</span>
            </Link>

            <Link
              to="/student/applications"
              className="flex flex-col items-center justify-center p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
            >
              <FaFileAlt className="text-purple-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">My Applications</span>
            </Link>

            <Link
              to="/student/profile?tab=resume"
              className="flex flex-col items-center justify-center p-6 bg-orange-50 rounded-lg hover:bg-orange-100 transition"
            >
              <FaChartLine className="text-orange-600 mb-3" size={32} />
              <span className="font-semibold text-gray-800">Update Resume</span>
            </Link>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Notifications</h2>
          {recentNotifications.length > 0 ? (
            <div className="space-y-4">
              {recentNotifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`p-4 rounded-lg border-l-4 ${
                    notification.isRead ? 'bg-gray-50 border-gray-300' : 'bg-blue-50 border-blue-500'
                  }`}
                  onClick={() => !notification.isRead && markNotificationRead(notification._id)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{notification.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                      <p className="text-gray-400 text-xs mt-2">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {!notification.isRead && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">New</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <FaBell size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No notifications yet</p>
            </div>
          )}
        </div>

        {/* Profile Completion */}
        {profile?.resume && profile?.cgpa ? (
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg mt-8">
            <div className="flex items-center">
              <FaCheckCircle className="text-green-600 mr-4" size={32} />
              <div>
                <h3 className="font-bold text-green-800">Profile updated successfully</h3>
                <p className="text-green-700 mt-1">
                  Your resume and academic details are up to date.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mt-8">
            <div className="flex items-center">
              <FaCheckCircle className="text-yellow-600 mr-4" size={32} />
              <div>
                <h3 className="font-bold text-yellow-800">Complete Your Profile</h3>
                <p className="text-yellow-700 mt-1">
                  Add your resume and academic details to increase your chances of getting hired!
                </p>
                <Link to="/student/profile" className="text-yellow-800 font-semibold mt-2 inline-block hover:underline">
                  Complete Now →
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
