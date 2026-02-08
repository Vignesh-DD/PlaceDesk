import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/helpers';
import { FaFileAlt, FaBriefcase, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { toast } from 'react-toastify';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/student/applications');
      setApplications(res.data.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    try {
      await api.put(`/student/application/${applicationId}/withdraw`);
      toast.success('Application withdrawn');
      await fetchApplications();
    } catch (error) {
      const message = error.response?.data?.error || 'Unable to withdraw application';
      toast.error(message);
    }
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const getStatusBadge = (status) => {
    const colorClass = getStatusColor(status);
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${colorClass}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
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
        <h1 className="page-title">My Applications</h1>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex flex-wrap border-b">
            {['all', 'pending', 'shortlisted', 'selected', 'rejected', 'withdrawn'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-6 py-4 font-semibold transition ${
                  filter === status
                    ? 'border-b-4 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                <span className="ml-2 text-sm">
                  ({status === 'all' ? applications.length : applications.filter(app => app.status === status).length})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Applications List */}
        {filteredApplications.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {filteredApplications.map((application) => (
              <div key={application._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
                <div className="flex flex-col md:flex-row justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-1">
                          {application.job ? application.job.jobRole : 'Job removed'}
                        </h3>
                        <p className="text-lg text-gray-600">{application.job ? application.job.companyName : ''}</p>
                      </div>
                      {getStatusBadge(application.status)}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                        <FaMapMarkerAlt className="text-blue-600" />
                        <span>{application.job?.location || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaBriefcase className="text-green-600" />
                        <span>{formatCurrency(application.job?.ctc)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="text-purple-600" />
                        <span>Applied: {formatDate(application.appliedAt)}</span>
                      </div>
                    </div>

                    {/* Cover Letter Preview */}
                    {application.coverLetter && (
                      <div className="bg-gray-50 p-4 rounded-lg mb-4">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Your Cover Letter:</p>
                        <p className="text-sm text-gray-600 line-clamp-3">{application.coverLetter}</p>
                      </div>
                    )}

                    {/* Admin Comments */}
                    {application.adminComments && (
                      <div className="bg-blue-50 p-4 rounded-lg mb-4">
                        <p className="text-sm font-semibold text-blue-800 mb-2">Admin Comments:</p>
                        <p className="text-sm text-blue-700">{application.adminComments}</p>
                      </div>
                    )}

                    {/* Interview Schedule */}
                    {application.interviewSchedule?.date && (
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <p className="text-sm font-semibold text-green-800 mb-2">Interview Scheduled:</p>
                        <div className="text-sm text-green-700">
                          <p>Date: {formatDate(application.interviewSchedule.date)}</p>
                          <p>Time: {application.interviewSchedule.time}</p>
                          <p>Mode: {application.interviewSchedule.mode}</p>
                          {application.interviewSchedule.link && (
                            <a
                              href={application.interviewSchedule.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline mt-2 inline-block"
                            >
                              Join Interview →
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Timeline */}
                    <div className="mt-4 text-xs text-gray-500">
                      <p>Last updated: {formatDate(application.statusUpdatedAt || application.appliedAt)}</p>
                    </div>
                    
                    {/* Withdraw Button */}
                    {!['selected', 'rejected', 'withdrawn'].includes(application.status) && application.job && (
                      <div className="mt-4">
                        <button
                          onClick={() => handleWithdraw(application._id)}
                          className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition font-semibold text-sm"
                        >
                          Withdraw Application
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FaFileAlt className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Applications Found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all'
                ? "You haven't applied to any jobs yet."
                : `No applications with status: ${filter}`}
            </p>
            <Link to="/student/jobs" className="btn-primary">
              Browse Jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
