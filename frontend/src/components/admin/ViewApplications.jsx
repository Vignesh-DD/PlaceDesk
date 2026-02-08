import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { formatDate, getStatusColor } from '../../utils/helpers';
import { FaFileAlt, FaDownload, FaCheck, FaTimes, FaEye } from 'react-icons/fa';

const ViewApplications = () => {
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get('jobId');
  
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [adminComments, setAdminComments] = useState('');

  useEffect(() => {
    fetchApplications();
  }, [jobId, filter]);

  const fetchApplications = async () => {
    try {
      let url = '/admin/applications';
      const params = [];
      if (jobId) params.push(`jobId=${jobId}`);
      if (filter !== 'all') params.push(`status=${filter}`);
      if (params.length > 0) url += `?${params.join('&')}`;

      const res = await api.get(url);
      setApplications(res.data.data);
    } catch (error) {
      toast.error('Error fetching applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (applicationId, newStatus) => {
    setActionLoading(true);
    try {
      await api.put(`/admin/application/${applicationId}/status`, {
        status: newStatus,
        adminComments: adminComments
      });
      toast.success(`Application ${newStatus} successfully!`);
      setShowModal(false);
      setAdminComments('');
      fetchApplications();
    } catch (error) {
      toast.error('Error updating application status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleExportApplicants = async () => {
    if (!jobId) {
      toast.error('Please select a specific job to export applicants');
      return;
    }

    try {
      const response = await api.get(`/admin/export/job/${jobId}/applicants`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'job_applicants.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();

      toast.success('Applicants data exported successfully!');
    } catch (error) {
      toast.error('Error exporting data');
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
          <h1 className="page-title">View Applications</h1>
          {jobId && (
            <button onClick={handleExportApplicants} className="btn-success flex items-center space-x-2">
              <FaDownload />
              <span>Export Applicants</span>
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex flex-wrap border-b">
            {['all', 'pending', 'shortlisted', 'selected', 'rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-6 py-4 font-semibold transition ${
                  filter === status
                    ? 'border-b-4 border-purple-600 text-purple-600'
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
        {applications.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {applications.map((application) => (
              <div key={application._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row justify-between">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">{application.student.name}</h3>
                        <p className="text-gray-600">{application.student.registrationNumber}</p>
                        <p className="text-sm text-gray-500">{application.student.email}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(application.status)}`}>
                        {application.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                      <div>
                        <span className="text-gray-600">Job:</span>
                        <p className="font-semibold">{application.job ? application.job.jobRole : 'Job removed'}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Branch:</span>
                        <p className="font-semibold">{application.student.branch}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">CGPA:</span>
                        <p className="font-semibold">{application.student.cgpa}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Applied:</span>
                        <p className="font-semibold">{formatDate(application.appliedAt)}</p>
                      </div>
                    </div>

                    {application.student.resume && (
                      <a
                        href={application.student.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm flex items-center space-x-1"
                      >
                        <FaDownload />
                        <span>Download Resume</span>
                      </a>
                    )}
                  </div>

                  <div className="mt-4 md:mt-0 md:ml-6 flex flex-col space-y-2">
                    <button
                      onClick={() => {
                        setSelectedApp(application);
                        setShowModal(true);
                      }}
                      className="btn-primary flex items-center space-x-1 justify-center"
                    >
                      <FaEye />
                      <span>View Details</span>
                    </button>
                    {application.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'shortlisted')}
                          disabled={actionLoading}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-1 justify-center"
                        >
                          <FaCheck />
                          <span>Shortlist</span>
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(application._id, 'rejected')}
                          disabled={actionLoading}
                          className="btn-danger flex items-center space-x-1 justify-center"
                        >
                          <FaTimes />
                          <span>Reject</span>
                        </button>
                      </>
                    )}
                    {application.status === 'shortlisted' && (
                      <button
                        onClick={() => handleStatusUpdate(application._id, 'selected')}
                        disabled={actionLoading}
                        className="btn-success flex items-center space-x-1 justify-center"
                      >
                        <FaCheck />
                        <span>Select</span>
                      </button>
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
            <p className="text-gray-600">No applications match the selected filter.</p>
          </div>
        )}

        {/* Application Details Modal */}
        {showModal && selectedApp && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold">Application Details</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Student Info */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Student Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p><span className="font-semibold">Name:</span> {selectedApp.student.name}</p>
                      <p><span className="font-semibold">Email:</span> {selectedApp.student.email}</p>
                      <p><span className="font-semibold">Phone:</span> {selectedApp.student.phone || 'N/A'}</p>
                      <p><span className="font-semibold">Registration:</span> {selectedApp.student.registrationNumber}</p>
                      <p><span className="font-semibold">Branch:</span> {selectedApp.student.branch}</p>
                      <p><span className="font-semibold">CGPA:</span> {selectedApp.student.cgpa}</p>
                      <p><span className="font-semibold">Backlogs:</span> {selectedApp.student.currentBacklogs}</p>
                    </div>
                  </div>

                  {/* Job Info */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Job Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p><span className="font-semibold">Role:</span> {selectedApp.job ? selectedApp.job.jobRole : 'Job removed'}</p>
                      <p><span className="font-semibold">Company:</span> {selectedApp.job ? selectedApp.job.companyName : ''}</p>
                      <p><span className="font-semibold">Location:</span> {selectedApp.job ? selectedApp.job.location : ''}</p>
                    </div>
                  </div>

                  {/* Cover Letter */}
                  {selectedApp.coverLetter && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Cover Letter</h3>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-700 whitespace-pre-line">{selectedApp.coverLetter}</p>
                      </div>
                    </div>
                  )}

                  {/* Admin Actions */}
                  {selectedApp.status === 'pending' && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Update Status</h3>
                      <textarea
                        value={adminComments}
                        onChange={(e) => setAdminComments(e.target.value)}
                        placeholder="Add comments (optional)..."
                        rows="3"
                        className="input-field mb-4"
                      />
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleStatusUpdate(selectedApp._id, 'shortlisted')}
                          disabled={actionLoading}
                          className="btn-primary flex-1"
                        >
                          Shortlist
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(selectedApp._id, 'rejected')}
                          disabled={actionLoading}
                          className="btn-danger flex-1"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  )}

                  {selectedApp.status === 'shortlisted' && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Final Decision</h3>
                      <button
                        onClick={() => handleStatusUpdate(selectedApp._id, 'selected')}
                        disabled={actionLoading}
                        className="btn-success w-full"
                      >
                        Select Candidate
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex justify-end">
                  <button onClick={() => setShowModal(false)} className="btn-secondary">
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewApplications;
