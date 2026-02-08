import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { formatCurrency, formatDate } from '../../utils/helpers';
import { FaBriefcase, FaPlus, FaEye, FaEdit, FaTrash, FaToggleOn, FaToggleOff } from 'react-icons/fa';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, [filter]);

  const fetchJobs = async () => {
    try {
      const params = filter === 'all' ? '' : `?isActive=${filter === 'active'}`;
      const res = await api.get(`/job${params}`);
      setJobs(res.data.data);
    } catch (error) {
      toast.error('Error fetching jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (jobId, currentStatus) => {
    try {
      await api.put(`/job/${jobId}`, { isActive: !currentStatus });
      toast.success(`Job ${!currentStatus ? 'activated' : 'deactivated'} successfully`);
      fetchJobs();
    } catch (error) {
      toast.error('Error updating job status');
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
      return;
    }

    try {
      await api.delete(`/job/${jobId}`);
      toast.success('Job deleted successfully');
      fetchJobs();
    } catch (error) {
      toast.error('Error deleting job');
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="page-title">Manage Jobs</h1>
          <Link to="/admin/post-job" className="btn-success flex items-center space-x-2">
            <FaPlus />
            <span>Post New Job</span>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex border-b">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-4 font-semibold transition ${
                filter === 'all' ? 'border-b-4 border-purple-600 text-purple-600' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All Jobs ({jobs.length})
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-6 py-4 font-semibold transition ${
                filter === 'active' ? 'border-b-4 border-purple-600 text-purple-600' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('inactive')}
              className={`px-6 py-4 font-semibold transition ${
                filter === 'inactive' ? 'border-b-4 border-purple-600 text-purple-600' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Inactive
            </button>
          </div>
        </div>

        {/* Jobs Grid */}
        {jobs.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {jobs.map((job) => (
              <div key={job._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800">{job.jobRole}</h3>
                        <p className="text-lg text-gray-600">{job.companyName}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        job.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                      <div>
                        <span className="font-semibold">CTC:</span> {formatCurrency(job.ctc)}
                      </div>
                      <div>
                        <span className="font-semibold">Location:</span> {job.location}
                      </div>
                      <div>
                        <span className="font-semibold">Type:</span> {job.jobType}
                      </div>
                      <div>
                        <span className="font-semibold">Deadline:</span> {formatDate(job.lastDateToApply)}
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                        {job.totalApplications || 0} Applications
                      </span>
                      <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
                        {job.eligibleStudentsCount || 0} Eligible
                      </span>
                    </div>
                  </div>

                  <div className="ml-6 flex flex-col space-y-2">
                    <Link
                      to={`/admin/applications?jobId=${job._id}`}
                      className="btn-primary text-center flex items-center space-x-1 whitespace-nowrap"
                    >
                      <FaEye />
                      <span>View Applications</span>
                    </Link>
                    <button
                      onClick={() => handleToggleStatus(job._id, job.isActive)}
                      className={`px-4 py-2 rounded-lg font-semibold transition flex items-center space-x-1 ${
                        job.isActive
                          ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                          : 'bg-green-500 hover:bg-green-600 text-white'
                      }`}
                    >
                      {job.isActive ? <FaToggleOff /> : <FaToggleOn />}
                      <span>{job.isActive ? 'Deactivate' : 'Activate'}</span>
                    </button>
                    <button
                      onClick={() => handleDelete(job._id)}
                      className="btn-danger flex items-center space-x-1"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FaBriefcase className="mx-auto text-gray-300 mb-4" size={64} />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Jobs Found</h3>
            <p className="text-gray-600 mb-6">Start by posting your first job!</p>
            <Link to="/admin/post-job" className="btn-primary inline-flex items-center space-x-2">
              <FaPlus />
              <span>Post New Job</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageJobs;