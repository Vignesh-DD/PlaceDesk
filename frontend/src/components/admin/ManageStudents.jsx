import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../utils/api';
import { toast } from 'react-toastify';
import { FaSearch, FaEye, FaDownload, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    branch: '',
    isPlaced: ''
  });
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (filters.branch) params.append('branch', filters.branch);
      if (filters.isPlaced) params.append('isPlaced', filters.isPlaced);

      const res = await api.get(`/admin/students?${params.toString()}`);
      setStudents(res.data.data);
    } catch (error) {
      toast.error('Error fetching students');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setLoading(true);
    fetchStudents();
  };

  const viewStudentDetails = async (studentId) => {
    try {
      const res = await api.get(`/admin/student/${studentId}`);
      setSelectedStudent(res.data.data);
      setShowModal(true);
    } catch (error) {
      toast.error('Error loading student details');
    }
  };

  const handleExport = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.branch) params.append('branch', filters.branch);
      if (filters.isPlaced) params.append('isPlaced', filters.isPlaced);

      const response = await api.get(`/admin/export/students?${params.toString()}`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'students.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();

      toast.success('Students data exported successfully!');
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
          <h1 className="page-title">Manage Students</h1>
          <button onClick={handleExport} className="btn-success flex items-center space-x-2">
            <FaDownload />
            <span>Export to Excel</span>
          </button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Search by name, email, or reg number..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="input-field flex-1"
                />
                <button onClick={handleSearch} className="btn-primary">
                  <FaSearch />
                </button>
              </div>
            </div>
            <div>
              <select
                value={filters.branch}
                onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
                className="select-field"
              >
                <option value="">All Branches</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
                <option value="Electrical">Electrical</option>
              </select>
            </div>
            <div>
              <select
                value={filters.isPlaced}
                onChange={(e) => setFilters({ ...filters, isPlaced: e.target.value })}
                className="select-field"
              >
                <option value="">All Status</option>
                <option value="false">Not Placed</option>
                <option value="true">Placed</option>
              </select>
            </div>
          </div>
          <button onClick={handleSearch} className="btn-secondary mt-4">
            Apply Filters
          </button>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reg. Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Branch
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CGPA
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {student.registrationNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {student.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {student.branch || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.cgpa || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {student.isPlaced ? (
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Placed
                        </span>
                      ) : (
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Active
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => viewStudentDetails(student._id)}
                        className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                      >
                        <FaEye />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {students.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No students found</p>
            </div>
          )}
        </div>

        {/* Student Details Modal */}
        {showModal && selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl font-bold">Student Details</h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Personal Info */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Name</p>
                        <p className="font-semibold">{selectedStudent.student.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="font-semibold">{selectedStudent.student.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="font-semibold">{selectedStudent.student.phone || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Registration Number</p>
                        <p className="font-semibold">{selectedStudent.student.registrationNumber}</p>
                      </div>
                    </div>
                  </div>

                  {/* Academic Info */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Academic Details</h3>
                    <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-600">Course</p>
                        <p className="font-semibold">{selectedStudent.student.course || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Branch</p>
                        <p className="font-semibold">{selectedStudent.student.branch || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">CGPA</p>
                        <p className="font-semibold">{selectedStudent.student.cgpa || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Current Backlogs</p>
                        <p className="font-semibold">{selectedStudent.student.currentBacklogs || 0}</p>
                      </div>
                    </div>
                  </div>

                  {/* Resume */}
                  {selectedStudent.student.resume && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Resume</h3>
                      <a
                        href={selectedStudent.student.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center space-x-2"
                      >
                        <FaDownload />
                        <span>Download Resume</span>
                      </a>
                    </div>
                  )}

                  {/* Applications */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Applications ({selectedStudent.applications.length})</h3>
                    {selectedStudent.applications.length > 0 ? (
                      <div className="space-y-3">
                        {selectedStudent.applications.map((app) => (
                          <div key={app._id} className="bg-gray-50 p-4 rounded-lg">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="font-semibold">{app.job.jobRole}</p>
                                <p className="text-sm text-gray-600">{app.job.companyName}</p>
                              </div>
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                app.status === 'selected' ? 'bg-green-100 text-green-800' :
                                app.status === 'shortlisted' ? 'bg-blue-100 text-blue-800' :
                                app.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {app.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No applications yet</p>
                    )}
                  </div>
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

export default ManageStudents;